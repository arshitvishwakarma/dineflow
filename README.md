DINEFLOW - POORA SETUP (step by step)
======================================

FOLDER
dineflow/
  index.html  auth.html  admin.html  menu.html
  firestore.rules                 <- Firebase rules (Firestore Rules mein paste)
  css/style.css
  js/firebase.js                  <- SIRF ye file aapko bharni hai (Firebase config)
  js/common.js
  images/hero/                    <- front page ke peeche ki photos: 1.jpg, 2.jpg ... (jitni chaho)
  images/dishes/                  <- dish ki photo: chilli-paneer.jpg, cold-coffee.jpg ...

=== PART 1: FIREBASE ===

Step 1. Project banao
 1. https://console.firebase.google.com kholo, Google se login karo.
 2. "Create a project" > naam "dineflow" > Continue.
 3. Google Analytics OFF karo > Create project > Continue.

Step 2. Web app register karo aur config lo
 1. Project khulne par upar </> (Web) icon dabao.
 2. App nickname: dineflow-web. Firebase Hosting ka tick MAT karo. Register app.
 3. "firebaseConfig" dikhega. Usme ye 4 values copy karo: apiKey, authDomain, projectId, appId.
 4. VS Code mein js/firebase.js kholo, YOUR_API_KEY, YOUR_PROJECT.firebaseapp.com, YOUR_PROJECT_ID, YOUR_APP_ID ki jagah apni values daalo. Save karo.
    (Ye file GitHub par bhi jaayegi, Firebase config public hi hota hai, ye normal hai.)

Step 3. Login (Email/Password) on karo
 1. Left menu: Build > Authentication > Get started.
 2. Sign-in method tab > "Email/Password" > Enable (pehla toggle on) > Save.
 3. (Optional) Settings tab > Password policy: 8+ characters, uppercase, lowercase, number, symbol on karo.

Step 4. Database banao
 1. Left menu: Build > Firestore Database > Create database.
 2. Location: asia-south1 (Mumbai) > Next.
 3. "Start in production mode" chuno > Create/Enable.
 4. Database khulne par 1-2 minute ruko (loading khatam hone do).

Step 5. Rules paste karo (ZAROORI)
 1. Firestore ke upar Rules tab kholo.
 2. Editor mein sab purana text hatao (Ctrl+A, Delete).
 3. firestore.rules file kholo, uska pura text copy karo, editor mein paste karo.
 4. Publish dabao. "Rules published" aana chahiye.
 Agar "unknown error" aaye: 2-3 minute ruko, page refresh karo, phir Publish. Incognito mein bhi try kar sakte ho.

Step 6. Authorized domain add karo (Vercel link ke baad ZAROORI)
 1. Authentication > Settings > Authorized domains > Add domain.
 2. Apna Vercel domain likho bina https:// ke, jaise dineflow-xyz.vercel.app. Add dabao.
    (localhost pehle se allowed hota hai, laptop par Live Server chal jayega.)

=== PART 2: LAPTOP PAR TEST ===

 1. VS Code mein dineflow folder kholo > Extensions mein "Live Server" install karo.
 2. index.html par right click > Open with Live Server.
 3. Sign up karo (Gmail address, strong password). Admin panel khulna chahiye.
 4. Firebase > Firestore > Data mein "cafes" collection dikhna chahiye. Matlab sab jud gaya.

=== PART 3: MENU BANAO ===

 1. Admin > Menu tab > menu ki photo (JPG/PNG) ya PDF choose karo > "Scan menu" > list check karo, galti theek karo > "Add all to menu".
    Ya "Add one item" se haath se add karo.
 2. Settings tab: UPI ID daalo (jaise name@bank) > Save UPI ID. Neeche ₹1 ka test QR aata hai, phone se scan karke check karo.
 3. Settings mein "Payment before order" ON karo, agar customer pehle pay kare to.
 4. Menu tab > "Make menu live" dabao. QR aayega > "Download QR" se image lo.

=== PART 4: VERCEL PAR LIVE (free) ===

 A. GitHub
   1. github.com > New repository > naam "dineflow" > Public > Create.
   2. "uploading an existing file" par click karo. dineflow folder ke ANDAR ki saari files aur folders drag karo (folder khud nahi). index.html repo ke sabse upar dikhni chahiye.
   3. Commit changes.
 B. Vercel
   1. vercel.com > Continue with GitHub.
   2. Add New > Project > dineflow ke saamne Import.
   3. Framework Preset: Other. Build/Output khaali. Root Directory: agar index.html sabse upar hai to ./ rehne do.
   4. Deploy. 1 minute mein link milega.
 C. Deploy ke baad: Part 1, Step 6 (Authorized domain) karo. Phir Vercel link par admin kholo, Settings se UPI dobara check karo, QR ab Vercel link wale admin se hi download karo (purana localhost wala QR fenk do).

=== PART 5: CUSTOMER KA FLOW ===

 1. Customer QR scan karta hai > menu > dish chuno > "Pay ₹X" (agar Payment before order ON hai) > UPI app se pay > 12-digit UTR daalo > "I have paid, place order".
 2. Admin > Orders mein "Payment to verify" card aata hai. Bank/UPI app mein UTR wali credit check karo > "Confirm payment". Order active ho jata hai.
 3. Order "Ready" hone par customer ko awaaz/vibration aati hai (agar page khula ho).
 4. Customer feedback deta hai (order ke baad).

NOTES
 - UPI payment apne aap verify nahi hoti (bina gateway ke). Owner bank/UPI app se check karke confirm karta hai.
 - Merchant (business) UPI ID behtar hai. Personal ID par kuch apps bade amount rok sakte hain.
 - Photos: images/hero aur images/dishes mein apni photos. Chhoti rakho (600-800px, 100-200 KB).
 - Pehli baar deploy ke baad hard refresh karo.
