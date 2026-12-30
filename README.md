# <img src="assets/icon.png" width="40" alt=""> LinkedIn Translate · 领英直译

[下载插件](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip) · [English](#english) · [MIT](LICENSE)

找实习时，我在 LinkedIn 上点开下一个职位，右边的 JD 又变回了英文。来回点了几次 Chrome 的翻译，我就写了这个插件。

点一次「译成中文」，接着往下看就行。在同一页换职位、展开详情，新出来的英文也会跟着翻。想看原文就点「还原英文」。

![切换职位时自动翻译 · Switching between job listings](assets/demo.gif)

## 安装

1. [下载 ZIP](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip) 并解压。
2. 在桌面版 Chrome 138 或更高版本中打开 `chrome://extensions/`，开启「开发者模式」。
3. 点「加载已解压的扩展程序」，选中包含 `manifest.json` 的 `LinkedInTranslate` 文件夹。
4. 刷新领英职位页，点右侧的「译成中文」。首次使用时，Chrome 可能需要下载语言包。

有段落漏翻，点「重扫」。找不到翻译按钮，点 Chrome 工具栏里的蓝色插件图标。整页刷新后需要重新开启翻译。

翻译用的是 Chrome 的 [Translator API](https://developer.chrome.com/docs/ai/translator-api)，在本机运行，译文只缓存在当前页面。插件会跳过私信页、常见聊天浮窗和输入框。

## English

I wrote this while looking for internships on LinkedIn. I’d translate one job description, click the next listing and find myself reaching for Chrome’s Translate button again.

Click **译成中文** once. As you switch listings or expand a description on the same page, the extension translates the new text into Simplified Chinese. Click **还原英文** to read the original.

### Install

1. [Download the ZIP](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.1/LinkedInTranslate-v1.1.1.zip) and unzip it.
2. Open `chrome://extensions/` in desktop Chrome 138 or later and turn on **Developer mode**.
3. Click **Load unpacked** and select the `LinkedInTranslate` folder containing `manifest.json`.
4. Refresh LinkedIn and click **译成中文**. Chrome may download a language pack the first time.

Click **重扫** to retry missed paragraphs. The blue toolbar icon brings the controls back. After a full page refresh, click **译成中文** again.

Chrome’s [Translator API](https://developer.chrome.com/docs/ai/translator-api) runs on your device. The extension caches translations in memory for the current page and skips messaging pages, common chat overlays and input fields.

<details>
<summary>开发与测试 · Development</summary>

从源码安装时，加载 `extension/` 目录。运行测试需要 Node.js 和 Chrome。

To run from source, load the `extension/` folder. With Node.js and Chrome installed, run the browser test from the repository root.

```sh
npm install --no-save playwright@1.56.1
node test.cjs
```

</details>

[反馈问题 · Report a bug](https://github.com/Kirities/linkedin-translate/issues)
