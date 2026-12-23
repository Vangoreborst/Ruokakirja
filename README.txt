RUOKAKIRJA 2.3.0 – ANDROID-PWA:N BLUETOOTH-PÄIVITYS

PÄIVITYS
1. Ota molempien puhelimien Ruokakirjasta varmuuskopio:
   Asetukset > Tallenna varmuuskopio (JSON).
2. Sulje Ruokakirja ja mahdolliset Chrome-välilehdet molemmilla puhelimilla.
3. Pura ZIP. Jos 2.2 on nykyinen versio, riittää että korvaat nämä kolme
   tiedostoa Vangoreborst/Ruokakirja-repositorion main-haaran JUURESSA:
   index.html, manifest.webmanifest ja service-worker.js.
   Paketissa ovat mukana myös ennallaan säilyvät kuvakkeet ja tämä ohje.
   Älä lataa ZIP:iä sellaisenaan tai omia varmuuskopioita GitHubiin.
4. Commit changes. Odota GitHub Pages -julkaisun valmistumista.
5. Avaa Ruokakirja verkkoyhteydellä; sulje ja avaa uudelleen.
   Tarkista yläpalkista v 2.3.0. Jos vanha versio näkyy, odota hetki
   ja päivitä Chrome-sivu. Älä tyhjennä sovelluksen/sivuston tietoja.

BLUETOOTH-LÄMPÖMITTARI
- Tuettu malli: Clas Ohlson 44-1794 A550 / Grill Smart, kokeiltu
  GS_685D-laitteella erillisellä testisivulla. Muista mittareista ei
  ole varmistettua tukea.
- Aloita Kokkaus-osiossa ruoka / ajastin (pika-ajastin muutetaan
  ensin kokkaukseksi). Paina Bluetooth-lämpömittari ruoan kortista.
  Voit jättää ominaisuuden kokonaan käyttämättä.
- Valitse anturien roolit (oletus: anturi 1 sisälämpö, anturi 2 grilli/uuni).
  Valitse tallennusväli: 1, 5, 10, 15 minuuttia tai vain napista.
  Oletuksena 5 minuuttia. Lukemat päivitetään useammin, mutta
  automaattitallennus tehdään vain valitulla välillä.
- Sulje ensin Grill Smart, nRF Connect ja erillinen Bluetooth-testisivu.
  Käynnistä mittari, paina PAIR juuri ennen yhdistämistä ja valitse
  GS_-alkuinen mittari Chrome-valitsimesta. GitHub-sivun ensimmäinen
  pariliitos tehdään uudelleen, koska testisivu on eri verkkotunnuksessa.
- Automaattitilassa ensimmäinen kelvollinen mittaus tallennetaan heti.
  Mittaa nyt pyytää tuoreen mittauksen ja tallentaa sen. Uusi
  automaattiväli alkaa onnistuneesta tallennuksesta.
- Mittari voi olla kerrallaan kiinnitettynä yhteen kokkaukseen.
  Katkaise yhteys tai viimeistele kokkaus ennen toisen ruoan yhdistämistä.
  Suljettaessa tai päivittäessä sovellusta yhdistä seuraavalla kerralla
  uudelleen. Tallennetut mittaukset säilyvät.
- Grilli/uuni ja sisälämpö näkyvät omilla värillisillä käyrillään.
  Bluetooth-pisteet merkitään vinoneliöillä ja manuaaliset ympyröillä.
  Minimi, maksimi, viimeinen tallennettu lukema ja mittaustaulukko
  näkyvät käyrän yhteydessä. Viiva yhdistää tallennetut arvot;
  yli 15 minuutin välejä kuvaa katkoviiva, ei väliltä mitattua dataa.
- Kirjaa lämpö -painikkeesta voit lisätä manuaalisen mittauksen
  myös Bluetooth-mittausten rinnalle. Kaikki jää samaan aikajanaan.
- Päiväkirjaan tallennettaessa mittaushistoria ja kuvaaja siirtyvät
  mukana. Myös varmuuskopio sisältää mittaukset. Pariliitoksen tunniste
  tallennetaan vain kyseisen selaimen paikalliseen tallennukseen,
  ei varmuuskopioon. Mitään ei lähetetä pilveen.
- Irrotetun/viallisen anturin tai puuttuvan/vanhentuneen vastauksen tilalla
  näkyy viiva, eikä väärää lukemaa tallenneta.

TÄRKEÄÄ
Pidä sovellus näkyvissä ja näyttö päällä mittauksen aikana.
Android voi pysäyttää taustalla olevan sivun, Bluetoothin tai ajastimet;
tallennuksia voi jäädä väliin. Taustamittauksia ei luvata eikä
puuttuvia pisteitä luoda jälkikäteen. Ruokakirja ei korvaa mittarin
omaa näyttöä, erillisiä hälytyksiä tai kypsyyden varmistamista.
Bluetooth tarvitsee selaimen tuen ja HTTPS:n; ensimmäinen lataus ja
päivitys verkkoyhteydellä, myöhemmin paikallinen offline-käyttö.

TESTAUS
A550:n yhteys ja Celsius-muunnos on todettu toimivaksi käyttäjän
laitteella erillisellä testisivulla. Tässä päivityksessä on testattu
simuloidusti BLE-pariliitos, molemmat anturit, puuttuva anturi, manuaali-
ja automaattitallennus, roolien vaihto, keskeytys, uudelleenyhdistäminen,
kokkauksen siirto päiväkirjaan, varmuuskopion palautus, vanhan tiedon
säilyminen ja offline-välimuisti. Varsinainen Android-PWA on vielä
testattava fyysisellä mittarilla. Visuaalista selaintestiä ei saatu
ajettua tässä ympäristössä.

Aiemman 2.2-version ominaisuudet (reseptit, kuvat, aikajanat,
pika-ajastimet, teemat, reseptien lajittelu, jakaminen, päiväkirja,
varmuuskopiot ja palautus) sekä sama paikallinen tietokanta säilyvät.
