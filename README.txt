RUOKAKIRJA 2.2.0 – ANDROID-PWA:N PÄIVITYS

PÄIVITYS
1. Ota molempien puhelimien Ruokakirjasta varmuuskopio:
   Asetukset > Tallenna varmuuskopio (JSON).
2. Sulje Ruokakirja ja mahdolliset Chrome-välilehdet molemmilla puhelimilla.
3. Pura ZIP. Jos 2.1 on nykyinen versio, riittää että korvaat nämä kolme
   tiedostoa Vangoreborst/Ruokakirja-repositorion main-haaran JUURESSA:
   index.html, manifest.webmanifest ja service-worker.js.
   Paketissa ovat mukana myös ennallaan säilyvät kuvakkeet ja tämä ohje.
   Älä lataa ZIP:iä sellaisenaan tai henkilökohtaisia varmuuskopioita GitHubiin.
4. Commit changes. Odota GitHub Pages -julkaisun valmistumista.
5. Avaa Ruokakirja verkkoyhteydellä; sulje ja avaa uudelleen.
   Tarkista yläpalkista v 2.2.0. Jos vanha versio näkyy, odota hetki
   ja päivitä Chrome-sivu. Älä tyhjennä sovelluksen/sivuston tietoja.

UUDET OMINAISUUDET
- Päiväkirjassa Tallenna reseptiksi luo uuden reseptin myös aiemmasta
  lennosta tehdystä ruoasta. Reseptiin otetaan kokkaustiedot, kuvat,
  mausteet, muistiinpanot ja mahdolliset käytetyn reseptin ainekset.
  Täydennä puuttuvat ainekset ja valmiit ohjeet itse.
- Päivitä olemassa olevaa reseptiä päiväkirjasta: kokkauksen kuvat
  ja muistiinpanot lisätään reseptiin muuttamatta sen alkuperäisiä
  ainesosia ja ohjetta. Edellinen versio jää historiaan. Reseptin
  versiohistorian kautta voi tallentaa kopion ja palauttaa version.
- Reseptit oletuksena A–Ö. Järjestysvaihtoehtoina Ö–A, arvosana,
  viimeksi kokatut, uusin tai kokkauskertojen määrä. Suosikit kärkeen
  on valinnainen.
- Kokkaus > Pika-ajastin: käynnistä kuluneen ajan laskenta yhdellä
  napautuksella; 5/10/15/30 min tai oma kesto. Nimeäminen valinnainen.
  Useita samanaikaisia ajastimia. Muuta kokkaukseksi säilyttää alkuajan.
- Kokkaus > Lämpötila: kirjaa grillin/uunin ja/tai sisälämpö.
  Mittaus tallentuu osaksi aikajanaa. Kuvaajassa on todellinen aika-
  asteikko ja lämpötilat sekä mittaustaulukko. Ei Bluetooth-yhteyttä.
- Reseptien valmistusohjeet voi avata luku- ja kokkaustilassa.
  Raaka-aineet voi rastittaa reseptissä ja käynnissä olevassa kokkauksessa.
  Aktiivisen kokkauksen aineslista säilyy omana kopiona.
- Asetukset > Ulkoasu: kahdeksan paikallisesti mukana olevaa
  taustakuvaa väripaletin mukaan. Voimakkuus 0–60 %, oma kuva
  tai ei kuvaa. Kuvat sisältyvät HTML-tiedostoon, ei lisätiedostoja.
- Asetuksissa valinnainen automaattinen näytön hereilläpito ajastimen
  aikana. Saatavuus riippuu selaimesta ja käyttöjärjestelmästä.
- Päiväkirja näyttää kokkauskertojen määrän ja kirjatun kokonaisajan;
  kokkauksen voi jakaa tekstinä. Yksittäisen reseptin tekstijako ennallaan.

TIETOSUOJA JA OFFLINE
Sama IndexedDB-tietokanta ja vanhat reseptit, ajastimet, kuvat ja päiväkirja
säilyvät. Varmuuskopio sisältää myös uudet mittaukset, versiohistorian,
rastit ja mahdollisen oman taustakuvan. Tiedot ovat edelleen paikallisia.
Kaikki taustakuvat ovat mukana paketissa eikä niitä haeta internetistä.

HUOMIO
Android voi rajoittaa taustalla olevan PWA:n kellohälytyksiä ja
hereilläpitoa. Tarvittaessa käytä myös puhelimen omaa hälytystä.
JavaScriptin syntaksi, tallennus- ja toimintalogiikka sekä offline-
välimuisti on tarkistettu simuloiduilla selainrajapinnoilla. Fyysisen
Androidin kameraa, selainkäyttöliittymää tai ilmoituksia ei ole testattu.
