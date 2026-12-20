# Piercing & Beauty – Maria Twarowska

Strona studia body piercingu w Łodzi (Tobaco Park, ul. Kopernika 62/3).

Zwykły HTML + CSS + JS, bez narzędzi do budowania. Działa na każdym hostingu (Netlify, Cloudflare Pages, GitHub Pages, zwykły serwer).

## Podgląd lokalnie

```bash
python3 -m http.server 8000
```

Potem otwórz http://localhost:8000.

## Struktura

- `index.html` — cała strona
- `css/style.css` — wygląd
- `js/main.js` — menu, zakładki cennika, godziny „otwarte teraz”, mapa po kliknięciu
- `assets/fonts/` — czcionki trzymane lokalnie (Bodoni Moda, Inter Tight, JetBrains Mono; licencja SIL OFL)
- `assets/img/` — zdjęcia (z profilu studia na Booksy), przycięte i w formacie WebP
- `INFO.md` — wszystkie dane studia i lista brakujących materiałów

## Jak podmienić zdjęcia

Podmień plik w `assets/img/` na nowy o tej samej nazwie i proporcjach:

- `hero.webp` — 4:5, czarno-białe
- `team/*.webp` — 4:5 (na stronie wyświetlane w czerni i bieli, kolor po najechaniu)
- `lookbook/*.webp` — 4:5
- `uslugi/*.webp` — 4:5, podgląd w cenniku (atrybut `data-img` przy pozycji)
