# रोज़गार सेतु (Rojgar Setu): Rule Book

Is project ke saare rules yahan likhe hain. Naya faisla ho to pehle yahan likho, phir code badlo.
Aadhaar: aapki original Rule Book (Antigravity package). Jo badla hai, wo section 9 mein wajah ke saath hai.

## 0. Maqsad
- Ye website training aur samaj ki madad ke liye hai. Kamai ke liye nahi: koi fees nahi, koi vigyapan nahi.
- Free (Spark) plan par hi rahe. Billing ya card malik ki manzoori ke bina kabhi na jode.

## 0A. Kaam karne ka tareeka (har chat mein)
1. **Suno:** pehle malik ki poori baat samjho.
2. **Poocho:** jo saaf na ho, uspar sawal karo. Andaza mat lagao.
3. **Samjhao:** apne shabdon mein batao ki kya samjha.
4. **Ruko:** malik "go ahead" bole, tabhi action plan banao aur kaam shuru karo.
- "Go ahead" se pehle sirf padhna, dhoondhna aur jaanchna theek hai. Code badalna, publish karna ya kharcha wala koi kaam nahi.
- Ek kaam ka "go ahead" doosre kaam par laagu nahi hota.
- Jawab aasaan Hinglish mein.

## 1. Brand
- Naam: `रोज़गार सेतु`, "सेतु" indigo mein. Subtitle: `जॉब सर्च व करियर पोर्टल`.
- **Logo** (`Mark`, file `public/logo/`): do sone ki suiyan = pul ke khambe, safed dhaaga = pul ki taar, seedhi line = raasta. Matlab: textile + setu.
- Logo ke rang na badlein, use kheenchein ya ghumayein nahi. Dhaaga kabhi peela na ho. Kam se kam 32px. Chaaron taraf logo ki ek-chauthai jagah khaali.
- Font: poori website mein **Anek** (har lipi ka ek hi parivaar). Doosra font na jode.
- Emoji icon nahi; sirf Lucide line icons (`Ic`).

## 2. Design
| Kaam | Rang |
|---|---|
| Hero, WhatsApp patti | Neel `#121A5C` |
| Button, link | Indigo `#2B3BCB` |
| Sabse khaas button (काम पोस्ट करें) | Haldi `#FFB31A`, gehre akshar |
| Akshar | Syahi `#12163A` |
| Background | `#F5F6FA`, card safed |
- Rang `src/tokens.js` se lein. Haldi rang kam hi istemal ho, tabhi khaas lagta hai.
- Har hunar ka apna kapda hai (`Swatch.jsx`), jise bina padhe pehchana ja sake. Kaam aur mil par kapda, insaan par naam ke akshar.
- 1360px container, 3 column, 18px gol kone, halki chhaya. Phone-frame, dark theme aur mote kaale border nahi.
- Home: search aur sui-dhaage ka pul, live ginti, milein, hunar, 3-column list, WhatsApp, suraksha, raay, footer.

## 3. Header
- Height 72px. Brand kabhi na toote aur na kate.
- Order: logo + naam, जॉब्स, कारीगर डायरेक्टरी (ginti), आज के तुरंत काम. Right: bhasha, एडमिन, लॉगिन / रजिस्टर, काम पोस्ट करें.
- Jagah kam ho to pehle एडमिन sirf icon, phir रजिस्टर login box ke andar, 1100px se neeche bottom bar. Bengali aur Odia mein ye pehle hota hai.
- Har badlav ke baad 1366, 1280, 1180, 1024, 768, 390 aur 360px par sabhi 8 bhashaon mein dekho.

## 4. Bhasha
- 8 bhashayein: hi, gu, bn, en, bh, as, or, mr. Default hi.
- Naya text seedha screen mein mat likho. `src/text.js` mein aathon bhashaon mein likho; test ek bhi kami pakad leta hai.
- Admin console sirf English mein hai.
- Live se pehle har bhasha ko us bhasha ka jaankar padhe.

## 5. Kaam ke niyam
- Saare niyam `src/store.js` ke `reduce` mein hain. Screen se seedha data mat badlo.
- Button wahi dikhao jo sach mein kaam kare. "Ho gaya" tabhi likho jab ho gaya ho.
- Apply, save, post, offer aur report ke liye login zaroori. Dekhna sabke liye khula.
- Sirf mil apne kaam par hire kar sakti hai. Ek kaam par ek karigar ki ek hi arzi.
- Raay sirf hire hone ke baad, dono taraf se ek-ek baar.
- Jagah bharte hi kaam list se hat jaye.
- Roz ki dihadi ko 26 din se guna karke mahine ka andaza dikhao; sort bhi isi se. Per-piece ka andaza mat lagao.
- CSV mein galat line chhodo aur wajah batao.

