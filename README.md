# Kúp od suseda

> Vianočný hackathon SPŠIT, 18. 12. 2026 · výzva 7: Lokálna ekonomika

**Pomáhame lokálnym výrobcom z Kysúc, ktorí nemajú e-shop, tým, že im dáme katalóg s rezerváciou na osobné vyzdvihnutie.**

- Stránka: https://stanomraz.github.io/kup-od-suseda/
- Repozitár: https://github.com/stanomraz/kup-od-suseda
- Tím: doplniť mená a roly

## Problém

Medovníkárka, drevorezbár či včelár vyrábajú skvelé darčeky, ale nemajú čas ani zručnosti na vlastný e-shop. Veľké platformy ich prevalcujú a peniaze z predaja odchádzajú z regiónu.

## Persona

Zatiaľ hypotéza, ktorú overíme rozhovorom (pozri Test).

| | |
|---|---|
| Kto | Domáca výrobkyňa medovníkov z Kysúc, predáva na trhoch a známym |
| Čo ju trápi | Nemá web ani čas ho spravovať, zákazníkov nájde len osobne |
| Čo dnes robí namiesto našej stránky | Objednávky cez telefón a správy, predaj na vianočných trhoch |
| Čo by jej pomohlo | Vitrína, ktorú zvládne z mobilu, a rezervácie na vyzdvihnutie bez platenia online |
| Odkiaľ to vieme | Zadanie výzvy. Rozhovor s aspoň jedným výrobcom doplníme |

## MVP: tri veci, ktoré fungujú

1. Katalóg výrobcov a produktov s filtrom podľa obce, druhu a ceny, vyhľadávaním a radením.
2. Profil výrobcu s príbehom a kontaktom.
3. Rezervácia na vyzdvihnutie namiesto online platby, so zoznamom a zrušením rezervácií.

Navyše je hotová prihláška pre ďalších výrobcov, ktorí chcú predávať.

**Čo sme škrtli a prečo:** online platbu, účty používateľov a pridávanie produktov výrobcom z mobilu. Na jeden deň sme chceli, aby fungovalo jadro.

## Ako to spustiť

Otvorte stránku na adrese vyššie. Lokálne stačí otvoriť `index.html` v prehliadači s internetom, lebo fotky sa načítavajú z Wikimedia Commons.

## Obmedzenia ukážky

- Výrobcovia, ich kontakty a ceny sú vymyslené. Skutočné mená použijeme len so súhlasom výrobcov.
- Rezervácie a prihlášky sa ukladajú iba v prehliadači (`localStorage`), nikam sa neposielajú. Aby chodili výrobcom, treba backend alebo službu na formuláre.
- Fotky sú ilustračné, z Wikimedia Commons (voľné licencie). Zdroje sú v pätičke stránky.

## Launch canvas

| Otázka | Odpoveď |
|---|---|
| Pre koho presne? | Prvých 5 výrobcov z Kysúc, ktorých oslovíme osobne, a ľudia hľadajúci darček s príbehom |
| Aký problém? | Výrobca nemá e-shop, zákazník ho nenájde |
| Prečo my? | Poznáme región a vieme postaviť jednoduchú stránku, ktorú zvládnu spravovať |
| Kde to bude bežať? | GitHub Pages, 0 € mesačne |
| Ako sa o tom dozvie? | Trhy, informačné centrum a odkaz s QR kódom |
| Kto nám pomôže? | Mesto a jeho trhy, informačné centrum |
| Ako zmeriame úspech? | Počet zapojených výrobcov a rezervácií |
| Čo môže zlyhať? | Výrobcovia stránku nebudú aktualizovať. Riešenie: pridávanie produktov z mobilu |
| Čo urobíme zajtra? | Opýtame sa troch výrobcov na trhoch, ako dnes predávajú |

## Test

- Kto aplikáciu skúšal: doplniť (spolužiak z iného tímu)
- Čo nepochopil alebo čo nefungovalo: doplniť
- Čo sme kvôli tomu zmenili: doplniť

## Použitie AI

Stránku napísal Claude Code na základe zadania. Tím musí byť schopný vysvetliť kód, hlavne filtrovanie a ukladanie rezervácií v `index.html`.
