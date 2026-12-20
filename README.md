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
- `assets/fonts/` — czcionki trzymane lokalnie (Cormorant Garamond, Manrope; licencja SIL OFL)
- `INFO.md` — wszystkie dane studia i lista brakujących materiałów

## Jak podmienić zdjęcia

Każde miejsce na zdjęcie to element `<div class="ph ...">`. Zamień go na `<img>`, np.:

```html
<img src="assets/img/galeria/01.jpg" alt="Przekłucie helix" loading="lazy">
```
