# Open with Freedium Chrome Extension

This Chrome extension adds a right-click (context menu) option to open any link or the current page using [Freedium](https://freedium.cfd/), allowing you to bypass paywalls and read articles for free.

## Features
- **Right-click on any link or page** to open it with Freedium.
- Simple, privacy-friendly, and easy to use.

## How It Works
When you right-click on a link or page, you'll see an option "Open with Freedium." Selecting this will open the URL via Freedium in a new tab.

## Installation
1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" (top right).
4. Click "Load unpacked" and select the `freedium-extension` folder.

## Usage
1. Right-click on any link or empty area of a page.
2. Click "Open with Freedium" in the context menu.
3. The link or page will open in a new tab using Freedium.

## Files
- `manifest.json`: Chrome extension manifest (v3).
- `background.js`: Handles context menu and tab opening logic.
- `icon16.png`, `icon48.png`, `icon128.png`: Extension icons.

## Permissions
- `contextMenus`: To add the right-click menu.
- `tabs`: To open new tabs.
- `clipboardRead`: (Optional, for future enhancements).

## License
MIT
