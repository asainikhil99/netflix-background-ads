# Netflix Background Ads

Netflix pauses ads the moment you switch to another tab, so you end up sitting there watching them. This keeps the ad playing in the background while you do something else, and it's done by the time you come back.

## How it works

Browsers let a page know when you leave its tab through the Page Visibility API (`document.hidden`, `document.visibilityState` and the `visibilitychange` event). Netflix listens for that and pauses the ad.

The script runs before Netflix's own code loads and makes the page always report that it's visible and focused. It also stops `visibilitychange` and window `blur` events from reaching Netflix. The ad never finds out you left.

It doesn't block or skip anything. The ad still plays all the way through, you just don't have to stare at it.

## Safari

1. Install [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) from the Mac App Store (free).
2. Open the Userscripts app and set a scripts folder, for example `~/Documents/Userscripts`.
3. Copy `safari/netflix-background-ads.user.js` into that folder.
4. In Safari, go to **Settings → Extensions**, enable Userscripts and allow it on `netflix.com`.
5. Reload Netflix.

To turn it off, click the Userscripts icon in the toolbar and toggle the script.

## Chrome

1. Download or clone this repo.
2. Open `chrome://extensions` and turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `chrome` folder.
4. Open Netflix.

Click the extension icon to toggle it. The badge shows ON or OFF, and open Netflix tabs reload automatically.

Works in other Chromium browsers too (Edge, Brave, Arc).

## Files

```
chrome/
  manifest.json
  background.js
  inject.js
safari/
  netflix-background-ads.user.js
```

## Note

If Netflix changes how it detects tab switches, this may stop working. Open an issue with what you see in the console and I'll take a look.
