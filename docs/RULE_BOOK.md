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
- Naam: `रोज़गार सेतु`, "सेतु" neele mein. Subtitle: `जॉब सर्च व करियर पोर्टल`.
- **Logo** (`Mark`, file `public/logo/`): do sone ki suiyan = pul ke khambe, safed dhaaga = pul ki taar, seedhi line = raasta. Matlab: textile + setu.
- Logo ka tile chamakdar neela, sui sunehri. Rang na badlein, use kheenchein ya ghumayein nahi. Dhaaga kabhi peela na ho. Kam se kam 32px. Chaaron taraf logo ki ek-chauthai jagah khaali.
- Font: poori website mein **Anek** (har lipi ka ek hi parivaar). Doosra font na jode.
- Emoji icon nahi; sirf Lucide line icons (`Ic`).

## 2. Design
| Kaam | Rang |
|---|---|
| Hero, WhatsApp patti | Halka aasmani `#E8F0FF` |
| Footer | `#EDF3FE` |
| Button, link | Chamakdar neela `#1F63E9` |
| Sabse khaas button (काम पोस्ट करें) | Narangi `#FF9F1C`, gehre akshar |
| Akshar | Syahi `#12163A` |
| Background | `#F7F9FC`, card safed |
- Rang `src/tokens.js` se lein. Narangi rang kam hi istemal ho, tabhi khaas lagta hai.
- Har hunar ka apna kapda hai (`Swatch.jsx`), jise bina padhe pehchana ja sake. Kaam aur mil par kapda, insaan par naam ke akshar.
- 1360px container, 3 column, 18px gol kone, halki chhaya. Bade hisse par gehra rang nahi. Phone-frame, dark theme aur mote kaale border nahi.
- Home: search aur sui-dhaage ka pul, live ginti, milein, hunar, 3-column list, WhatsApp, suraksha, raay, footer.

## 3. Header
- Height 72px. Brand kabhi na toote aur na kate.
- Order: logo + naam, जॉब्स, कारीगर डायरेक्टरी (ginti), आज के तुरंत काम. Right: bhasha, एडमिन, लॉगिन / रजिस्टर, काम पोस्ट करें.
- Jagah kam ho to pehle एडमिन sirf icon, phir रजिस्टर login box ke andar, 1100px se neeche bottom bar. Bengali aur Odia mein ye pehle hota hai.
- Har badlav ke baad 1366, 1280, 1180, 1024, 768, 390 aur 360px par sabhi 18 bhashaon mein dekho.

## 4. Bhasha
- 18 bhashayein: hi, gu, bn, en, mr, te, ta, kn, ml, pa, or, as, bh, ur, mai, raj, kok, sat. Default hi.
- Santali abhi **beta**: jahan pakka anuvaad nahi (`null`), wahan Hindi dikhti hai. Suraksha ya paise wali baat andaze se kabhi anuvaad mat karo.
- Screen ka har text `src/text.js` mein, aur shahar, rajya, ilaake, machine ke naam `src/names.js` mein. Dono mein bhashaon ka kram ek hi hai. Test ek bhi kami pakad leta hai.
- Machine ke naam ka matlab mat badlo, sirf lipi (Schiffli = शिफली).
- Mil aur logon ke naam jaise likhe gaye waise hi rahein.
- Urdu daayein se baayein chalti hai. CSS mein `left/right` ki jagah `inline-start/end`.
- Font sirf chuni hui bhasha ka load ho. Bhasha ki list phone ke apne font mein.
- Admin console sirf English mein hai.
- Live se pehle har bhasha ko us bhasha ka jaankar padhe. Spelling seedha `names.js` ya `text.js` mein theek ho sakti hai.

