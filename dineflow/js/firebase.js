// STEP: Firebase console > Project settings > Your apps > Web app se config copy karke yahan paste karo
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import * as fs from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import * as au from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const config = {
  apiKey: "AIzaSyBPLLxtJURO_SkTvTzcw8Zj9B0E-AUvIMU",
  authDomain: "dineflow-deb79.firebaseapp.com",
  projectId: "dineflow-deb79",
  appId: "1:182009059589:web:68e1ac2c81015a944f7f6c"
};
const app = initializeApp(config);
export const db = fs.getFirestore(app);
export const auth = au.getAuth(app);
export { fs, au };
