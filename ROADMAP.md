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

## 16 grudnia 2026, style i zespoły

- Dane. python3 validate.py potwierdził zgodność dokumentów źródłowych i nowych paneli ze schema.json, unikatowość ID oraz kompletność nastaw dla 22 stylów i 29 zespołów.
- Widok. Chrome pod /guitar-tone-library/ przeszedł sprawdzenie 102 wariantów w PL i ANG przy 320, 390, 580, 581, 768, 851, 1024 i 1440 px. Sprawdzono szerokość, nazwę, obecność Amp i liczbę tarcz względem wartości. Obejrzano widok Metalliki na komputerze i telefonie w emulacji.
- PWA. Sprawdzono wybór zespołu, zmianę wariantu, wyszukiwanie bez apostrofu, aktualizację języka i ponowne otwarcie offline. Bez publikacji, instalacji na fizycznym telefonie i odsłuchu na sprzęcie.

## 16 grudnia 2026, podgląd efektów i korekta katalogu

- Walidacja danych po zmianach obejmuje 20 stylów i 26 zespołów lub wykonawców. Wszystkie 92 warianty sprawdzono w PL i ANG przy ośmiu szerokościach od 320 do 1440 px.
- W Chrome wykonano 736 otwarć paneli offline (46 wpisów × 2 warianty × 2 języki × 4 kostki). Sprawdzono wartości odczytów, brak nastaw dla OFF, działanie klawisza Escape, otwieranie z karty i dotyk w emulacji. Obejrzano cztery panele dla Pink Floyd i poprawiono odstęp oznaczeń selektora.

## 16 grudnia 2026, przester i przełączanie brzmień

- Przejrzano 92 warianty. Zmieniono 46 przesterowanych i 40 czystych. validate.py sprawdza zgodność Amp Tone oraz wspólnych efektów w każdej parze. Nie wykonywano pomiarów poziomu ani odsłuchu na sprzęcie.
- Chrome lokalnie, 390 i 1280 px. Sprawdzono lewy domyślny Przester, prawy Czyste, odświeżanie, linki bez wariantu i z /clean oraz zmianę języka. Osiem szerokości 320–1440 px, PL i ANG oraz 736 podglądów offline bez błędów.

## 16 grudnia 2026, powrót do mocniejszych przesterów

- Porównano wszystkie 46 konfiguracji z 6171735. Dobór przesterów i podbicie TS Mini w parach są zgodne z tą wersją. W ośmiu wpisach zachowano wyższy Gain lub Overdrive z lokalnej korekty. W żadnym wpisie nie obniżono tych regulatorów względem 6171735.
- Walidacja danych, kolejność i domyślny wybór przy 390 i 1280 px, Metallica Gain 14:00, link /clean i 736 podglądów offline przeszły testy lokalne.

## 16 grudnia 2026, ciche granie na humbuckerze mostkowym

- Porównano nastawy 26 wykonawców z 5b04d92 i analizą gainu. 14 podwyżek Gain lub Overdrive, 6 dalszych korekt barwy, 6 wpisów bez zmian. Zachowano wszystkie ID, warianty i wspólne nastawy przy przełączaniu.
- python3 validate.py, Chrome lokalnie przy 390 i 1280 px, 92 warianty w PL i ANG przy ośmiu szerokościach 320–1440 px, 736 otwarć paneli offline bez błędów. Obejrzano widok Metalliki na 390 px i potwierdzono Gain 15:00. Bez odsłuchu na sprzęcie.
