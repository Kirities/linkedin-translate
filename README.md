# <img src="assets/icon.png" width="40" alt=""> LinkedIn Translate · 领英直译

[下载插件](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip) · [English](#english) · [MIT](LICENSE)

最近在 LinkedIn 上找实习，经常碰到一件怪事。页面上明明写着「关于职位」，往下看却还是一整段英文。点了 Chrome 的翻译，有时也没反应。

我习惯在左边挨个点职位，在右边看 JD。每换一个职位就得再折腾一次翻译，挺打断思路的。于是写了这个小插件。

点一次「译成中文」，接下来在同一页切换职位，右边新出现的英文也会跟着翻。看到感兴趣的岗位，我会点「还原英文」，再仔细读一遍招聘要求。

![翻译、切换职位、还原英文 · Translate, switch jobs and restore the original](assets/demo.gif)

<sub>用两个虚构职位录的，译文来自 Chrome 本地语言包。 · Recorded on a sample page with Chrome’s on-device translator.</sub>

## 怎么装

用桌面版 Chrome 138 或更新版本。第一次翻译时，Chrome 可能要下载英中语言包。

1. [下载 ZIP](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip)，解压到一个你打算保留的地方。
2. 打开 `chrome://extensions/`，开启「开发者模式」，点「加载已解压的扩展程序」。
3. 选中 **LinkedInTranslate** 文件夹，里面应该能直接看到 `manifest.json`。
4. 刷新领英职位页，点右侧的「译成中文」。

如果面板不见了，点一下 Chrome 工具栏里的扩展图标就能叫回来。展开职位详情后还有段落没翻到，可以点「重扫」。整页刷新后需要重新点一次「译成中文」。

## 它怎么知道该翻哪段？

我没让插件猜整个网页是什么语言。它会逐个检查页面里的文本节点，把看起来像英文的部分交给 Chrome 的 [Translator API](https://developer.chrome.com/docs/ai/translator-api)。页面内容一变，它就再扫一遍。

翻译在本机完成，不需要 API Key。我没搭翻译服务器，也没加统计。译文只缓存在当前页面的内存里。

这个办法有点粗。公司名、按钮也可能被翻译，一句话如果被拆在几个标签里，读起来偶尔会很别扭。图片里的字也翻不了。插件会跳过私信页、常见的聊天浮窗和输入框。

## English

I built this while looking for internships on LinkedIn. My menus were already in Chinese, but the job descriptions were still in English. Sometimes clicking Translate in Chrome did nothing.

I usually work my way down the list on the left and read each description on the right. I wanted to click Translate once and keep going.

Click **译成中文** and the extension translates new descriptions into Simplified Chinese as you switch listings on the same page. I use **还原英文** to double-check the original requirements before applying.

### Installation

1. [Download the ZIP](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip) and unzip it somewhere permanent.
2. In desktop Chrome 138 or later, open `chrome://extensions/`, enable **Developer mode** and click **Load unpacked**.
3. Choose **LinkedInTranslate**, the folder containing `manifest.json`.
4. Refresh LinkedIn and click **译成中文**. Chrome may download a language pack the first time.

Click the toolbar icon to bring back the controls or **重扫** to retry a missed paragraph. A full page refresh resets translation.

### How it works

The extension checks individual text nodes for English and watches for changes to the page. Chrome’s [Translator API](https://developer.chrome.com/docs/ai/translator-api) handles translation on your device. There’s no API key, backend or analytics. Translations stay in memory for the current page.

The English check is a rough guess. It can pick up names and buttons, and sentences split across elements can come out awkwardly. It skips messaging pages, common chat overlays and input fields. It can’t read text inside images.

<details>
<summary>开发与测试 · Development</summary>

从源码加载时请选择 `extension/`。测试使用模拟翻译器，检查换岗、原文恢复、输入框和 Shadow DOM。

To run from source, load `extension/`. The browser test uses a mock translator to check listing changes, restoration, editable fields and Shadow DOM. With Node.js and Chrome installed, run the following from the repository root.

```sh
npm install --no-save playwright@1.56.1
node test.cjs
```

</details>

[分享图 · Share card](assets/social-preview.png) · [反馈问题 · Report a bug](https://github.com/Kirities/linkedin-translate/issues) · [MIT License](LICENSE)