## 4A. Poora India, har kaam
- 28 rajya aur 8 kendra shasit pradesh. Shahar ki har list mein pehle textile hub (`HUBS`), phir rajya ke hisaab se baaki. Jo list mein nahi, wo khud likh sake (shahar, gaon, pincode + rajya).
- Kisi ek shahar ya rajya ka naam website ke mukhya text mein nahi.
- Kaam 57 tarah ke: textile hamesha sabse upar, baaki 8 group mein (`GROUPS`). Textile ka apna kapda pattern, baaki ka icon.
- Textile ke bahar ke kaam mein helper/master jaisa level nahi.
- Kaam ki list ka kram: apna shahar, apna rajya, textile hub, phir baaki India. Bina login ke hub pehle.
- **Koi bhi account post kar sakta hai**, karigar bhi. Apne hi kaam par arzi ya khud ko hire nahi.

## 5. Kaam ke niyam
- Saare niyam `src/store.js` ke `reduce` mein hain. Screen se seedha data mat badlo.
- Button wahi dikhao jo sach mein kaam kare. "Ho gaya" tabhi likho jab ho gaya ho.
- Apply, save, post, offer aur report ke liye login zaroori. Dekhna sabke liye khula.
- Hire wahi kare jisne kaam post kiya. Ek kaam par ek karigar ki ek hi arzi.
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
  - asli Google login (OTP baad mein); code 1234 band
  - admin ka alag asli login; sample admin aur sample data hata do
  - phone number sirf unhe mile jinhe haq hai; public list mein kabhi nahi
  - privacy policy, terms aur data delete karne ka tareeka
  - budget alert aur OTP ki limit, taaki bill achanak na badhe
- Secret kabhi chat ya repo mein nahi; GitHub Secrets ya environment settings mein.
- Har live version ka pichhla version Firebase se wapas laya ja sake.

- Stage 1 mein website Google search mein nahi aani chahiye (`noindex`), kyunki kaam sample hain. Stage 2 mein hatayein.

## 8A. Live se pehle jaanch
- `npm test`, poora flow (register, post, apply, hire, review, admin), 18 bhashaein, 360 se 1366px, offline, double-tap, back button, kharab saved data.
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
| Neela briefcase logo, `#2563EB`, coral button, Hind font, emoji | Sui-dhaage ka pul, halka aasmani, neela aur narangi, Anek, line icons | Malik ne top-brand level ka look maanga. |

## 10. Faislon ki diary
- 2026-12-26: Dark version hataya, blue portal design apnaya.
- 2026-12-26: Hosting ke liye Firebase Hosting ka plan. Deploy "go" ka intezaar kar raha hai.
- 2026-12-26: Malik ne Stage 1 ke liye "go" diya. Maqsad: training aur samaj ki madad. Deploy `scripts/deploy.sh` se: pehle 7 din ka test link, phir malik ke "yes" par live.
- 2026-12-26: Live se pehle poora audit; mili galtiyan theek ki gayi. Deploy Monday ko malik karenge.
- 2026-12-26: Naya logo, rang, font aur poora look (malik ke kehne par).
- 2026-12-26: Kaam karne ka tareeka tay hua (section 0A). Play Store app par baat shuru; sawal pooche gaye, kaam "go ahead" ke baad.
- 2026-12-26: Admin sirf malik, login Google, Play Store Stage 2 ke baad malik ke naam par. Plan section 11 mein likha gaya.
- 2026-12-26: 6 nayi bhashayein jodi (te, ta, kn, ml, pa, ur), kul 14. Shahar, machine aur bhasha ke naam bhi har bhasha mein.
- 2026-12-26: Maithili, Rajasthani, Konkani aur Santali (beta) jodi, kul 18.
- 2026-12-26: Marathi header laptop par bahar nikalta tha, theek kiya. Header badalne par sabhi 18 bhashaon mein 360 se 1440px dekho.
- 2026-12-26: Gehra neel hataya. Malik ne halka aasmani rang chuna (option A); logo aur icon bhi usi mein.
- 2026-12-26: Poora India (36 rajya/pradesh, 198 shahar, hub upar), har tarah ka kaam (57), aur koi bhi post kar sake.

## 11. Action plan: Stage 2 aur Play Store
Har charan ke ant mein **ruko**: malik ka "go ahead" mile tabhi agla charan. Abhi sirf plan likha hai, kuchh bana nahi hai.

