(() => {
  "use strict";
  if (globalThis.showLinkedInTranslator) {
    globalThis.showLinkedInTranslator();
    return;
  }
  const host = document.createElement("div");
  host.style.cssText =
    "all:initial!important;position:fixed!important;right:16px!important;top:32%!important;z-index:2147483646!important";
  const ui = host.attachShadow({ mode: "closed" });
  const style = document.createElement("style");
  style.textContent = `
    div{font:13px/1.5 "Microsoft YaHei",sans-serif;background:white;border:1px solid #cddce8;border-radius:18px;box-shadow:0 3px 14px #17324b24;padding:3px;display:flex;align-items:center}
    button{font:inherit;cursor:pointer;border:none;border-radius:16px;padding:6px 10px;background:white;color:#28516f}
    button:first-child{background:#075eaa;color:white;font-weight:600}
    button:hover{filter:brightness(.92)}button:disabled{cursor:progress}
    output{display:block;max-width:190px;padding:7px 10px;margin-top:5px;background:#102d45;color:white;border-radius:10px;font:12px/1.6 "Microsoft YaHei",sans-serif}
    [hidden],output:empty{display:none}
  `;
  const bar = document.createElement("div");
  ui.append(style, bar, document.createElement("output"));
  for (const label of ["译成中文", "重扫", "×"]) {
    const button = document.createElement("button");
    button.textContent = label;
    if (label === "×") button.setAttribute("aria-label", "还原英文并收起面板");
    button.hidden = label === "重扫";
    bar.append(button);
  }
  const guard = new MutationObserver(() => {
    if (!host.isConnected) document.documentElement.append(host);
  });
  globalThis.showLinkedInTranslator = () => {
    if (!host.isConnected) document.documentElement.append(host);
    guard.observe(document.documentElement, { childList: true });
    host.style.setProperty("display", "block", "important");
  };
  globalThis.showLinkedInTranslator();
  const [toggle, retry, close] = ui.querySelectorAll("button");
  const status = ui.querySelector("output");
  const pair = { sourceLanguage: "en", targetLanguage: "zh" };
  const skip =
    'script,style,code,pre,noscript,svg,canvas,textarea,input,select,option,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[hidden],[aria-hidden="true"],.msg-overlay-container,.msg-convo-wrapper,[data-test-modal] form';
  const originals = new Map(),
    cache = new Map(),
    failures = new Set();
  let engine,
    active = false,
    generation = 0,
    timer,
    poll,
    running = false,
    dirty = false;
  const observer = new MutationObserver(schedule);
  function schedule() {
    if (!active || timer) return;
    timer = setTimeout(() => {
      timer = null;
      scan();
    }, 180);
  }
  function english(str) {
    const letters = (str.match(/[a-z]/gi) || []).length;
    return (
      /[a-z]{3}/i.test(str) &&
      letters >= 3 &&
      letters > 2 * (str.match(/[\u3400-\u9fff]/g) || []).length
    );
  }
  function restore(node, record) {
    if (node.data === record.result) node.data = record.source;
    originals.delete(node);
  }
  function stop() {
    generation++;
    active = false;
    observer.disconnect();
    clearTimeout(timer);
    timer = null;
    clearInterval(poll);
    for (const [node, r] of originals) restore(node, r);
    cache.clear();
    failures.clear();
    toggle.textContent = "译成中文";
    retry.hidden = true;
    status.textContent = "";
    toggle.disabled = false;
  }
  // LinkedIn can replace the entire job pane without navigating.
  function collect() {
    const jobs = new Map(),
      seen = new Set();
    observer.disconnect();
    function walk(el) {
      if (el === host || el.matches?.(skip)) return;
      if (el.nodeType === 3) {
        const raw = el.data,
          old = originals.get(el);
        if (old && old.result === raw) {
          seen.add(el);
          return;
        }
        originals.delete(el);
        const key = raw.trim();
        if (!english(key) || failures.has(key)) return;
        if (!jobs.has(key)) jobs.set(key, []);
        jobs.get(key).push([el, raw]);
        return;
      }
      if (el.nodeType === 1) {
        const shadow =
          el.shadowRoot || globalThis.chrome?.dom?.openOrClosedShadowRoot?.(el);
        if (shadow) watch(shadow);
        if (el.localName === "iframe") {
          try {
            const body = el.contentDocument?.body;
            if (body) watch(body);
          } catch {}
        }
      }
      for (let child = el.firstChild; child; child = child.nextSibling)
        walk(child);
    }
    function watch(root) {
      observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["hidden", "aria-hidden", "contenteditable"],
      });
      walk(root);
    }
    if (document.body) watch(document.body);
    for (const [node, r] of originals) if (!seen.has(node)) restore(node, r);
    return jobs;
  }
  async function translate(text) {
    if (text.length <= 1200) {
      try {
        const result = (await engine.translate(text)).trim();
        if (!result) throw Error("empty");
        return result;
      } catch (e) {
        if (e.name !== "QuotaExceededError" || text.length < 80) throw e;
      }
    }
    const mid = Math.floor(text.length / 2);
    let cut = text.lastIndexOf(" ", mid);
    if (cut < mid / 2) cut = mid;
    return (
      (await translate(text.slice(0, cut))) +
      " " +
      (await translate(text.slice(cut).trimStart()))
    );
  }
  async function scan() {
    if (!active) return;
    if (location.pathname.startsWith("/messaging")) {
      stop();
      return;
    }
    if (running) {
      dirty = true;
      return;
    }
    running = true;
    dirty = false;
    const token = generation;
    try {
      const jobs = collect();
      for (const [key, entries] of jobs) {
        if (!active || token !== generation) return;
        if (!entries.some(([n, v]) => n.isConnected && n.data === v)) continue;
        let zh = cache.get(key);
        if (!zh) {
          try {
            zh = await translate(key);
          } catch {
            if (token === generation) failures.add(key);
            continue;
          }
          if (!active || token !== generation) return;
          if (cache.size >= 2000) cache.delete(cache.keys().next().value);
          cache.set(key, zh);
        }
        // A different listing may have appeared while translation was pending.
        for (const [node, raw] of entries) {
          if (
            !node.isConnected ||
            node.data !== raw ||
            node.parentElement?.closest(skip)
          )
            continue;
          const result = raw.replace(key, () => zh);
          if (result !== raw) {
            originals.set(node, { source: raw, result });
            node.data = result;
          }
        }
      }
      status.textContent = failures.size
        ? failures.size + " 段翻译失败，点重扫重试"
        : originals.size
          ? ""
          : "正在监听，暂未找到可翻译的英文";
    } catch {
      if (active) status.textContent = "扫描中断，请点重扫";
    } finally {
      running = false;
      if (dirty && active) schedule();
    }
  }
  toggle.onclick = async () => {
    if (active) {
      stop();
      return;
    }
    if (location.pathname.startsWith("/messaging")) {
      status.textContent = "私信页已暂停翻译";
      return;
    }
    if (!globalThis.Translator) {
      status.textContent =
        "当前环境没有本地翻译接口，请使用新版桌面 Chrome 普通窗口";
      return;
    }
    const token = ++generation;
    toggle.disabled = true;
    status.textContent = "准备英中翻译，首次使用需下载语言包…";
    try {
      engine ||= await Translator.create({
        ...pair,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => {
            if (token === generation)
              status.textContent =
                "语言包下载中 " + Math.round(e.loaded * 100) + "%";
          });
        },
      });
      if (token !== generation) return;
      active = true;
      toggle.textContent = "还原英文";
      retry.hidden = false;
      status.textContent = "正在逐段翻译…";
      poll = setInterval(schedule, 4000);
      scan();
    } catch (e) {
      status.textContent =
        "英中语言包启动失败（" +
        e.name +
        "）。请检查网络、磁盘空间和 Chrome 版本后再点翻译。";
    } finally {
      toggle.disabled = false;
    }
  };
  retry.onclick = () => {
    failures.clear();
    status.textContent = "正在重扫…";
    schedule();
  };
  close.onclick = () => {
    stop();
    engine?.destroy();
    engine = null;
    guard.disconnect();
    host.remove();
  };
})();
