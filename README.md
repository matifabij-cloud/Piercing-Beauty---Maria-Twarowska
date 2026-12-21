# Piercing & Beauty – Maria Twarowska

Strona studia body piercingu w Łodzi (Tobaco Park, ul. Kopernika 62/3).

Zwykły HTML + CSS + JS, bez narzędzi do budowania. Działa na każdym hostingu (Netlify, Cloudflare Pages, GitHub Pages, zwykły serwer).

## Podgląd lokalnie

```bash
python3 -m http.server 8000
```

Potem otwórz http://localhost:8000.

Po każdej zmianie w `css/style.css` albo `js/main.js` podbij numer `?v=` przy linkach w `index.html`.
Inaczej przeglądarki odwiedzających mogą dalej używać starego pliku z pamięci podręcznej.

## Struktura

- `index.html` — cała strona
- `css/style.css` — wygląd
- `js/main.js` — menu na telefonie, nagłówek po przewinięciu, dzisiejszy dzień w godzinach otwarcia
- `assets/fonts/` — czcionki trzymane lokalnie (Bodoni Moda, Inter Tight; licencja SIL OFL)
- `assets/img/` — zdjęcia (z profilu studia na Booksy), przycięte i w formacie WebP
- `INFO.md` — wszystkie dane studia i lista brakujących materiałów

## Jak podmienić zdjęcia

Podmień plik w `assets/img/` na nowy o tej samej nazwie i proporcjach:

- `foto/maria-bw.webp` — zdjęcie na cały ekran startowy, czarno-białe, 3:2, najlepiej min. 1600 px szerokości
- `foto/igla.webp`, `foto/studio.webp` — zdjęcia studia, 3:2 (obecnie nieużywane)
- `team/*.webp` — 4:5
- `lookbook/*.webp` — 4:5 (sekcja „Nasze prace”)
- `uslugi/*.webp` — 4:5, zdjęcia usług (obecnie nieużywane, cennik jest bez zdjęć)
