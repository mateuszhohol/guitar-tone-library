# Biblioteka podczas gry

Muzyk ma znaleźć brzmienie jedną ręką, ustawić sprzęt i zapisać własną korektę. Biblioteka publiczna pozostaje wspólna, preferencje są prywatne na danym urządzeniu.

## Pochodzenie

Pole source wskazuje publikację lub tytuł rozmowy i fragment. Prywatne rozmowy projektu Guitar odczytano 5 grudnia 2026. Ich tytuły służą do odszukania materiału przez właściciela. Nie publikuj identyfikatorów rozmów.

* documented oznacza zapis ze źródła w opisanym zakresie. [The King of Gear](https://thekingofgear.com/jonny/effects), dział Shredmaster, podaje ustawienie standardowe 2006 i koncertowe AC30 2010. Nie przypisuj ich sesji Creep.
* reconstruction oznacza odtworzenie brzmienia. [Guitar World](https://www.guitarworld.com/gear/the-secrets-behind-jonny-greenwoods-guitar-tone-on-radioheads-my-iron-lung) podaje nastawy My Iron Lung w skali liczbowej.
* proposal oznacza pomysł do wypróbowania. Rozmowy „Ustawienia ShredMastera” i „Ustawienia delaya Flashback 2” dokumentują treść propozycji. Brak potwierdzenia testu na sprzęcie. Nie łącz dwóch wersji ciepłego bluesa. Lady Pank łączy lady i lady-plate, lady-tp jest alternatywą.
* Soran P01–P99 pochodzi z lokalnej transkrypcji resources/soran/Soran_Dual_Stomp_presety.md w projekcie Guitar, według JME Series MIDI List (PC), s. 1. Tylko numery i nazwy. Pominięto prywatne oceny i hipotezy o inspiracjach. rig rozróżnia wyposażenie i proponowane połączenia.

## Luki

Eksport rozmów pomija wskazania części interaktywnych grafik. Do odzyskania ze zrzutów pozostają zestawy stylów ShredMastera, High Gain Metal, wariant Radiohead dla Tube5, blues, The Passenger, Universal Rock & Metal i domyślny delay. Nie przenoś parametrów z podobnej karty. Brak podziałów rytmicznych tabeli Flashbacka i pozycji PreDelay dla Plate. Nie zakładaj obecności Hall of Fame 2 na pedalboardzie.

## Format

Każdy plik odpowiada schema.json. controls wylicza potencjometry, settings przechowuje wartości. null oznacza brak odczytu, brak klucza oznacza parametr nieopisany w wariancie. Type i Subdivision to selektory. Sufiksy Ms, Hz i Pct oznaczają ms, Hz i procenty. Repeats to liczba powtórzeń. Enabled=false oznacza bypass. Pola note zachowują przybliżenia i warianty, pokazuj je zawsze. Przy migracji do PL/EN dodaj słowniki treści według ID, zachowaj oryginał i sprawdzaj kompletność tłumaczeń.

## Panele i dobór brzmień

data/panels.json zawiera oddzielną warstwę propozycji. Wartości oznaczone gwiazdką nie pochodzą z pierwotnej tabeli. Źródła w tym pliku dokumentują układ elementów. Kolory odwzorowano na podstawie ilustracji producenta. Tryb OFF nie wymaga ustawienia gałek. Wartości zegarowe dla celów czasowych służą wyłącznie jako punkt startowy.

data/matches.json łączy opisy z opracowania Soran Dual Stomp | Presety fabryczne z propozycjami do odsłuchu. Pole first wskazuje preferowany punkt startowy dla konkretnego zapytania. Wyszukiwarka korzysta z lokalnej listy przykładów. Nie analizuje nagrań ani sprzętu wykonawców.

## Hohol Guitar Tone Library

Bieżące zestawy są rozłączne. Starsze propozycje połączeń w rig.json zachowano archiwalnie poza interfejsem. data/boards.json przypisuje punkty startowe do 80 brzmień gitarowych. Są to propozycje według charakteru brzmienia. Nie stanowią kopii bloków DSP ani deklaracji zgodności ze sprzętem artysty. Programy basowe pozostają w widoku Sorana. Import, eksport i notatnik wycofano. Zmiany publicznych danych wprowadzamy w repozytorium.

## AMP Tone

[Instrukcja, s. 14](https://www.manualslib.com/manual/3070378/Harley-Benton-Tube5-Celestion.html?page=14) opisuje Volume, Tone i wybór 5 W / 1 W. [Test Bonedo](https://live.bonedo.de/artikel/harley-benton-tube5-test/) omawia reakcję wzmacniacza na regulację. Pozycje Tone są własnymi propozycjami dla Tube5 Celestion, bez deklaracji kalibracji. Starsze karty korzystają z data/amp.json, osobne utwory z pola amp w data/songs.json. Język domyślny PL, opcjonalnie ANG.
