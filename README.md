# Názov nášho riešenia

> Vianočný hackathon SPŠIT, 18. 12. 2026 · zadanie: https://spsitknm.github.io/vianocny-hackathon/

**Pomáhame ___, ktorí ___, tým, že ___.**

- Nasadená URL: https://MENO-UCTU.github.io/NAZOV-REPOZITARA/
- Výzva: ___ (číslo a názov, alebo vlastná téma)
- Tím: meno (rola), meno (rola), …

## Problém

Dve vety: koho sa problém týka a prečo ho trápi. Ak máte číslo, uveďte zdroj.

## Persona

| | |
|---|---|
| Meno a vek | |
| Situácia | |
| Čo ho trápi | |
| Čo dnes robí namiesto našej aplikácie | |
| Čo by mu pomohlo | |
| Odkiaľ to vieme (s kým sme hovorili) | |

## MVP: tri veci, ktoré musia fungovať

1.
2.
3.

**Čo sme škrtli a prečo:**

## Ako to spustiť

Otvorte nasadenú URL. Lokálne stačí otvoriť `index.html` v prehliadači.

## Launch canvas

| Otázka | Odpoveď |
|---|---|
| Pre koho presne? | |
| Aký problém? | |
| Prečo my? | |
| Kde to bude bežať? | |
| Ako sa o tom dozvie? | |
| Kto nám pomôže? | |
| Ako zmeriame úspech? | |
| Čo môže zlyhať? | |
| Čo urobíme zajtra? | |

## Test

- Kto aplikáciu skúšal (spolužiak z iného tímu):
- Čo nepochopil alebo čo nefungovalo:
- Čo sme kvôli tomu zmenili:

## Použitie AI

Čo vzniklo s pomocou AI (Claude Code a iné) a kto z tímu tomu kódu rozumie.

---

## Návod: zverejnenie na GitHub Pages

1. Na stránke tejto šablóny kliknite **Use this template → Create a new repository**. Repozitár musí byť **Public**.
2. V novom repozitári: **Settings → Pages**.
3. **Source: Deploy from a branch**, **Branch: main**, priečinok **/ (root)**, **Save**.
4. Po 1 až 2 minútach sa hore v **Settings → Pages** zobrazí adresa `https://MENO-UCTU.github.io/NAZOV-REPOZITARA/`.
5. Adresu vložte hore do README a do Issue tímu. Každý `git push` stránku po chvíli aktualizuje.

### Ak používate C# Blazor WebAssembly

```bash
dotnet publish -c Release -o publish
```

Na GitHub Pages potom nahrajte obsah priečinka `publish/wwwroot`, napríklad do vetvy `gh-pages`. Dve pasce:

- V `wwwroot/index.html` zmeňte `<base href="/" />` na `<base href="/NAZOV-REPOZITARA/" />`, inak sa nenačítajú súbory.
- Do koreňa nasadených súborov pridajte prázdny súbor `.nojekyll`, inak GitHub skryje priečinok `_framework`.

Ak sa to do 4. hodiny nepodarí, prejdite na HTML + JS. Funkčná jednoduchá stránka je lepšia ako nenasadený Blazor.
