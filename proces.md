# Proces izdelave

## Izhodišče

Tema je Moped klub Čmrlji iz Laporja, sekcija Etnološkega društva Ložnica. Podatke o imenu, namenu, ciljni skupini, kraju delovanja in predsedniku sem povzel z [javnega Facebook profila kluba](https://www.facebook.com/profile.php?id=100057147652435). Profil navaja, da je namen kluba druženje in vožnja s Tomosi ter da so ljubitelji Tomosovih mopedov dobrodošli.

Profil ne objavlja stalnega urnika, točnega naslova srečanj, telefonske številke ali e-poštnega naslova, zato jih spletna stran ne ugiba. Za ažurne podatke in dogovor o vključitvi je dodana povezava do javnega profila.

## Viri in fotografije

- Facebook profil Moped kluba Čmrlji: [javni profil kluba](https://www.facebook.com/profile.php?id=100057147652435).
- Naslovna fotografija članov in mopeda: povzeta s Facebook profila kluba. Lokalna kopija: `slike/cmrlji-naslovna.jpg`.
- Skupinska fotografija udeležencev: objava na [javnem Facebook profilu kluba](https://www.facebook.com/photo.php?fbid=1589401929641380&set=pb.100057147652435.-2207520000&type=3). Lokalna kopija: `slike/cmrlji-srecanje.jpg`.

Pri objavi na Facebooku avtor fotografij ni posebej naveden; povezava do vira je dodana v napisih. Naročnik potrjuje, da je dovoljenje za uporabo fotografij na tej spletni strani pridobljeno.

## Uporaba umetne inteligence

Umetna inteligenca je pomagala pripraviti štiri HTML-strani, semantično strukturo, obrazec, tabelo, CSS in preveriti javne informacije. Avtor mora znati pojasniti uporabljene elemente HTML in CSS ter preveriti, ali so podatki in fotografije odobreni za končno objavo.

## CSS oblikovalski načrt

- **Barve:** rumena (`#f4c542`) je primarna, temno rjava (`#624900`) zagotavlja berljiv kontrast, nevtralne barve pa so papirnata (`#f8f6f0`), bela (`#fffefa`) in temno črnilo (`#20302b`).
- **Tipografija:** naslovi uporabljajo sistemsko serifno pisavo Georgia, preostalo besedilo sistemsko sans-serifno pisavo Segoe UI/Arial.
- **Razmiki:** skupne CSS-spremenljivke določajo stopnje razmikov od `--space-1` do `--space-6`; vsebina je omejena na največ 72 rem.
- **Hierarhija:** velike serifne naslovne vrstice, manjši poudarjeni uvodni napisi, kartice za ločene sklope in temno nevtralna noga.
- **Odzivnost:** slog je mobile-first; pri 48 rem preklopijo navigacija in vsebinski sklopi, pri 64 rem pa se razširi mreža kartic. Tabela ima svoj drsni vsebnik za ozke zaslone.
- **Datoteke:** `css/style.css` je skupni slog, `css/index.css`, `css/dejavnost.css`, `css/informacije.css` in `css/kontakt.css` pa dopolnijo vsako podstran.

## JavaScript nadgradnja

- `js/index.js` določi pozdrav glede na lokalno uro in posodablja prikaz časa vsako sekundo.
- `js/dejavnost.js` iz polja petih objektov ustvari kartice. Število prostih mest je demonstracijsko in ne predstavlja potrjenih prijav ali dogodkov kluba.
- `js/informacije.js` izračuna okvirni čas vožnje iz razdalje in povprečne hitrosti; rezultat ne vključuje postankov ali razmer na cesti.

## CSS pojmi za zagovor

- `box-sizing: border-box` vključi obrobo in notranji odmik v določeno širino elementa.
- Flexbox ureja skupno glavo, navigacijo, pozive in nogo v eni smeri; `flex-wrap` dovoli prelom navigacijskih povezav.
- CSS Grid razporeja uvodno območje, kartice, tabelo in kontaktne stolpce; na manjših zaslonih se postavitve zložijo v en stolpec.
- Media query pravili pri 48 rem in 64 rem spreminjata postavitev glede na širino zaslona.
- `:focus-visible` pokaže obrobo fokusa pri uporabi tipkovnice; povezava »Skoči na vsebino« olajša preskok navigacije.

## Pred oddajo

- [ ] Preveri prikaz pri širinah 375 px, 768 px in 1440 px ter po potrebi popravi vodoravno drsenje.
- [ ] Odpri vse štiri HTML-datoteke in preizkusi navigacijo, slike ter fokus s tipkovnico.
- [ ] Preizkusi validacijo kontaktnega obrazca. Obrazec brez strežniške obdelave sporočila ne pošlje.
- [ ] ZIP za oddajo naj vsebuje štiri HTML-datoteke, mapi `css` in `js`, mapo `slike` ter `proces.md`.