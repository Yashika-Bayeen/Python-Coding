# PyPractice — Live Python Coding Platform

A static, browser-based Python coding judge (powered by Pyodide + CodeMirror) backed by Firebase Firestore, ready for **GitHub Pages**.

- **Students**: Browse problems, write Python in the browser, run sample tests or custom input, submit against hidden tests, and track solved progress (saved locally in their browser — no login required).
- **Admin**: Click **Admin** in the top bar and sign in with your admin password to add, edit, or delete questions, and auto-fill expected outputs using a reference solution.

---

## 1. Set up Firebase (Free Spark Plan)

1. Go to [Firebase Console](https://console.firebase.google.com/) and click **Create a project**.
2. In your project, click the **Web (`</>`)** icon to register a web app, and copy the `firebaseConfig` object.
3. Open `config.js` and paste your `firebaseConfig` values.
4. **Enable Firestore Database**:
   - In Firebase Console, go to **Build → Firestore Database → Create database**.
   - Choose **Start in production mode** and pick a region near you.
   - Go to the **Rules** tab, paste the contents of `firestore.rules`, and click **Publish**.
5. **Enable Admin Password Login**:
   - In Firebase Console, go to **Build → Authentication → Get started**.
   - Under **Sign-in method**, enable **Email/Password**.
   - Go to the **Users** tab → **Add user**:
     - **Email**: `admin@pypractice.local` (must match `adminEmail` in `config.js` and `firestore.rules`)
     - **Password**: choose your secret admin password.

---

## 2. Deploy to GitHub Pages (Free)

1. Create a new public GitHub repository (e.g. `pypractice`).
2. Upload all files from this `pypractice/` folder (`index.html`, `config.js`, `firestore.rules`, `README.md`) to the root of the repository.
3. On GitHub, go to **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `(root)`
   - Click **Save**.
4. Wait ~1 minute and open your live URL: `https://<your-username>.github.io/pypractice/`.
5. Click **Admin**, enter your admin password, and click **Load starter questions** (or create your own!).
