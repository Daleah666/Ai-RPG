# 📸 Nova's VRChat link

Lets the subliminal studio (Forge Omni Plus, and Front Stage's 🌀 Forge tab) take pictures in VRChat.

## Turn it on
1. In VRChat: Action menu › Options › OSC › **Enabled** (once).
2. Double-click **Start Nova VRChat.bat**. A small window says the link is ON. (First time only: if Python isn't installed it opens the free Microsoft Store page for it.)
3. In the studio, open Nova › 📸 tab › switch **VRChat mode** on.

Optional: run **Add button link (optional).bat** once, and the studio's **▶ Turn on** button starts the link for you. **Remove button link.bat** undoes it.

## What you get
- **📸 Snap**, **🤳 Selfie** (camera looks at you), **⏱️ Timer**, **Close camera**
- **🎞️ Photoshoot**: N photos, one every few seconds
- **Chatbox**: type a line, it pops up over your head in VRChat (everyone nearby sees it)
- **Newest photos** right in the tab, **✨ Use in my visuals** copies them into a **📸 VRChat** visual program (or switch on auto)
- Ask Nova in chat: "take a selfie", "do a photoshoot", "put my VRChat pics in my visuals"

## Off means off
- Nothing starts with Windows. It only runs after you start it.
- Switching VRChat mode off in the studio closes VRChat's camera and quits the link.
- No word from the studio for 15 minutes (tab closed, PC asleep) and it quits by itself.
- Closing its window quits it too.
- While the switch is off the studio makes no calls at all.

## Details
- Listens on `http://127.0.0.1:9070` (this PC only, answers only to `127.0.0.1`/`localhost`), sends OSC to VRChat on `127.0.0.1:9000` (`/usercamera/Mode`, `LookAtMe`, `Zoom`, `ShowUIInCamera`, `Capture`, `CaptureDelayed`, `Close`; `/chatbox/input`).
- Reads photos from `Pictures\VRChat` (or OneDrive Pictures). Never moves, changes or deletes a photo.
- Settings by environment variable: `NOVA_VRC_PORT`, `NOVA_VRC_OSC`, `NOVA_VRC_IDLE` (minutes), `NOVA_VRC_PHOTOS`.
- Works from Front Stage (an extension page with localhost access). On the claude.ai page Chrome may ask to allow local network access, and the page's own rules can still block it.
