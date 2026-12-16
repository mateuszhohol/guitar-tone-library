# Biblioteka brzmień

Wersja z 16 grudnia 2026 obejmuje style i zespoły. Użytkownik wybiera czysty lub przesterowany wariant. Wszystkie zestawy są autorskimi propozycjami do sprawdzenia na czystym wzmacniaczu. Nie przypisujemy tych nastaw artystom.

Kolejność sygnału to Ibanez Tube Screamer Mini, Marshall ShredMaster, Flashback 2, Hall of Fame 2 i Amp. Wspólne użycie przesterów zakłada mały Overdrive i większy Level w pierwszej kostce. [Ibanez](https://www.ibanez.com/eu/products/detail/ts_mini_02.html) i [Marshall](https://www.marshall.com/cw/en/product/shredmaster-vintage-reissue-pedal) opisują urządzenia. [Premier Guitar](https://www.premierguitar.com/pro-advice/tone-tips/tone-tips-overdrives-and-distortions-and-boosts-oh-my) omawia podbicie przed przesterem. Konkretne wartości zegarowe są propozycjami. Poziomy wyjściowe wymagają dopasowania ze słuchu.

Nazwy, grupy i starsze odnośniki są w data/board-search.json. Każde ID ma w data/boards.json osobny wpis settings z wariantami clean i drive. Brak urządzenia oznacza OFF. Kolejność parametrów tube to Overdrive, Tone i Level. Dla shred to Gain, Bass, Contour, Treble i Volume. Zachowane profile ShredMastera pochodzą z archive/boards.json. Nowe nastawy efektów przestrzennych są w recommendations w data/panels.json. Źródła układu są w polu source. Amp ma jeden regulator Tone.

## Dobór przesteru i zmiana wariantu

Domyślny jest Przester po lewej. Link z /clean otwiera Czyste po prawej. W obrębie jednej pary zachowujemy tę samą barwę wzmacniacza i ustawienia wspólnych efektów. Przejście wymaga tylko włączania lub wyłączania kostek. Starsze profile zostają pod dotychczasowymi nazwami. Bieżące przypisania określa settings.

Punkt wyjścia to czysty wzmacniacz przy docelowej głośności gry. Najpierw porównaj głośność ostatniej aktywnej kostki przesterowej z bypassem. W zestawie dwóch przesterów włącz następnie TS Mini. Jego Level steruje sygnałem na wejściu ShredMastera. Końcową głośność dopasuj Volume ShredMastera. Podane pozycje nie są pomiarami jednakowej głośności. Przy mocniejszych przetwornikach i zlewających się atakach najpierw zmniejsz Level pierwszej kostki lub Gain drugiej.

- Profile bridge-* są oddzielnymi propozycjami dla pełnego humbuckera mostkowego i czystego wzmacniacza przy cichym graniu. Bazą jest wersja 5b04d92 oraz przegląd 26 wykonawców. Dla mostka przyjęto mniejsze podbicie góry niż we wstępnej propozycji dla pozycji gryfowej. [Seymour Duncan](https://www.seymourduncan.com/blog/swd/can-you-put-a-bridge-position-pickup-in-the-neck-position) omawia wpływ pozycji i konstrukcji przetwornika. Nie zakładamy konkretnego poziomu wyjściowego gitary.
- [Metallica](https://www.guitarworld.com/gear/secrets-behind-metallica-sad-but-true) otrzymuje Gain 15:00 i Contour 11:30, aby zachować środek przy pojedynczej gitarze. [Iron Maiden](https://www.guitarworld.com/features/iron-maiden-adrian-smith-on-powerslave) łączy TS Mini z Gain 14:00 na ShredMasterze. [Black Sabbath](https://www.musicradar.com/totalguitar/tony-iommi-interview-part-one-gear-tone-and-early-sabbath-310167) ma sam ShredMaster z Gain 15:30 i Bass 13:00. Wszystkie trzy przesterowane warianty mają wyłączony delay i pogłos. Źródła dotyczą brzmień odniesienia. Konkretne nastawy dla tej konfiguracji są propozycjami bez odsłuchu.
- Radiohead. Profil greenwood-amp jest adaptacją jg06 z [The King of Gear](https://thekingofgear.com/jonny/effects). Zachowuje Gain, Bass, Contour i Treble. Volume 11:30 jest propozycją dla tego zestawu. Oryginalny zapis w data/shredmaster.json pozostaje bez zmian.

[Instrukcja Marshalla](https://assets.ctfassets.net/javen7msabdh/5VB3QQDMYBzTO05OYK9ywW/e188cef94c346859fc44aaf553bd50bf/M3311.377_Re-issue_Shredmaster_QSG_CATS-00267-02-v03_Web.pdf#page=7) i [test Guitar World](https://www.guitarworld.com/reviews/marshall-bluesbreaker-shredmaster-drivemaster-and-guvnor-review) stanowią odniesienie dla roli regulatorów. Poza wymienionymi odczytami jg06 pozycje w tej rewizji są propozycjami. Sygnał z gitary, dynamika gry i ustawienie wzmacniacza wymagają weryfikacji odsłuchowej.

## Dokumentacja historyczna

Poniższe informacje odnoszą się do starszych danych. Dawne zestawy i indeks znajdują się w archive/. Pliki utworów i odczyty źródłowe zachowano bez zmian poza bieżącym interfejsem i listą zasobów offline.

Pole source wskazuje publikację lub tytuł rozmowy i fragment. Prywatne rozmowy projektu Guitar odczytano 5 grudnia 2026. Ich tytuły służą do odszukania materiału przez właściciela. Nie publikuj identyfikatorów rozmów.

* documented oznacza zapis ze źródła w opisanym zakresie. [The King of Gear](https://thekingofgear.com/jonny/effects), dział Shredmaster, podaje ustawienie standardowe 2006 i koncertowe AC30 2010. Nie przypisuj ich sesji Creep.
* reconstruction oznacza odtworzenie brzmienia. [Guitar World](https://www.guitarworld.com/gear/the-secrets-behind-jonny-greenwoods-guitar-tone-on-radioheads-my-iron-lung) podaje nastawy My Iron Lung w skali liczbowej.
* proposal oznacza pomysł do wypróbowania. Rozmowy „Ustawienia ShredMastera” i „Ustawienia delaya Flashback 2” dokumentują treść propozycji. Brak potwierdzenia testu na sprzęcie. Nie łącz dwóch wersji ciepłego bluesa. Lady Pank łączy lady i lady-plate, lady-tp jest alternatywą.

## Luki

Eksport rozmów pomija wskazania części interaktywnych grafik. Do odzyskania ze zrzutów pozostają zestawy stylów ShredMastera, High Gain Metal, wariant Radiohead dla Tube5, blues, The Passenger, Universal Rock & Metal i domyślny delay. Nie przenoś parametrów z podobnej karty. Brak podziałów rytmicznych tabeli Flashbacka i pozycji PreDelay dla Plate. Nie zakładaj obecności Hall of Fame 2 na pedalboardzie.

## Format

Każdy plik odpowiada schema.json. controls wylicza potencjometry, settings przechowuje wartości. null oznacza brak odczytu, brak klucza oznacza parametr nieopisany w wariancie. Type i Subdivision to selektory. Sufiksy Ms, Hz i Pct oznaczają ms, Hz i procenty. Repeats to liczba powtórzeń. Enabled=false oznacza bypass. Pola note zachowują przybliżenia i warianty, pokazuj je zawsze. Przy migracji do PL/EN dodaj słowniki treści według ID, zachowaj oryginał i sprawdzaj kompletność tłumaczeń.

## Panele i dobór brzmień

data/panels.json zawiera oddzielną warstwę propozycji. Wartości oznaczone gwiazdką nie pochodzą z pierwotnej tabeli. Źródła w tym pliku dokumentują układ elementów. Kolory odwzorowano na podstawie ilustracji producenta. Tryb OFF nie wymaga ustawienia gałek. Wartości zegarowe dla celów czasowych służą wyłącznie jako punkt startowy.


## Hohol Guitar Tone Library


## AMP Tone

[Instrukcja, s. 14](https://www.manualslib.com/manual/3070378/Harley-Benton-Tube5-Celestion.html?page=14) opisuje Volume, Tone i wybór 5 W / 1 W. [Test Bonedo](https://live.bonedo.de/artikel/harley-benton-tube5-test/) omawia reakcję wzmacniacza na regulację. Pozycje Tone są własnymi propozycjami dla Tube5 Celestion, bez deklaracji kalibracji. Starsze karty korzystają z data/amp.json, osobne utwory z pola amp w data/songs.json. Język domyślny PL, opcjonalnie ANG.

Biblioteka obejmuje trzy kostki i wzmacniacz. data/board-search.json zawiera powiązania muzyczne, a data/boards.json nastawy zestawów. Zachowujemy identyfikatory kart dla zakładek, ocen i ulubionych.

## Podgląd kostek

Wizualizacje SVG korzystają z tych samych danych co karty. Położenie elementów sprawdzono na zdjęciach [TS Mini](https://www.toneshopguitars.com/products/ibanez-tube-screamer-mini), [ShredMaster](https://dwmusic.com.au/cdn/shop/files/5471-M2010_png_700x700.png?v=1729293317), [Flashback 2](https://www.behngiepseng.com/cdn/shop/products/s560209402725084130_p1967_i5_w1388_1024x.jpg?v=1597395209) i [Hall of Fame 2](https://dwmusic.com.au/cdn/shop/products/tc-tp-hof-2_1200x1200.jpg?v=1659795491). Zewnętrzne zdjęcia nie są pobierane przez aplikację.
