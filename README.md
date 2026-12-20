# Šolska spletna stran — Moped klub Čmrlji

Projekt vsebuje:

- `angular-app/` — Angular aplikacija z JS Node API-jem.
- `basic-website/` — osnovna HTML/CSS/JavaScript različica.

## Angular aplikacija in Node API

Najhitrejši način:

```text
Dvoklikni datoteko angular-app/start.bat
```

Datoteka samodejno zažene Node API in Angular aplikacijo ter odpre brskalnik.

Ročni način:

```powershell
cd angular-app
npm install
npm run api
```

V drugem terminalu:

```powershell
cd angular-app
npm start
```

Angular aplikacija teče na `http://localhost:4200`, Node REST API pa na `http://localhost:3001`.
