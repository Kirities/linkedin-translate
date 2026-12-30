chrome.action.onClicked.addListener(async (tab) => {
  let text = "OK",
    title = "请点击页面右侧的「译成中文」";
  try {
    if (!/^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(tab.url || ""))
      throw Error("请先打开领英职位页");
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["translate.js"],
    });
  } catch (e) {
    text = "!";
    title = e.message;
  }
  await chrome.action.setBadgeText({ tabId: tab.id, text });
  await chrome.action.setTitle({ tabId: tab.id, title });
});
