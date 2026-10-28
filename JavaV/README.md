# Java V — Formulari i misionit sekret

Detyra për Programimin në WWW, kapitulli 5 (formularë, validim HTML, tabela të dhënash).

## Para kodimit

**Hyrjet:** pseudonimi, emaili, numri i personave, kategoria (Art ose Shkencë) dhe kutia e rregullave.

**Daljet:** nëse diçka mungon ose është e gabuar, shfletuesi tregon një mesazh dhe formulari nuk dërgohet. Nëse gjithçka është në rregull, hapet `pranuar.html` dhe vlerat shfaqen në adresën (URL) e faqes.

**Rast normal:** pseudonimi `Hena22`, emaili `student@example.org`, 3 persona, kategoria Art, rregullat të pranuara. Kalon te `pranuar.html`.

**Rast kufitar 1:** grupi me 0 ose 6 persona. Nuk kalon, sepse `min="1"` dhe `max="5"`.

**Rast kufitar 2:** pseudonimi me 2 karaktere. Nuk kalon, sepse `minlength="3"`. Me 21 karaktere nuk mund të shkruhet fare, sepse `maxlength="20"` e ndalon shkrimin.

## Skedarët

- `index.html` — formulari dhe tabela e orareve
- `pranuar.html` — faqja ku shkon formulari kur të dhënat janë valide
- `style.css` — stili

## Çfarë përdora

- Çdo fushë ka `label` me `for` që përputhet me `id`.
- Radio-t janë brenda `fieldset` me `legend` "Kategoria".
- Validimi: `required`, `type="email"`, `type="number"` me `min`/`max`, dhe `minlength`/`maxlength` për pseudonimin.
- Tabela ka `caption`, `th scope="col"` për kokat e kolonave dhe `th scope="row"` për orën.
- Formulari ka `method="get"` dhe `action="pranuar.html"`.

## GET dhe pse nuk ruhet regjistrim

Kur formulari është valid, shfletuesi hap `pranuar.html?pseudonimi=...&email=...&persona=...&kategoria=...&rregullat=po`. Pra vlerat shfaqen në URL, dhe kjo është arsyeja pse përdor vetëm të dhëna të sajuara.

Asnjë regjistrim nuk ruhet në server, sepse nuk ka server. `pranuar.html` është një skedar statik dhe nuk e lexon as nuk e ruan asgjë. Faqja vetëm demonstron si udhëton një formular.

## Rastet e pranimit

- [ ] Formulari bosh nuk kalon.
- [ ] Email pa format email-i dhe grup 0 ose 6 nuk kalojnë.
- [ ] Të dhënat valide çojnë te `pranuar.html`; tabela ka tituj kolonash.

## Reflektim individual

**Pse `required` në frontend nuk provon që të dhënat në një sistem real janë të sigurta?**

Sepse kontrolli bëhet në shfletuesin e përdoruesit dhe ai e ka në dorë atë shfletues. Dikush mund ta heqë `required` nga DevTools, ta çaktivizojë validimin ose ta dërgojë kërkesën drejtpërdrejt me Postman apo curl, pa e hapur fare formularin. Prandaj serveri nuk duhet t'i besojë asgjëje që vjen nga klienti: duhet t'i kontrollojë përsëri të dhënat, t'i pastrojë (kundër SQL injection dhe XSS) dhe të përdorë HTTPS. Validimi në frontend ndihmon vetëm përdoruesin që të gabojë më pak, por sigurinë e jep kontrolli në server.
