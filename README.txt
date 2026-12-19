RUOKAKIRJA – ANDROID / OFFLINE-VERSIO

Tämä versio tallentaa reseptit paikallisesti kummankin puhelimeen. Se ei sisällä pilvisynkronointia, kirjautumista eikä ulkoista tietokantaa.

ASENNUS
1. Julkaise tämän kansion sisältö HTTPS-osoitteeseen (esim. Netlify, Cloudflare Pages tai oma webhotelli). PWA-asennus ja offline-välimuisti vaativat ensimmäisellä käyttökerralla HTTPS-yhteyden.
2. Avaa sama osoite kummassakin Android-puhelimessa Chromella.
3. Valitse selaimen valikosta Asenna sovellus / Lisää aloitusnäyttöön.
4. Avaa sovellus kerran verkossa. Tämän jälkeen käyttöliittymä toimii myös offline-tilassa.

RESEPTIN JAKAMINEN
1. Avaa resepti ja paina Jaa resepti.
2. Valitse Androidin jakovalikosta WhatsApp ja vastaanottaja.
3. Vastaanottaja kopioi viestin, avaa oman Ruokakirjansa ja valitsee Reseptit > Tuo resepti tekstistä.
4. Liitä viesti ja paina Tuo resepti.

Jaossa kulkevat nimi, annosmäärä, valmistusaika, arvosana, lähde/linkki, reseptin osat, ainekset, ohjeet ja muistiinpanot. Reseptikuvat eivät sisälly tekstijakoon. Tuonti toimii ilman verkkoyhteyttä.

VARMUUSKOPIO JA VANHOJEN TIETOJEN SIIRTO
- Vie vanhasta Ruokakirjasta varmuuskopio ennen vaihtoa. HTML-tiedoston mukana eivät siirry selaimen paikalliset reseptit.
- Uudessa sovelluksessa Apuja > Varmuuskopio: liitä varmuuskopio ja paina Lataa tekstistä.
- Tallenna varmuuskopio halutessasi Google Driveen. Se on manuaalinen varmuuskopio, ei automaattinen synkronointi.
- Molempien puhelimien reseptikirjat ovat omia paikallisia kopioitaan. Uudet reseptit siirtyvät laitteesta toiseen Jaa/Tuo-toiminnolla.

HUOMIOITA
- Sovelluskuori ja käyttöliittymä välimuistitetaan offline-käyttöä varten. Google Fonts voi vaatia verkkoyhteyden, mutta järjestelmäfontit toimivat ilman sitä.
- Ajastimien hälytysääni ja värinä riippuvat Androidin taustatoimintarajoituksista. Pitkiin grillauksiin kannattaa asettaa lisäksi puhelimen oma hälytys.
- Vältä selaimen sivustotietojen tyhjentämistä, koska reseptit tallennetaan puhelimen paikalliseen tallennustilaan.
