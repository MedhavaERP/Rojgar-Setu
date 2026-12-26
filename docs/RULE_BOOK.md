# रोज़गार सेतु (Rojgar Setu): Rule Book

Is project ke saare rules yahan likhe hain. Naya faisla ho to pehle yahan likho, phir code badlo.
Aadhaar: aapki original Rule Book (Antigravity package). Jo badla hai, wo section 9 mein wajah ke saath hai.

## 0. Maqsad
- Ye website training aur samaj ki madad ke liye hai. Kamai ke liye nahi: koi fees nahi, koi vigyapan nahi.
- Free (Spark) plan par hi rahe. Billing ya card malik ki manzoori ke bina kabhi na jode.

## 1. Brand
- Header mein naam hamesha `रोज़गार सेतु`: "रोज़गार" `#0F172A`, "सेतु" `#2563EB`. Purana naam Karigar Setu nahi.
- Subtitle: `जॉब सर्च व करियर पोर्टल`. Header mein koi domain nahi.
- Logo: `JobSearchLogo` (blue gradient, safed briefcase, search lens).
- Hindi heading font: Hind, phir Noto Sans Devanagari.

## 2. Design
- Desktop par poora Naukri-style portal: 1360px container, 3 column. Phone-frame, dark theme aur mote kaale border nahi.
- Brand ke rang `src/tokens.js` ke `NK` mein hain. CSS inhi ko istemal kare.
- Home par ye sab rahe: search, live ginti, bharti wali milein, hunar chips, 3-column list, WhatsApp section, suraksha, raay, 5-column footer.

## 3. Header
- Height 72px. Brand kabhi do line mein na toote aur na kate.
- Order: logo + naam, line, जॉब्स, कारीगर डायरेक्टरी (ginti), ⚡ आज के तुरंत काम. Right: bhasha, एडमिन, लॉगिन / रजिस्टर, + काम पोस्ट करें.
- Jagah kam ho to: 1340px par एडमिन sirf icon, 1180px par रजिस्टर login box ke andar, 1000px se neeche bottom bar.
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
| Hind weight 800 | 700 | Hind mein 800 hota hi nahi. |

## 10. Faislon ki diary
- 2026-12-26: Dark version hataya, blue portal design apnaya.
- 2026-12-26: Hosting ke liye Firebase Hosting ka plan. Deploy "go" ka intezaar kar raha hai.
- 2026-12-26: Malik ne Stage 1 ke liye "go" diya. Maqsad: training aur samaj ki madad. Deploy `scripts/deploy.sh` se: pehle 7 din ka test link, phir malik ke "yes" par live.
- 2026-12-26: Live se pehle poora audit; mili galtiyan theek ki gayi. Deploy Monday ko malik karenge.
