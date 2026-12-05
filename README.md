# Guitar Tone Library

[Otwórz aplikację / Open app](https://mateuszhohol.github.io/guitar-tone-library/)

Wyszukaj brzmienie lub program Sorana i wybierz kartę. Serce dodaje wpis do ulubionych. Ponowne kliknięcie tej samej oceny usuwa ją. Dane → Eksportuj JSON zapisuje lokalną kopię ocen, języka, ulubionych i notatek. Import scala wpisy według ID po potwierdzeniu. Dane przeglądarki mogą zniknąć po jej wyczyszczeniu. Plik kopii zawiera notatki w postaci jawnej.

Open online once and wait for the offline cache to finish. Use the browser’s install or Add to Home Screen command. Personal data stays in browser storage on this origin. Use Data → Export JSON to transfer it between browsers.

## Rozwój

Uruchom `python3 -m http.server 8000 --bind 127.0.0.1` i otwórz http://127.0.0.1:8000/. Test danych wymaga pakietu jsonschema i polecenia `python3 validate.py`. Przy zmianach zasobów zwiększ wersję cache w sw.js. Pages publikuje katalog główny gałęzi main. Do repozytorium nie dodawaj kopii użytkowników.

[Źródła i luki](PROJECT.md) · [Geometria](DESIGN.md) · [Testy](ROADMAP.md) · [Schemat](schema.json)
