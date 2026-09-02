chrome.runtime.onInstalled.addListener(() => {
    console.log("BlockWebsite extension instalada");
});

chrome.runtime.onStartup.addListener(() => {
    console.log("BlockWebsite extension iniciada");
});
