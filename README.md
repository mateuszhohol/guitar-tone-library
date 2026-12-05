# Hohol Guitar Tone Library

[Otwórz aplikację / Open app](https://mateuszhohol.github.io/guitar-tone-library/)

Wyszukaj styl, wykonawcę lub utwór. Wybierz Soran + Tube5 lub Kostki + Tube5. W drugim widoku wybierz Wszystkie albo nazwę efektu. Pojedyncze kostki otwierają katalog wcześniejszych ustawień. Aplikacja działa offline po pierwszym pełnym wczytaniu.

Oceny i ulubione zapisują się lokalnie i są wspólne dla dwóch wariantów danego brzmienia. Strona nie przyjmuje plików ani komentarzy. Publikacja odbywa się przez repozytorium.

## Rozwój

Uruchom `python3 -m http.server 8000 --bind 127.0.0.1` i otwórz http://127.0.0.1:8000/. Test danych wymaga pakietu jsonschema i polecenia `python3 validate.py`. Przy zmianach zasobów zwiększ wersję cache w sw.js. Pages publikuje katalog główny gałęzi main. Do repozytorium nie dodawaj kopii użytkowników.

[Źródła i luki](PROJECT.md) · [Geometria](DESIGN.md) · [Testy](ROADMAP.md) · [Schemat](schema.json)
