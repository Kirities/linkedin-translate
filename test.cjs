const fs = require("fs");
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--disable-background-networking"],
  });
  try {
    const p = await b.newPage();
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    await p.route("https://www.linkedin.com/**", (route) =>
      route.fulfill({
        contentType: "text/html",
        body: '<html lang="zh"><body>关于职位<p>Responsibilities</p><div id="module"></div><div contenteditable>Private draft</div><article>Old position</article></body></html>',
      }),
    );
    await p.goto("https://www.linkedin.com/jobs/test");
    await p.evaluate(() => {
      document
        .querySelector("#module")
        .attachShadow({ mode: "open" }).innerHTML = "<b>About the team</b>";
      Object.defineProperty(window, "Translator", {
        value: {
          create: async () => ({
            translate: async (s) => {
              if (s === "Old position") {
                document.querySelector("article").textContent = "New position";
              }
              return "译" + s;
            },
          }),
        },
      });
    });
    await p.addScriptTag({
      content: fs
        .readFileSync("extension/translate.js", "utf8")
        .replace('mode: "closed"', 'mode: "open"'),
    });
    await p.evaluate(() => document.documentElement.lastElementChild.remove());
    await p.getByText("译成中文").click({ timeout: 3000 });
    await p.waitForFunction(
      () => document.querySelector("article").textContent === "译New position",
      null,
      { timeout: 4000 },
    );
    require("node:assert/strict").deepEqual(
      await p.evaluate(() => [
        document.querySelector("p").textContent,
        document.querySelector("#module").shadowRoot.textContent,
        document.querySelector("[contenteditable]").textContent,
      ]),
      ["译Responsibilities", "译About the team", "Private draft"],
    );
    await p.getByText("还原英文").click({ timeout: 3000 });
    require("node:assert/strict").deepEqual(
      await p.evaluate(() => [
        document.querySelector("p").textContent,
        document.querySelector("#module").shadowRoot.textContent,
        document.querySelector("article").textContent,
      ]),
      ["Responsibilities", "About the team", "New position"],
    );
    require("node:assert/strict").deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
