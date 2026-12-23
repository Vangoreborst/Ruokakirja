RUOKAKIRJA 2.1 – PÄIVITYS ANDROID-PWA:LLE

TÄRKEÄÄ ENNEN PÄIVITYSTÄ
1. Ota molemmilla puhelimilla omat varmuuskopiot vanhasta sovelluksesta.
   Asetukset / Apuja > Kopioi varmuuskopio. Tallenna teksti esimerkiksi tiedostoon tai Driveen.
2. Sulje Ruokakirja ja sen mahdolliset Chrome-välilehdet molemmilla puhelimilla.
3. Pura päivityksen ZIP. Lataa seuraavat kuusi sovellustiedostoa saman GitHub-repositorion
   (Vangoreborst/Ruokakirja) main-haaran JUUREEN, ja korvaa saman nimiset tiedostot:
   index.html, manifest.webmanifest, service-worker.js, icon.svg, icon-192.png, icon-512.png.
   README.txt on vain ohje; sen voi halutessaan korvata samalla.
4. Commit changes. Odota Pages-julkaisun valmistumista.
5. Avaa https://vangoreborst.github.io/Ruokakirja/ verkossa. Sulje ja avaa sovellus uudelleen.
   Tarkista yläpalkista v 2.1.0. Jos vanha versio näkyy, odota hetki ja päivitä Chrome-sivu.
   ÄLÄ tyhjennä sivustotietoja – se poistaisi reseptit.
   Android saattaa näyttää entistä sovelluskuvaketta jonkin aikaa; kuvake päivittyy selaimen
   WebAPK-päivityksen mukaan. Älä poista sovellusta kuvakkeen vuoksi ennen varmuuskopiointia.

TIETOJEN SÄILYTYS
- Vanhan version ruokakirja_v1-tiedot luetaan automaattisesti ja tallennetaan paikalliseen
  IndexedDB-tietokantaan. Vanhasta paikallistallennuksesta ei poisteta alkuperäistä kopiota.
- Vanha sovellusversio ei tunne uusia IndexedDB-muutoksia. Jos palaat vanhaan versioon,
  ota ensin uuden version täydellinen varmuuskopio; uusien reseptien automaattista
  takaisinmigreerausta ei ole.
- Asetukset > Tallenna varmuuskopio (JSON) sisältää reseptikuvat, päiväkirjan,
  aktiiviset ajastimet, aikajanan kuvat ja ulkoasuasetukset. Voit palauttaa tiedoston
  Palauta varmuuskopiosta -painikkeella. Palautus korvaa nykyiset tiedot vasta vahvistuksen jälkeen.
- Vanha tekstivarmuuskopio on edelleen tuettuna. Älä laita henkilökohtaisia
  varmuuskopioita julkiseen GitHub-repositorioon.

KOKKAUS
- Lisää ruoka resepteistä tai aloita oma ruoka. Aseta arvioitu aika tai jätä
  kesto nollaksi, jolloin kello laskee kulunutta aikaa.
- Käynnissä olevan ruoan kortista voi ottaa kuvan, valita kuvan galleriasta tai
  lisätä tekstimerkinnän. Kellonaika on merkinnän aloittamisaika (ei vanhan
  galleriakuvan EXIF-kuvausaika). Kuvat pienennetään paikalliseen tallennukseen.
- Aikajana näyttää kuluneen ajan alusta ja edellisestä merkinnästä.
  Valmis tallentaa koko aikajanan päiväkirjaan.
- Peru kello pysäyttää sen ja säilyttää aikajanan. Poista hävittää sen vahvistuksen jälkeen.
- Ateriasuunnitelmassa voi valita reseptejä, lisätä omia vaiheita ja ajastaa yhteiseen syöntiaikaan.
- Ääni- ja värinähälytykset riippuvat Androidin taustarajoituksista.
  Käytä pitkiin grillauksiin tarvittaessa myös puhelimen omaa hälytystä.

JAKAMINEN
- Reseptien WhatsApp-tekstijako ja tuonti ennallaan. Kuvat eivät sisälly yksittäisen reseptin tekstijakoon.
- Tietoja ei synkronoida pilveen; kummankin puhelimella on oma kirja.

TESTAUS
Ohjelmalliset JavaScript-testit: vanhojen reseptien ja kuvien siirto, ajastimet,
aikajana, päiväkirja, varmuuskopio ja palautus, teemat, reseptijako,
offline-välimuistin logiikka. Testit suoritettiin simuloiduilla selainrajapinnoilla;
Androidin kameraa, PWA-kuvakkeen päivitystä ja todellista Chrome-asennusta
ei testattu fyysisessä puhelimessa. Testaa yllä kuvatut toiminnot omalla laitteella.
