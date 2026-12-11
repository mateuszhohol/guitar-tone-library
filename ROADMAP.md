# Kolejność prac

- [ ] Zbuduj index.html i loader pięciu plików. Pokaż błąd konkretnego pliku i umożliw ponowienie. Wyszukuj po nazwie, artyście, utworze, stylu, trybie i numerze programu bez rozróżniania wielkości liter i polskich znaków. Dodaj filtry statusu i urządzenia oraz link #/device/id.
- [ ] Dodaj karty według DESIGN.md, PL/EN z zapamiętaniem języka, tłumaczenia treści i etykiet dostępności. Sprawdź 320, 390, 768 i 1440 px oraz klawiaturę. Przetestuj 2:45 = 82,5°, 1:30 = 45°, 8:30 = −105°, 0 i null.
- [ ] Zapisuj ulubione, ocenę 1–5 i notatki według ID w localStorage pod kluczem guitar-tone-library:v1. Obsłuż brak miejsca. Eksportuj tylko stan użytkownika jako JSON z wersją. Import sprawdza typy, wersję, ID i rozmiar, pokazuje konflikty przed zapisem i pozwala anulować. Wyświetlaj tekst przez textContent. Sprawdź eksport, wyczyszczenie w profilu testowym, import i identyczność stanu. Uszkodzony plik nie zmienia danych.
- [ ] Dodaj manifest z id, start_url i scope ./, standalone, ikony 192 i 512 oraz maskable. Rejestruj ./sw.js. Zapamiętaj lokalnie powłokę, dane i tłumaczenia. Wersjonuj cache, usuwaj wyłącznie własne stare wersje. Testuj ponowne otwarcie offline po pierwszym załadowaniu oraz aktualizację bez utraty notatek.
- [ ] Przetestuj pod /guitar-tone-library/ i na telefonie. Przed publikacją sprawdź prywatność i prawa do materiałów. Po wdrożeniu sprawdź status Pages, HTTP, zasoby i offline. Dopiero wtedy podaj działający URL.

## Pierwsze wydanie

Wdrożono funkcje z listy. Test lokalny Chrome w podkatalogu obejmował 130 rekordów, szerokości 320, 390, 768 i 1440 px, wybór karty, odczyt 2:45, wyszukiwanie bez znaków diakrytycznych, ocenę, serce, notatkę, język, eksport i ponowny import, odrzucenie błędnej struktury oraz przeładowanie offline. Do osobnego sprawdzenia pozostaje instalacja na fizycznym telefonie.

## Aktualizacja paneli i wyszukiwarki

Testy Chrome na 320, 390, 768 i 1440 px obejmują oba panele, wyszukiwanie Sorana po wykonawcy, tytule i gatunku oraz przeładowanie offline. validate.py sprawdza kompletność pięciu nastaw i powiązania wszystkich 99 programów.

## Dwa zestawy z Tube5

Wycofano wcześniejsze wymagania dotyczące importu, eksportu i notatnika. Testy obejmują zmianę zestawu dla czterech wyszukiwań, 99 programów, 80 wariantów gitarowych, cztery szerokości ekranu, widok wszystkich efektów i osobny, historyczne linki oraz przeładowanie offline.

## English studio interface

English only, three-pedal overview, individual pedals and Soran last. Added six filters and 25 practice guides, including nine metal styles. Checked Chrome at 320, 390, 768, 990 and 1440 px, detail switching, English navigation, genre searches and offline reload.

## AMP i wersje językowe

Sprawdzono 11 utworów w obu zestawach, AMP Tone, domyślny język polski, przełączenie na angielski i trwałość wyboru, pięć szerokości ekranu oraz przeładowanie offline. Testy nie obejmują odsłuchu na wzmacniaczu.

## Biblioteka kostek

Menu, wyszukiwarka, ściąga i zasoby offline ograniczone do kostek i wzmacniacza. Zachowano identyfikatory starszych kart analogowych.
