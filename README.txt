RUOKAKIRJA 2.4.0 – KOKKAUS, VARMUUSKOPIOT JA BLUETOOTH

PÄIVITYS
1. Ota molempien puhelimien Ruokakirjasta varmuuskopio:
   Asetukset > Tallenna varmuuskopio (JSON).
2. Sulje Ruokakirja ja mahdolliset Chrome-välilehdet molemmilla puhelimilla.
3. Päivitys viedään GitHubin kautta. Vanhaa ZIP-pakettia ei pidä
   ladata uusien tiedostojen päälle. Älä lataa omia varmuuskopioita
   GitHubiin.
4. Odota GitHub Pages -julkaisun valmistumista.
5. Avaa Ruokakirja verkkoyhteydellä; sulje ja avaa uudelleen.
   Tarkista yläpalkista v 2.4.0. Jos vanha versio näkyy, odota hetki
   ja päivitä Chrome-sivu. Älä tyhjennä sovelluksen/sivuston tietoja.

KOKKAUS JA RESEPTIT
- Kokkaus-välilehdellä aloitetaan ruoka, pika-ajastin ja aterian suunnittelu.
  Käynnissä-välilehdellä valitaan ja seurataan käynnissä olevia kokkauksia.
  Alareunan ajastinta painamalla avautuu kyseisen ruoan näkymä.
- Kiinteillä alareunan vaihe-, kuva- ja lämpöpainikkeilla voi kirjata
  etenemisen ilman vierittämistä. Raaka-aineet voi lisätä oman ruoan
  lomakkeessa ja muokata käynnissä olevan kokkauksen yhteydessä.
- Reseptilistassa näkyvät tunnetut lisäys- ja kokkauspäivämäärät.
  Samannimisiä reseptejä voi tallentaa erillisinä. Pitkät kestot
  esitetään tunteina ja minuutteina; ajastimessa säilyvät sekunnit.

VARMUUSKOPIO JA MUISTUTUS
- Suora Google Drive -yhteys ja OAuth-käyttöönotto on poistettu.
  Paikallinen JSON-varmuuskopio sisältää edelleen kaiken kirjan datan,
  myös reseptit, kuvat, aikajanat ja lämpömittaukset.
- Asetuksissa voi ladata tiedoston ja kopioida sen itse Driveen tai
  toiseen turvalliseen paikkaan. Tarkista kopio ja paina "Varmuuskopio
  tallennettu pilveen / muualle". Pelkkä tiedoston lataaminen puhelimeen
  ei nollaa muistutusta.
- Muistutusväli on oletuksena 7 päivää, mutta sen voi vaihtaa tai
  poistaa käytöstä. Aiempi vahvistettu varmuuskopioinnin ajankohta ja
  muistutusväli säilyvät samassa selaimessa.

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
- Automaattitilassa ensimmäinen kelvollinen mittaus tallennetaan heti,
  jos aiempaa tallennettua mittausta ei vielä ole. Viimeisen mittauksen
  aika määrää seuraavan tallennuksen myös yhteyden palautuessa.
  Mittaa nyt pyytää tuoreen mittauksen ja tallentaa sen. Uusi
  automaattiväli alkaa onnistuneesta tallennuksesta.
- Mittari voi olla kerrallaan kiinnitettynä yhteen kokkaukseen.
  Katkaise yhteys tai viimeistele kokkaus ennen toisen ruoan yhdistämistä.
  Yhteyden katketessa sovellus yrittää automaattista uudelleenyhdistämistä
  sovelluksen ollessa näkyvissä, rajatulla määrällä yrityksiä. Jos Chrome
  sallii aiemmin valitun laitteen haun, yhteyttä yritetään palauttaa myös
  sovelluksen uudelleenavauksessa. Muuten yhdistä mittari käsin.
  Jos viimeisestä kelvollisesta tallennetusta mittauksesta on kulunut
  valittu väli, seuraava tuore lukema tallentuu heti yhteyden palauduttua.
  Tallennetut mittaukset säilyvät, eikä väliin jääneitä pisteitä keksitä.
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
2.4.0:n JavaScriptin syntaksi tarkistettu. Sovelluksen käynnistys ja
lomakkeiden/toimintojen logiikka testattu simuloidulla DOMilla, paikallisella
tallennuksella, keinotekoisilla kokkauksilla, raaka-aineilla, kuvalla ja
A550-paketeilla. Katkos ja myöhästynyt mittaus onnistuvat simulaatiossa;
virheanturin arvoa ei tallenneta. Varmuuskopion vienti, palautus ja
muistutuksen käsinvahvistus sekä samannimiset reseptit testattu.
Varsinaista selaimen visuaalista testiä tai fyysistä Android/A550-testiä
ei saatu ajettua. BLE-yhteyden palaaminen riippuu selaimen ja laitteen
käytöstä eikä taustatallennusta voida taata.

Aiemman version ominaisuudet (reseptit, kuvat, aikajanat,
pika-ajastimet, teemat, reseptien lajittelu, jakaminen, päiväkirja,
varmuuskopiot ja palautus) sekä sama paikallinen tietokanta säilyvät.