### Tay ho chuke faisle
- Kram: website demo, phir Stage 2, phir Play Store.
- Play Store account malik ke apne naam par. Admin sirf malik.
- Login: Google. OTP baad mein, alag manzoori se. iPhone app abhi nahi.
- Kharcha: sirf Play Store ki fees. Firebase free plan, card nahi.
- Testing: malik 15-20 log jodenge.

### Charan 1: Website demo live (Monday)
- Malik: free Firebase project, Project ID dena, test link dekhna, live ke liye `yes`.
- Claude: taiyar command, live link ki jaanch.
- **Poora kab:** link do alag phone par khule, awaaz, Call aur WhatsApp button chalein.

### Charan 2: Shared database aur asli login
Claude banayega:
1. Google login. Pehli baar naam, kaam, shahar, phone number aur "meri umar 18 ya zyada hai".
2. Firestore database: log, kaam, arziyan, raay, number maangna, shikayat.
3. Phone number alag band jagah mein. Sirf khud, admin, ya jise karigar ne haan kahi ho, wahi dekh sake.
4. `src/store.js` ke saare niyam Firestore Security Rules mein bhi, taaki koi app ko chhod kar seedha database na badal sake.
5. Admin sirf malik ka Google account. Uska email code ya GitHub mein nahi likha jayega; Firebase console se set hoga.
6. App aur website dono se account delete. Privacy policy aur niyam ke page.
7. Sample log aur kaam hatana, "training site" wale note badalna, `noindex` hatana, code 1234 band.
8. Ek baar mein 20 kaam load, taaki free limit bache.

Malik karenge: Firebase mein Google login chalu karna (click ke steps milenge), madad wala alag email banana, privacy policy padhna.
- **Poora kab:** ek phone ka job doosre phone par dikhe; doosre ka number chori se na khule; admin panel kisi aur se na khule; delete karne par data sach mein hate; Security Rules ke test pass.

### Charan 3: Chhote group ka istemal
- 15-20 log: lagbhag 12-15 karigar aur 3-5 mil. Kam se kam 2 hafte.
- Malik har `✓` se pehle phone karke jaanche. Hafte mein ek baar admin se CSV copy rakhe (free plan mein apne aap backup nahi).
- Claude galtiyan theek kare; har bhasha ek jaankar padhe.
- **Poora kab:** kam se kam 5 asli kaam par arzi aur 2 hire bina madad ke ho jayein, aur koi badi galti baaki na ho.

### Charan 4: Android app
- Pehle website ka pakka address tay ho (`web.app` ya apna domain). App usi se judta hai; baad mein badalna mushkil hai.
- Claude: website ko app ka roop (Trusted Web Activity), icon, store ke photo aur likhawat Hindi aur English mein, Data safety form ke jawab ka draft.
- Malik: Play Console account, fees, pehchan ki jaanch. App ki signing key malik ke paas surakshit rahe, GitHub par kabhi nahi.
- **Poora kab:** app phone mein bina browser patti ke khule, login aur Call chale.

### Charan 5: Play Store
1. Closed testing: 12 se zyada log, 14 din lagataar, app sach mein chalayein.
2. Production ki arzi, Google ki jaanch.
3. Pehle thode logon ko, phir sabko.
- **Poora kab:** app Play Store par naam se mile aur install ho.

### Khatre aur bachav
| Khatra | Bachav |
|---|---|
| Free limit (50,000 read roz) khatam, us din database ruk jaye | Kam data load, hafte mein usage dekhna, badhne par malik se poochhna |
| Jhoothi mil ya paisa maangne wala | Admin ki jaanch, shikayat, turant band |
| Galat phone number | `✓` sirf phone karke |
| Bachchon se kaam | 18+ zaroori, shikayat par turant band |
| Google app reject kare | Charan 3 poora kiye bina app na bheje |
| Tester chhod dein | 12 ki jagah 15-20 log |
| Data kho jaye | Hafte ki CSV copy |

### Agla kadam
Charan 1, Monday. Malik Project ID bhejenge.
