PROJECT JARVIS — IPHONE WEB APP

WHAT THIS IS
A static, installable dashboard prototype. It does not contain an AI model or a voice-cloning service. The ACTIVATE JARVIS button opens the iOS Shortcut named "JARVIS". That Shortcut should contain the "Speak to GPT Voice" action.

IMPORTANT
1. If your Shortcut has a different name, edit SHORTCUT_NAME in app.js.
2. The dashboard's command field copies the typed command, then launches the Shortcut. Because Speak to GPT Voice starts listening for spoken input, read the copied command aloud after it opens.
3. No API key, account password, microphone recording, or personal data is stored by this app.
4. The app needs to be hosted on an HTTPS website before it can be installed as a Home Screen web app. Opening index.html directly from Files is not enough for PWA installation.

HOSTING
Upload the contents of this folder to a static HTTPS host (for example, a private GitHub Pages repository/site or another trusted static host). Keep the repository private if you do not want the source publicly visible; note that some hosting plans require public repositories.
Then open the HTTPS site in Safari on your iPhone:
Share → Add to Home Screen → turn on "Open as Web App" if shown → Add.

CUSTOMISATION
- Edit SHORTCUT_NAME in app.js if needed.
- The design is in styles.css.
- The app uses no external JavaScript libraries or analytics.
