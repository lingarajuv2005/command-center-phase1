# Command Center – Phase 1 setup (all free, no card)

## 1. Firebase project
1. Go to console.firebase.google.com, sign in with Google, **Add project**, name it, turn Analytics OFF.
2. Stay on the free **Spark** plan. Never click Upgrade/Blaze.
## 2. Email/Password login
Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save.
## 3. Firestore
Build > Firestore Database > Create database > Standard, location **asia-south1 (Mumbai)** (cannot change later) > Production mode.
## 4. Security rules
Firestore > Rules tab > delete everything > paste the contents of `firestore.rules` > Publish.
## 5. Connect the app
Project settings (gear) > Your apps > Web `</>` > register (no Hosting) > copy the config values into `js/firebase.js` (apiKey, authDomain, projectId, appId). These values are not secrets.
## 6-7. GitHub
Sign up at github.com > New repository `command-center` (Public; GitHub Pages is free for public repos) > "uploading an existing file" > drag in ALL files and folders from this project, keeping the folder structure > Commit.
## 8. Deploy
Repo Settings > Pages > Source: Deploy from a branch > `main` / `(root)` > Save. After ~1 minute your URL is `https://YOURNAME.github.io/command-center/`.
**Then:** Firebase > Authentication > Settings > Authorized domains > Add `YOURNAME.github.io`.
## 9-10. Use and install
Open the URL on PC and phone, register, log in. Android Chrome: menu > Install app. iPhone Safari: Share > Add to Home Screen. Windows Chrome/Edge: install icon in the address bar.
## 11. Test sync and offline
Add a note on the PC; open the app on your phone and watch it appear. Turn on airplane mode, add a record (header shows Offline), turn it off: it syncs by itself.
## 12. Backup
More > Download JSON backup (do this monthly). Restore: More > choose the file > confirm.

## Common errors
- `auth/unauthorized-domain`: add your github.io domain (step 8).
- `Missing or insufficient permissions`: rules not published, or you are not logged in.
- Blank page: a typo in `js/firebase.js`, or files uploaded without folders. Press F12 > Console.
- Old version showing after an update: hard refresh (Ctrl+Shift+R) or reopen the installed app.

## Free-tier facts (checked)
- Firebase Storage now requires the paid Blaze plan, even for new free-usage buckets, so it is NOT used. Photos/PDFs will be stored locally in IndexedDB (Phase 2) and will NOT sync between devices.
- Firestore on Spark has a daily free quota. Check firebase.google.com/pricing for current numbers.
- PINs are convenience locks stored on each device.

## Phase 2 (not included yet)
Photo/PDF attachments (C-Form, certificates, duty photos), weekly/monthly/calendar views, notification reminders, study progress dashboards, reports/charts, CSV export.