## 6. Bharosa aur suraksha
- Karigar ke liye 100% muft. Fraud alert footer mein laal rang mein.
- Jhoothe daave nahi: asli company ka naam bina likhit anumati ke nahi, banayi hui ginti, raay, helpline ya sanstha ka samarthan nahi.
- Ginti hamesha asli data se bane. Sample data par "training site, sample data" wala note likha rahe.
- `✓` ka matlab: admin ne khud jaancha. GST number ka sahi format hona jaanch nahi hai.
- Chhipa hua phone number karigar ki haan ke bina na dikhe.
- Sample mein kabhi phone number mat likho; wo kisi asli insaan ka ho sakta hai.
- Password, API secret aur admin ka mobile number code mein kabhi nahi.

## 7. Code
- React + Vite. `<form>` tag nahi. Vite: host 0.0.0.0, port 5173, allowedHosts true (sirf local testing ke liye).
- Commit se pehle: `npm test` aur `npm run build` dono pass.

## 8. Live karne ke niyam
- Malik ke "go" ke bina kuchh live nahi hoga.
- Pehle preview link, malik ki manzoori, phir live.
- Stage 1 (demo live): "training site, sample data" wala note likha rahe. Asli karigaron ko register karne ke liye na kaho, kyunki data ek hi phone mein rehta hai.
- Stage 2 (asli launch) se pehle ye sab zaroori:
  - shared database, aur `reduce` wale saare check server par (Firestore Security Rules) bhi
  - asli OTP ya Google login; code 1234 band
  - admin ka alag asli login; sample admin aur sample data hata do
  - phone number sirf unhe mile jinhe haq hai; public list mein kabhi nahi
  - privacy policy, terms aur data delete karne ka tareeka
  - budget alert aur OTP ki limit, taaki bill achanak na badhe
- Secret kabhi chat ya repo mein nahi; GitHub Secrets ya environment settings mein.
- Har live version ka pichhla version Firebase se wapas laya ja sake.

- Stage 1 mein website Google search mein nahi aani chahiye (`noindex`), kyunki kaam sample hain. Stage 2 mein hatayein.

## 8A. Live se pehle jaanch
- `npm test`, poora flow (register, post, apply, hire, review, admin), 8 bhashaein, 360 se 1366px, offline, double-tap, back button, kharab saved data.
- Contrast aur keyboard (axe) mein koi serious galti nahi.
- Jo baat Stage 1 mein sach nahi hai wo mat likho (jaise "sabko turant dikhega").

## 9. Original rules se kya badla
| Pehle | Ab | Wajah |
|---|---|---|
| Browser storage nahi | Storage hai | Refresh par data bana rahe. Database aane par hatega. |
| Mil ka login GSTIN + password | Mobile + code, GST optional | Bina server ke password surakshit nahi rakha ja sakta. |
| Admin seedha khulta tha | Demo admin alag box se | Live mein asli admin login lagega. |
| Reliance, Arvind, Welspun; 8,500+; STA/SGCCI; toll-free | Hataye gaye | Pakke saboot ke bina daava nahi. |
| WhatsApp alert signup | WhatsApp mein aaj ke kaam ki list khulti hai | Apne aap message bhejne ke liye alag service chahiye. |
| Neela briefcase logo, `#2563EB`, coral button, Hind font, emoji | Sui-dhaage ka pul, neel aur haldi, Anek, line icons | Malik ne top-brand level ka look maanga. |

## 10. Faislon ki diary
- 2026-12-26: Dark version hataya, blue portal design apnaya.
- 2026-12-26: Hosting ke liye Firebase Hosting ka plan. Deploy "go" ka intezaar kar raha hai.
- 2026-12-26: Malik ne Stage 1 ke liye "go" diya. Maqsad: training aur samaj ki madad. Deploy `scripts/deploy.sh` se: pehle 7 din ka test link, phir malik ke "yes" par live.
- 2026-12-26: Live se pehle poora audit; mili galtiyan theek ki gayi. Deploy Monday ko malik karenge.
- 2026-12-26: Naya logo, rang, font aur poora look (malik ke kehne par).
- 2026-12-26: Kaam karne ka tareeka tay hua (section 0A). Play Store app par baat shuru; sawal pooche gaye, kaam "go ahead" ke baad.
