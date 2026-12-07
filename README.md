# VlogIT - Proba tehnica departament IT

Acesta e proiectul meu pentru proba tehnica la IT. A fost prima data cand am lucrat cu Node.js, Express si MongoDB, si in general prima data canf am facut backend + baza de date de la zero, deci mult timp s-a dus pe intelegerea conceptelor.

Am mers pe stack-ul recomandat de departament si aratat la workshopuri: React + Vite pe frontend, Express + MongoDB (Mongoose) pe backend

Nu e perfect... Unele texte au ramas in engleza altele in romana, deci am o corcitura de limbi pe acolo, si nu am reusit sa fac design ul de pe Figma pe toate paginile, doar pe Homepage, si nici bonusurile.

### Ce contine
- **Backend**
    - `Express + MongoDB`
    - register/login cu `JWT`
    - parole hashurite cu `bcrypt`
    - `middleware` de autentificare pentru rutele protejate
    - rol `user/admin` in baza de date
    - `crud` de baza pentru vloguri (creare, listare, vlog individual)
    - like/unlike persistent (un user poate da un singur like per vlog)
    - leaderboard cu top 3 dupa likeuri
    - taguri cu cautare si filtrare
- **Frontend**
    - `React + Vite + React Router`
    - pagini `Home`, `Login`, `Register`, `Profile` si `Vlogs`
    - `Navbar stateful` (se schimba dupa login, pagina curenta e evidentiata, hamburger pe mobil)
    - `footer` cu contact si social media
    - Pe `Profile`: card cu datele userului, vlogurile proprii si un modal pentru postare
    - Pe `Vlogs`: leaderboard, toate vlogurile, buton de likr si meniu de filtre cu search
    - `AuthContext` global, iar `Profile` e protejat (redirect la login daca nu esti logat)
- **Resposive**
    - Homepage, navbar si listele de vloguri se adapteaza pe desktop, tableta si mobil

### Rulare / Pornire
- Este necesara instalarea `Node.js >= 22.22` si de `MongoDB Comunity Server` pornit local
1. *Backend*
```
cd backend
npm install
npm run dev
```
- Inainte este necesar sa creezi `backend/.env` de tipul:
```
MONGODB_URI=mongodb://127.0.0.1:27017/VlogIT
PORT=5005
JWT_SECRET=<orice string random si lung>
```
- Serverul va porni apoi pe `http://localhost:5005`
2. *Frontend*
```
cd frontend
npm install
npm run dev
```
- Siteul va fi accesibil pe `http://localhost:5173`

### Clarificari
- Tokenul si datele userului sunt salvate in `localStorage` (cheia `auth`), deci ramanw logat si dupa ce da refresh. Acest token expira dupa 7 zile
- Endpointurile principale sunt:
    - `/api/auth/register`
    - `/api/auth/login`
    - `/api/auth/me`
    - `/api/vlogs`
    - `/api/vlogs/top`
    - `/api/vlogs/mine`
    - `/api/vlogs/tags`
    - `/api/vlogs/:id`
    - `/api/vlogs/:id/like`
- Rutele protejate cer headerul `Authorization: Bearer <token>`. Lipsa lui se va raspunde cu `401`
- Filtrarea dupa taguri se face cu `OR` (ex: `/api/vlogs?tags=travel,gaming` intoarce vlogurile care au macar unul dintre taguri)
- Tagurile sunt salvate cu litere mici si fara dubluri
- Campul `role` exista, dar nu e inca folosit in aplicatie. Un `admin` se poate seta manual din `Compass`

### Ce am invatat
- Cum functoineaza autentificarea cu `JWT` si de ce parolele se salveaza hashuite
- Cum se construieste un backend cu `Express` si `MongoDB`, cu rute protejate prin `middleware`
- Cum se leaga `fontend`ul de `backend` si cum testez `endpoint`urile
- Lucrul cu componente, stateuri si Context in `React`