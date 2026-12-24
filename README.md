![LinkedIn Translate • 领英直译](preview.svg)

# LinkedIn Translate · 领英直译

**[Download ZIP · 下载插件](https://github.com/Kirities/linkedin-translate/releases/download/v1.1.0/LinkedInTranslate-v1.1.0.zip)**　·　[中文指南](#中文指南)　·　[English guide](#english-guide)　·　[Issues](https://github.com/Kirities/linkedin-translate/issues)

**Chrome 138+**　 /　 **Manifest V3**　 /　 **EN → 简体中文**　 /　 **v1.1.0**　 /　 **[MIT License](LICENSE)**

## 中文指南

领英的菜单已经是中文，点开「关于职位」，岗位职责却还是一整页英文？领英直译会逐段识别英文，直接在原位置显示中文。展开详情、滚动列表或在同一页切换职位时，它会继续翻译新内容。

### 安装与使用

1. 下载上方 ZIP，解压到一个方便长期保留的位置。无需编译或配置 API 密钥。
2. 在桌面版 Chrome 地址栏输入 `chrome://extensions/`，打开右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择 **`LinkedInTranslate`**。选中的文件夹里应直接包含 `manifest.json`。
4. 刷新领英职位页，点击右侧 **译成中文**。首次使用时，Chrome 可能需要联网下载英中语言包。

| 页面按钮 | 使用时机 |
| --- | --- |
| 译成中文 | 开始翻译，整页刷新后需要重新点击 |
| 重扫 | 展开详情后仍有遗漏，或某段翻译失败 |
| 还原英文 | 停止翻译，核对职位名称、资格要求和申请条件 |
| × | 还原并收起面板。点击浏览器工具栏里的扩展图标可再次打开 |

**找不到按钮？** 在扩展管理页确认插件已启用并允许访问领英，重新加载插件，再刷新职位页。若语言包下载失败，请检查网络、可用空间和 Chrome 版本。更新时用新版文件替换原目录中的文件，然后重新加载扩展。

### 隐私与边界

翻译由 Chrome 在设备上完成。扩展没有分析脚本，不向外部翻译服务发送正文，也不把译文写入磁盘。翻译缓存只保留在页面内存中。脚本匹配领英及其子域，`activeTab` 和 `scripting` 用于点击工具栏图标时重新显示面板。

扩展会处理职位正文以外的英文，包括按钮和专有名词。它会跳过私信页面、常见聊天浮窗和输入框，但无法识别所有自定义组件。跨标签的句子可能译得不连贯，图片、画布和跨域内嵌页面中的文字无法读取。提交申请前建议还原原文核对。

## English guide

LinkedIn can show Chinese navigation around an English job description. This extension looks for English text inside individual page elements and translates it in place. Expand a description or switch jobs on the same page and the translator picks up the new text.

### Install and translate

1. Download the ZIP above and extract it to a folder you plan to keep. No build step or API key is required.
2. Open `chrome://extensions/` in desktop Chrome and enable **Developer mode**.
3. Choose **Load unpacked** and select **`LinkedInTranslate`**, the directory containing `manifest.json`.
4. Refresh your LinkedIn tab and click **译成中文** on the right. Chrome may download an English–Chinese language pack on first use. The device must support the [Translator API](https://developer.chrome.com/docs/ai/translator-api).

Use **重扫** to retry missed sections and **还原英文** to stop and restore the original text. **×** restores the page and hides the controls. Click the toolbar icon to bring them back. After a full page reload, start translation again.

**Missing controls?** Check site access for LinkedIn, reload the extension and refresh the tab. If the model download fails, check connectivity, free space and your Chrome version. To update, replace the files in the existing extension folder and reload it.

### Privacy and limitations

Chrome translates on device. The extension keeps its cache in page memory, has no analytics and sends no page text to a translation server. Its content script runs on LinkedIn and its subdomains. The toolbar uses `activeTab` and `scripting` to restore the controls on a LinkedIn tab.

The scanner skips messaging routes, common chat overlays and editable fields. Custom widgets may still be included. Names and buttons can change, sentences split across elements can lose context, and text in images, canvas or cross-origin frames is out of reach. Restore the English original to check requirements before applying.

### Development · 开发

[Page scanner](extension/translate.js) · [Toolbar](extension/worker.js) · [Manifest](extension/manifest.json)

Run the fixture with Node.js, desktop Chrome and Playwright installed. The test uses a simulated translator and intercepts the job page locally. It checks dynamic updates, Shadow DOM, draft protection and restoration. It does not measure translation quality.

```sh
npm install --no-save playwright
node test.cjs
```

反馈问题时，请注明 Chrome 版本、页面类型与复现步骤，遮盖个人信息。  
When reporting an issue, include your Chrome version, page type and steps to reproduce. Please redact personal details.

Independent project, unaffiliated with LinkedIn or Google. 本项目由第三方独立开发。

## License · 许可证

Released under the [MIT License](LICENSE). Keep the copyright and license notice with copies or substantial portions of the software.

本项目采用 [MIT 许可证](LICENSE)。分发软件副本或其重要部分时，请保留版权声明和许可声明。
