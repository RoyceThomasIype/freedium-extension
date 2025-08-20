chrome.contextMenus.create({
  id: "open-with-freedium",
  title: "Open with Freedium",
  contexts: ["link", "page"]
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  let url = info.linkUrl || info.pageUrl;
  if (url) {
    const freediumUrl = `https://freedium.cfd/${url}`;
    chrome.tabs.create({ url: freediumUrl });
  }
});
