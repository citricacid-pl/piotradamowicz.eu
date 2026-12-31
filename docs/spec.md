# Spec strony piotradamowicz.eu (wstępny)

2026-12-31 · Piotr Adamowicz

## Cel i status dokumentu

Strona piotradamowicz.eu to osobista wizytówka w stylu synthwave, prowadzona jak animowana opowieść: bohater na latającym motocyklu przenosi użytkownika między działami. Ustalenia Piotra są oznaczone jako **Decyzja**, a pytania z odpowiedziami zebrane w sekcji Otwarte pytania.

Działy strony: Strona główna (HUD), Learning (po polsku Nauka), Muzyka, Projekty, Kontakt.

## Styl wizualny

Całość utrzymana jest w estetyce synthwave/retrowave z nawiązaniami do demosceny C64.

- **Tło:** przesuwający się krajobraz (siatka perspektywiczna, góry) animowany w CSS oraz słońce w paski.
- **Logo / napis:** tekst w starym stylu z animowanym wypełnieniem, stylizowany na demo C64. Obecnie font Faster One z chromowanym gradientem.
- **Paleta (obecna strona):** #120034, #380552, #ED277E, #FDDD88, #DCA000, tekst #fff5e9.
- **Wzór wizualny:** obecna strona odwzorowana w [projekcie Claude Design](https://claude.ai/artifact/1TCrSMLRHypP84p3331MnP); dalsze zmiany wyglądu rozwijamy na tym canvasie.
- **Postacie i sceny** (motocyklista, DJ-e) mają być własnymi projektami inspirowanymi wskazanymi motywami, a nie kopiami postaci z filmów czy komiksów, żeby uniknąć problemów z prawami autorskimi. **Decyzja:** technika grafiki to wektor (SVG), dopasowany stylistycznie do obecnej sceny na stronie głównej.

## Architektura techniczna

Strona to statyczna aplikacja React bez bazy danych, budowana w GitHub Actions i wysyłana przez SFTP na hosting OVH.

### Stan obecny

| Element | Wartość |
| --- | --- |
| Stack | Vite 8.4, React 19.3, TypeScript, styled-components 6 |
| Repozytorium | citricacid-pl/piotradamowicz.eu; gałąź rozwojowa `development`, produkcyjna `master` |
| Build | katalog `build` |
| Wdrożenie | merge gałęzi `release/vdate` do `master` uruchamia workflow, który wysyła `build` przez lftp |
| Hosting | OVH, plan Starter, katalog `/home/piotrada/www` |

### Gałęzie i wydania

**Decyzja:** rozwój odbywa się na `development`, a `master` służy tylko do wydań.

- Wszystkie pull requesty trafiają do `development`.
- Do `master` może wskazywać tylko pull request z gałęzi `release/vdate`, utworzonej bezpośrednio z `development`, bez własnych commitów. Poprawki do wydania też idą najpierw do `development`.
- `vdate` to data i godzina utworzenia gałęzi, `vRRRR-MM-DD-GG-MM`, np. `release/v2026-12-30-15-09`.
- Każdy inny merge lub commit do `master` jest zablokowany.
- Wydanie następuje jak dotychczas: merge do `master` wdraża stronę na produkcję.
- Cały nowy wygląd i treść są dostępne lokalnie z gałęzi `development`, zanim trafią do wydania.

### Wymagania

- Wynik buildu to wyłącznie pliki statyczne (HTML, JS, CSS, grafiki, pliki treści).
- Podstrony ładują się jako osobne fragmenty (code splitting, np. `React.lazy`), a ich treści jako osobne pliki, żeby łatwo je edytować bez ruszania kodu.
- Treść podstrony wczytuje się w tle podczas animacji przejścia (patrz Przejścia).
- **Ograniczenie /arti:** na serwerze w `www/arti` stoi gra Arti pod adresem piotradamowicz.eu/arti. Deploy nie może tego katalogu nadpisać ani usunąć (bez opcji cleanup/delete), a routing strony nie może przejąć ścieżki `/arti`.

**Dwujęzyczność:** każda treść (wpisy, opisy projektów i utworów, teksty HUD i interfejsu) istnieje w wersji PL i EN. Pliki treści są rozdzielone per język (`content/pl/`, `content/en/`), a teksty interfejsu są w słownikach (`src/i18n.ts`). **Decyzja:** wpis bez tłumaczenia pokazuje się w języku, w którym istnieje, z krótką informacją, że tłumaczenia jeszcze nie ma.

### Format treści

| Treść | Format | Dlaczego |
| --- | --- | --- |
| Wpisy bloga | Markdown z frontmatterem (tytuł, data, tagi) | długi tekst z formatowaniem i grafikami |
| Lista projektów | frontmatter plików projektów, jak w Learning | pola do filtrowania: kategoria, technologie, zrzut ekranu |
| Szczegóły projektu | Markdown | dłuższy opis |
| Utwory muzyczne | JSON | lista: tytuł, rok, gatunek, opis, okładka (opcjonalna), player i link SoundCloud/Bandcamp |
| Kontakt | JSON | kilka linków i kodów QR |

Kombinacja Markdown + JSON jest przyjętym formatem; podział z tabeli można jeszcze doprecyzować. **Decyzja:** treści są wczytywane w buildzie (import przez Vite, `import.meta.glob`), a każdy wpis i opis projektu trafia do osobnego fragmentu pobieranego dopiero po otwarciu. Zmiana treści oznacza zwykły build i wdrożenie całej strony.

### Routing

- Adres `/` pokazuje angielską stronę główną, z adresem kanonicznym `/en/`.
- Każdy dział ma własny adres w obu językach (np. `/en/projects` i `/pl/projekty`), żeby można było linkować bezpośrednio.
- **Decyzja:** prerendering każdej trasy do osobnego `index.html`, w obu językach (np. `pl/projekty/index.html`). Build wstawia do pliku treść, tytuł i opis, a React przejmuje stronę po załadowaniu. Nie potrzeba fallbacku SPA, więc `/arti` pozostaje poza routingiem strony.
- Wejście bezpośrednio na podstronę: od razu pokazać scenę działu.

## Strona główna i HUD

Strona główna to intro zakończone zbliżeniem na owiewkę motocykla, na której HUD pełni rolę menu głównego i ekranu treści.

1. Na tle synthwave (krajobraz, słońce, logo) od dolnej krawędzi nadlatuje motocyklista na latającym motorze, inspirowany stylem futurystycznego sędziego z komiksów science fiction.
2. Motor porusza się płynnie, falując w lewo i prawo.
3. Kamera zbliża się na owiewkę.
4. Na owiewce wyświetla się HUD z menu głównym i treściami.

**HUD:**

- Menu główne: Learning (po polsku Nauka), Muzyka, Projekty, Kontakt.
- Każda pozycja menu ma krótki opis działu i przycisk „więcej”, widoczne od razu.
- „Więcej” uruchamia animację przejścia do sceny działu.
- **Decyzja:** co HUD pokazuje na starcie: powitanie z krótkim bio oraz menu z opisami. Te teksty są w prerenderowanym HTML strony głównej, więc widzą je też wyszukiwarki, niezależnie od intro.
- intro da się pominąć i odtwarza się przy każdej wizycie. Zmiana języka i powrót z działu w trakcie tej samej wizyty go nie powtarzają.

## Przejścia między podstronami

Każde przejście do działu to ta sama sekwencja odlotu, a dopiero na końcu animacja specyficzna dla działu. Dane podstrony ładują się w trakcie, więc animacja maskuje czas wczytywania.

1. Kamera odjeżdża od owiewki.
2. Motor skręca w lewo lub w prawo i odlatuje.
3. Tło animuje się jak przy przewijaniu w dół.
4. Równolegle wczytują się kod i treści wybranej podstrony.
5. Startuje animacja wejścia do działu (szkoła, klub, budowa itd.).

Ta sama logika działa między działami: wybór opcji w menu działu powoduje, że bohater wychodzi z budynku i odlatuje, a potem ładuje się scena kolejnego działu.

- Do Learning i Projektów motor odlatuje w lewo, do Muzyki i Kontaktu w prawo. Z tej samej strony wraca do HUD.
- Zmiana języka oraz przejście między listą a wpisem w tym samym dziale odbywają się bez lotu.
- **Decyzja:** gdy dane ładują się dłużej niż animacja, motor leci w pętli lotu. Po załadowaniu 100% nagle przyspiesza i odlatuje, jakby włączył się dopalacz, a potem startuje animacja wejścia do działu.
- **Decyzja:** powrót do strony głównej: animacja w odwrotnej kolejności, zakończona zbliżeniem na owiewkę z HUD.
- **Decyzja:** przycisk Wstecz w przeglądarce cofa na stronę główną tą samą odwrotną animacją, a między działami uruchamia zwykłe przejście.

## Działy

Każdy dział ma własną scenę wejścia i własny „ekran”, na którym użytkownik przegląda treści.

| Dział | Scena | Ekran z treścią | Treść | Stan opisu |
| --- | --- | --- | --- | --- |
| Learning | szkoła, bohater siada w ławce | analogowy tablet | wpisy bloga | opisany |
| Muzyka | klub z DJ-ami, parkiet, lasery | szafa grająca (jukebox) na pierwszym planie | utwory Piotra | opisany |
| Projekty | plac budowy | ekran na dźwigu | katalog projektów z filtrami | opisany |
| Kontakt | szemrana dzielnica, fotel i przewód podłączany do głowy | główny ekran wśród wielu monitorów | linki LinkedIn, GitHub z kodami QR | opisany |

### Learning

**Scena:** motocykl ląduje przy szkole, bohater wchodzi do środka, siada w ławce i wyciąga tablet o analogowym wyglądzie: gałki, antena, migający ekran.

**Ekran:** monochromatyczny, w odcieniach zieleni, grafiki z rastrem. Pokazuje listę wpisów; otwarcie wpisu wczytuje szczegóły na ten sam ekran. Na ekranie jest menu działów; wybór opcji powoduje wyjście bohatera z budynku i odlot.

**Treść:** wpisy o technologiach, których Piotr się uczy. **Decyzja:** nazwa działu to Learning, a w polskiej wersji Nauka (adres `/pl/nauka/`); wpisy nie mają komentarzy. Kategorie/tagi będą ustalane płynnie, gdy powstaną treści: wpis podaje je we frontmatterze, a lista kategorii tworzy się z nich w buildzie.

### Muzyka

**Scena:** bohater podlatuje pod klub i wchodzi. W tle dwóch DJ-ów w futurystycznych kaskach i świecących strojach (inspiracja estetyką elektronicznego duetu z filmu „Tron: Legacy”, ale w własnym projekcie), parkiet z tańczącymi ludźmi, kula dyskotekowa i lasery. Podłoga jako kolorowa szachownica kojarząca się z dyskotekami z lat 80.

**Ekran:** szafa grająca (jukebox) po lewej stronie, na pierwszym planie; na niej wybiera się utwory. Player ładuje się dopiero po wybraniu utworu, żeby nie spowalniać sceny.

**Treść:** zestaw utworów Piotra z linkami do SoundCloud lub Bandcamp. **Decyzja:** muzykę odtwarza osadzony player, a obok jest link do serwisu. Dane na utwór: tytuł, rok, gatunek, opis i okładka; gdy okładki brak, domyślnie ikona płyty winylowej.

### Projekty

**Scena:** plac budowy, treści na ekranie zamontowanym na dźwigu. Bohater ląduje na platformie i wsiada do kabiny dźwigu. Za pomocą drążków uruchamia wyciąg dźwigu i ekran wyłania się z za częściowo zbudowanego budynku. Dźwig obraca się na tyle żeby ekran wyszedł na pierwszy plan. Włącza się i wyświetla treści. W tle widać miasto w stylu Blade Runner z migającymi afiszami. Animację wejścia (ok. 7,5 s) widać po przylocie z innej strony i można ją pominąć; na telefonie podjeżdża tylko panel z treścią.

**Treść:** katalog jak w sklepie. Filtry: open source, gry, strony, produkty dla klientów. Karta projektu: zrzut ekranu, tytuł, krótki opis, przycisk „detale”. Szczegóły: dłuższy opis, użyte technologie, linki. **Decyzja:** kategorie działają jak w Learning: projekt podaje jedną lub kilka we frontmatterze, a lista filtrów tworzy się z nich w buildzie. Gra Arti trafia do katalogu z linkiem do `/arti`. W katalogu jest też ta strona, z informacją, że najlepszy efekt daje na większym ekranie. Projekty klientów objęte poufnością są na razie pokazywane bez nazwy klienta i zrzutów ekranu, z samą branżą i technologiami.

### Kontakt

**Scena:** Bohater ląduje w szemranej dzielnicy. Wchodzi do przybytku gdzie siada w fotelu i podłącza przewód do tyłu głowy. Wtedy ekrany ożywają. Na głównym ekranie wyświetlamy dane. Inspiracja: Matrix, Cyberpunk.

**Treść:** linki do LinkedIn i GitHub, każdy z kodem QR. Bez formularza mail. Kody generowane przy buildzie.

## Wymagania niefunkcjonalne

Strona składa się z ciężkich animacji, dlatego obowiązują ją poniższe wymagania, zaakceptowane przez Piotra.

- **Wydajność:** animacje na `transform` i `opacity`, płynne 60 fps na typowym laptopie; grafiki w WebP/AVIF lub SVG; sceny działów ładowane dopiero przy przejściu.
- **Mobile:** działa na telefonie w pionie. **Decyzja:** sceny i przejścia między nimi są na telefonie uproszczone; najważniejsze, żeby było widać treść.
- **Dostępność:** szanowanie `prefers-reduced-motion` (skrócone lub wyłączone animacje), menu HUD obsługiwane klawiaturą, treści czytelne dla czytników ekranu mimo stylizacji.
- **SEO i linkowanie:** każdy dział i wpis ma własny adres, tytuł i opis; treść dostępna dla wyszukiwarek mimo animowanej oprawy.
- **Język:** strona dwujęzyczna, polski (PL) i angielski (EN). Przełącznik języka dostępny na HUD i w scenach działów; każda wersja ma własne adresy (np. /pl/projekty, /en/projects) i znaczniki hreflang. **Decyzja:** domyślny język to angielski.
- **Dźwięk:** **Decyzja:** sceny są bez dźwięku. W przyszłości Piotr stworzy utwór do strony głównej, ale na razie nic w tym kierunku nie implementujemy.

## Otwarte pytania

Wszystkie pytania z pierwszej wersji mają odpowiedź; nowe można dopisywać na końcu listy.

- [x] Format treści: Markdown, JSON czy kombinacja. Odpowiedź: kombinacja.
- [x] Routing: prerendering tras czy fallback SPA w `.htaccess` z wyłączeniem `/arti`. Odpowiedź: prerendering.
- [x] Technika grafiki i animacji postaci (pixel art, SVG, sprite’y, 3D). Odpowiedź: grafika wektorowa (SVG).
- [x] Temat i nazwa działu Blog/Learning. Odpowiedź: Learning, po polsku Nauka, wpisy o technologiach, których się uczę.
- [x] Animacja wejścia do działu Projekty (budowa, dźwig). Odpowiedź: opisana w sekcji Projekty.
- [x] Scena i animacja działu Kontakt. Odpowiedź: opisana w sekcji Kontakt.
- [x] Zawartość HUD na starcie. Odpowiedź: powitanie z krótkim bio i menu z opisami.
- [x] Pomijanie intro i wejście bezpośrednio na podstronę. Odpowiedź: intro da się pominąć, a wejście z linku od razu pokazuje scenę działu.
- [x] Przycisk Wstecz w przeglądarce. Odpowiedź: na stronę główną odwrotna animacja, między działami zwykłe przejście.
- [x] Muzyka: osadzony odtwarzacz czy same linki. Odpowiedź: osadzony player i link.
- [x] Kontakt: czy dodać e-mail lub formularz. Odpowiedź: bez formularza, tylko linki z kodami QR.
- [x] Czy gra Arti pojawia się w Projektach. Odpowiedź: tak.
- [x] Zachowanie przy brakującym tłumaczeniu wpisu. Odpowiedź: wersja w dostępnym języku z informacją o braku tłumaczenia.
- [x] Wersja mobilna: pełne czy uproszczone sceny. Odpowiedź: uproszczone sceny i przejścia.
- [x] Domyślny język i dźwięk w scenach. Odpowiedź: angielski, bez dźwięku.
