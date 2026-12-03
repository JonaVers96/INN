# Overdrachtsbacklog — Live Your Life (`INN-04`)

Dit document bevat de openstaande wensen van de opdrachtgevers (Sven D'Hondt & Ineke De Vleeschouwer) en toekomstige functionele suggesties die tijdens de workshops en try-outs (o.a. in Malta) naar voren zijn gekomen, maar buiten de scope van de huidige oplevering vielen.

---

## 1. Concrete Klantwensen (Hoge Prioriteit)

### 1.1 Centrale fase-stops en voortgangsregie door de begeleider

- **User Story:** Als begeleider wil ik het spel op 6 vaste sleutelmomenten automatisch kunnen pauzeren en centraal vrijgeven, zodat leerlingen het spel niet te snel doorlopen en ik tussentijds klassikale duiding kan geven.
- **De 6 sleutelmomenten:**
  1. Na de _Studentenfase_
  2. Na _Career Phase 1_
  3. Na _Calculation Phase 1_ (pas na het invullen van het totaalveld)
  4. Na _Career Phase 2_
  5. Na _Subtotal 3_
  6. Na _Calculation Phase 2_
- **Toelichting voor het volgende team:** Vereist uitgebreide realtime synchronisatie via SignalR tussen het begeleidersdashboard en alle actieve spelerssessies, inclusief nieuwe wachtschermen voor spelers, statusbeheer per fase en een extra validatiecheck op een ingevuld totaalveld vóór vrijgave.

---

### 1.2 Vergelijkende weergave per personage op het begeleidersdashboard

- **User Story:** Als begeleider wil ik tijdens de nabespreking de keuzes en eindbedragen van studenten met hetzelfde personage (bijv. alle _Uyana's_) naast elkaar kunnen bekijken, zodat ik didactisch kan aantonen hoe verschillende financiële beslissingen bij eenzelfde startprofiel leiden tot andere uitkomsten op 30-jarige leeftijd.
- **Toelichting voor het volgende team:** Sluit aan bij het mediaan- en groepsoverzicht op het begeleidersdashboard, maar vraagt om extra groeperingslogica en een specifieke vergelijkings-UI per startprofiel.

---

### 1.3 Uitgebreid begeleiderseindscherm met klassikale statistieken

- **User Story:** Als docent wil ik na afloop van het spel een overzichtelijk eindscherm met relevante statistieken van de klas zien, zodat ik de financiële resultaten van de groep vlot klassikaal kan nabespreken.
- **Toelichting voor het volgende team:** De basis voor de medianen per fase is gelegd; dit item biedt ruimte om het eindscherm verder uit te breiden met aanvullende groepsinzichten in samenspraak met de klant.

---

### 1.4 Professionele weergave voor het aantal kinderen op het rad / spelscherm

- **User Story:** Als speler (en opdrachtgever) wil ik het aantal kinderen weergegeven zien met neutralere iconen of duidelijke cijfers in plaats van emoji's, zodat de interface een professionelere uitstraling heeft die aansluit bij de rest van de applicatie.
- **Toelichting voor het volgende team:** Vervang de huidige kinder-emoji's door een strak SVG-icoon in de huisstijl of een numerieke teller, en controleer de schaling op verschillende schermformaten.

---

## 2. Suggesties & Toekomstige Uitbreidingen (Nog af te stemmen met klant)

### 2.1 Beleggingsprofiel bepalen via een korte vragenlijst (Beleggingsmatrix)

- **User Story:** Als speler wil ik aan de hand van een korte vragenlijst mijn risicoprofiel (_conservatief_, _neutraal_ of _dynamisch_) bepalen, zodat mijn keuzes in de beleggingsmatrix aansluiten bij mijn persoonlijke risicobereidheid.
- **Toelichting voor het volgende team:** Suggestie ter verrijking van de financiële educatie. Stem eerst met de opdrachtgevers af hoe zwaar de vragenlijst doorweegt of sturend werkt binnen de huidige fondsenkeuze.

---

### 2.2 Drie willekeurige 'Life'-kaarten toewijzen in plaats van zelf kiezen

- **User Story:** Als student wil ik drie willekeurige "Life"-kaarten krijgen zonder zelf te kiezen, zodat het spel onverwachte gebeurtenissen uit het echte leven realistischer nabootst.
- **Toelichting voor het volgende team:** Functionele suggestie (oorspronkelijk issue `#24`) om de willekeur in levensgebeurtenissen te verhogen. Vraagt om aanpassing van de kaartselectielogica en UI in de betreffende spelfase, mits akkoord van de opdrachtgevers.

---

### 2.3 Ondersteuning voor meerdere munteenheden (Internationalisering)

- **User Story:** Als begeleider wil ik de gebruikte munteenheid (en bijhorende bedragen/notatie) kunnen aanpassen, zodat het spel ook buiten de eurozone (bijv. tijdens internationale workshops) herkenbaar ingezet kan worden.
- **Toelichting voor het volgende team:** Verkenning/enabler. Onderzoek eerst wat haalbaar is qua valutasymbolen, getalnotatie (`Intl.NumberFormat`) en eventuele omrekeningsfactoren in de speldata, en stem met de klant af of enkel het symbool wijzigt of ook de bedragen zelf.
