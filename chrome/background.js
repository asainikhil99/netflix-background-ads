const SCRIPT_ID = "netflix-visibility-spoof";
const MATCHES = ["*://*.netflix.com/*"];

async function setEnabled(on) {
  const existing = await chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ID] });
  if (on && !existing.length) {
    await chrome.scripting.registerContentScripts([{
      id: SCRIPT_ID,
      matches: MATCHES,
      js: ["inject.js"],
      runAt: "document_start",
      world: "MAIN",
      allFrames: true,
      persistAcrossSessions: true
    }]);
  } else if (!on && existing.length) {
    await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] });
  }
  await chrome.storage.local.set({ enabled: on });
  await chrome.action.setBadgeText({ text: on ? "ON" : "OFF" });
  await chrome.action.setBadgeBackgroundColor({ color: on ? "#E50914" : "#666" });
  const tabs = await chrome.tabs.query({ url: MATCHES });
  for (const t of tabs) chrome.tabs.reload(t.id);
}

chrome.runtime.onInstalled.addListener(() => setEnabled(true));
chrome.runtime.onStartup.addListener(async () => {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  chrome.action.setBadgeText({ text: enabled ? "ON" : "OFF" });
});
chrome.action.onClicked.addListener(async () => {
  const { enabled = true } = await chrome.storage.local.get("enabled");
  setEnabled(!enabled);
});
