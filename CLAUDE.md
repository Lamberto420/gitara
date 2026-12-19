# Gitara – aplikacja do nauki gry na gitarze klasycznej

## Cel
Aplikacja dla taty (dorosły początkujący) i syna (9 lat). Interfejs po polsku.
Dla dziecka: duże przyciski, kolory, natychmiastowa pozytywna informacja zwrotna.

**Grywalizacja (à la Duolingo) to rdzeń aplikacji** – najbardziej motywuje syna (odznaki, serie, postęp).
Każdą nową funkcję podłączaj do systemu nutek/odznak.

Syn uczy się z nauczycielem z książki „Gitara Pierwsza Klasa” (T. Stachak), jest na Części 3,
czyta nuty z pięciolinii, zna całą I pozycję (wszystkie struny do 3. progu). W ćwiczeniach
pokazujemy pięciolinię **i** gryf z miejscem przyciśnięcia (numer palca 1–4).
Nie odtwarzamy ćwiczeń/melodii z książki ani popularnych piosenek (prawa autorskie, ADR 0001) – gry generujemy z zakresu znanych
nut, wbudowane piosenki są z domeny publicznej, a resztę rodzina doda jako własne piosenki.

Publikacja: https://lamberto420.github.io/gitara/ (repo publiczne: github.com/Lamberto420/gitara).

## Stack
- Vite 8 + React 19 + TypeScript 7 (strict), Vitest; wersje przypięte dokładnie w package.json
- Web Audio API (stroik, metronom), mikrofon przetwarzany tylko lokalnie
- PWA (`vite-plugin-pwa`): instalacja na telefonie/tablecie/komputerze, działa offline, `autoUpdate`
- Dane w localStorage, brak backendu (synchronizacja: patrz „Plan”)
- GitHub Pages przez Actions (`.github/workflows/deploy.yml`): push na `main` → `npm audit --audit-level=high` → testy → build → publikacja. Akcje przypięte do SHA. `base: '/gitara/'` tylko przy buildzie
- Dependabot: cotygodniowe PR-y (npm + actions), alerty bezpieczeństwa włączone
- Przy nowej zależności: sprawdź aktualną wersję i znane podatności, uruchom `npm audit`

## Architektura
```
src/audio/      czysta logika dźwięku: pitch/ (YIN, nuty, mediana), metronome/ (harmonogram, tap tempo),
                onsets (szarpnięcia co do próbki – do rytmu), sampleTap (AudioWorklet: próbki z numerem na zegarze audio)
src/data/       model danych, łączenie (merge), migracje, zapis, kopia zapasowa
src/progress/   silnik postępu: nutki, poziomy, seria, ochrona, rodzinna seria, odznaki (czyste funkcje)
src/music/      nuty I pozycji (struna/próg/palec) i miejsce na pięciolinii (czyste funkcje)
src/game/       gry: rozpoznawanie nuty (noteListener, powtórzona nuta = nowe szarpnięcie), runda „Zagraj nutę”,
                przebieg piosenki i korony (songRun), gra w rytmie: plan tyków/nut i ocena (rhythmRun) – czyste funkcje
src/features/   ekrany i hooki React: tuner/, metronome/, profiles/, progress/, practice/, badges/,
                celebrations/, game/ (pitchLoop – wspólna pętla mikrofonu gier), songs/ (ścieżka, piosenka, „Posłuchaj”,
                useRhythmPlay – gra w rytmie: tyki planowane na bieżąco, ocena na żywo),
                notation/ (<Staff>, <SongStaff>, <Fretboard> – własne SVG, kolor nuty = kolor struny)
src/storage.ts  bezpieczny dostęp do localStorage (try/catch, `save` zwraca false przy błędzie)
```
- **Logika = czysty TypeScript z testami**; komponenty React tylko ją wywołują i wyświetlają.
- Testy jednostkowe obok kodu (`*.test.ts`). Po napisaniu testów zrób test mutacyjny: celowo zepsuj
  kluczową linię, sprawdź, że testy to łapią, przywróć.
- `ProfileContext` (`useProfiles()`): dane aplikacji, aktywny profil, `addEvents()`, import kopii.
  `useProgress()` / `useToday()` (zmienia się o północy) w `features/progress/`.
- `PracticeProvider` (`usePracticeSession()`): sesja „Ćwiczę 🎸” dla całej aplikacji – gra włącza ją sama.
- Mikrofon: `openMicrophone()` daje jeden wspólny strumień (licznik użytkowników) z osobnym analizatorem
  dla każdego – drugi `getUserMedia` na iOS potrafi wyciszyć pierwszy.
  `mic.tap()` dokłada podsłuch każdej próbki z czasem na zegarze audio (ten sam co tyki) – do gry w rytmie.

## Model danych (ważne – nie łam tych zasad)
- **Postęp to log zdarzeń** (`ActivityEvent` z unikalnym `id`), a nie zagregowane liczniki.
  Punkty/serie/poziomy/odznaki są **wyliczane** ze zdarzeń. Dzięki temu dane z kilku urządzeń
  łączą się bez konfliktów (`mergeAppData`: suma zdarzeń po id, profil z nowszym `updatedAt`).
- Nutki (`xp`) zapisujemy **w zdarzeniu w chwili powstania** – zmiana punktacji nie zabiera nutek wstecz.
- Zdarzenie „cel spełniony” ma id `goal:<profileId>:<dzień>` – po połączeniu urządzeń liczy się raz;
  seria liczona ze zdarzeń `goal`, więc zmiana celu nie psuje przeszłych dni.
- `day` w zdarzeniu = data lokalna „RRRR-MM-DD” z chwili zdarzenia; działania na dniach w `progress/days.ts`
  (UTC na datach – odporne na zmianę czasu).
- Usunięty profil = `deleted: true` (nagrobek), nie usuwamy go z tablicy.
- Zmiana formatu: podbij `DATA_VERSION` i dopisz migrację w `data/migrations.ts` (+ test).
- Uszkodzone dane nie są kasowane – odkładane pod `gitara:data-uszkodzone-<czas>`.
- Aktywny profil to ustawienie urządzenia (`gitara:active-profile`), nie trafia do kopii.

## Zasady grywalizacji (ustalone)
- ⭐ Nutki: 2 za minutę grania (3, gdy gra metronom ≥ pół minuty), 10 za spełniony cel dzienny,
  3 raz dziennie za nastrojenie wszystkich 6 strun (`tuned:<profileId>:<dzień>`).
  Gra „Zagraj nutę” (zdarzenie `note-game`, runda 10 nut): Łatwy (bez krzyżyków, gryf widoczny) +2 za rundę;
  Trudny (24 nuty, bez gryfu) +1 za nutę trafioną za pierwszym razem i +2 za rundę; „💡 Podpowiedź”
  pokazuje gryf, ale ta nuta nie liczy się już za pierwszym razem (jak pomyłka).
  Nie dajemy nutek za samo włączenie narzędzia – tylko za granie/strojenie.
- Poziomy: próg poziomu n = 25·n·(n−1) (0, 50, 150, 300, 500…), nazwy w `progress/levels.ts`.
- Cel dzienny: minuty grania (10/15/20 w profilu), liczone przez mikrofon – tylko gdy słychać gitarę
  (głośność + wysokość 70–1400 Hz, tolerancja 3 s przerwy; `progress/practiceTracker.ts`).
  Licznik i gra pomijają własne dźwięki aplikacji: tyki (`isClickSounding`), dźwięk wzorcowy, „dzyń” (`isChimePlaying`).
  Zapis co pełną minutę + reszta przy „Koniec”/schowaniu karty; `useGoalWatcher` dopisuje `goal`.
- 🔥 Seria: dni z rzędu ze spełnionym celem; dzisiejszy dzień nie przerywa serii, dopóki trwa.
- 🧊 Ochrona serii: +1 co 7 dni serii (maks. 2), zużywa się automatycznie przy opuszczonym dniu.
- Rodzinna seria (współpraca, bez rankingów): dni, w których każda osoba spełniła cel
  (dzień uratowany ochroną też się liczy).
- 🏅 Odznaki (`progress/badges.ts`): wyliczane ze zdarzeń z dniem zdobycia, nigdy nie przepadają
  (seria = najdłuższa w historii). Nowa odznaka = nowa reguła w `RULES` (+ test); id odznak są stałe.
- Świętowanie (`progress/celebrations.ts`): nowa korona (tylko najwyższa nowa w piosence), cel, awans, odznaka – tylko gdy przybyły w trakcie
  używania aplikacji (nie przy starcie, zmianie osoby, nowym dniu ani imporcie kopii).
  Konfetti własne (canvas, wyłączone przy „ogranicz animacje”), fanfara tylko po geście użytkownika.

## Konwencje
- Teksty w UI po polsku i **neutralne płciowo** (profil może należeć do każdego, np. „tej osoby”, „wszyscy”).
- Struna 2 nazywa się **H** (polska notacja). Półtony zapisujemy krzyżykami (F♯, C♯…), a czytamy
  po polsku: fis, cis, gis, dis, ais (`music/firstPosition.ts`). Po polsku **B = B♭**, więc A♯ to „ais”, nigdy „B”.
- Wygląd tylko jasny (`color-scheme: only light`). Białe tła rysunków (pięciolinia) dajemy w samym SVG,
  nie w CSS – narzucony przez przeglądarkę ciemny motyw przyciemnia tła z CSS.
- Kolor nuty = kolor struny (`features/notation/stringColors.ts`) – ten sam na pięciolinii, gryfie i w nazwie.
- Gryf rysujemy poziomo, struna 1 na górze (jak w tabulaturze); pusta struna = kółko „0” przed siodełkiem.
- Duże elementy dotykowe (≥ 48 px). W siatkach CSS używaj `minmax(0, 1fr)`, a fieldset potrzebuje
  `min-width: 0` – inaczej treść (emoji) wystaje poza ekran telefonu.
- Komentarze w kodzie po polsku, wyjaśniają „dlaczego”.

## Pułapki audio
- `AudioContext` startuje dopiero po geście użytkownika (`resumeAudio()` w handlerze kliknięcia).
- Mikrofon: wyłączone `echoCancellation`, `noiseSuppression`, `autoGainControl`.
- Gitara brzmi **oktawę niżej** niż zapis nutowy – uwzględniaj przy sprawdzaniu nut przez mikrofon.
- iOS: przełącznik wyciszenia ścisza też Web Audio (w metronomie jest podpowiedź).
- Metronom: harmonogram z wyprzedzeniem na zegarze audio (nie `setInterval` do dźwięku).

## Weryfikacja
- `npm test`, `npm run build` (sprawdza typy), `npm audit`.
- Test w przeglądarce bez okna: `chromium --headless=new --remote-debugging-port=9333` + skrypt
  Node (wbudowany `WebSocket`) sterujący przez Chrome DevTools Protocol. Mikrofon udajemy plikiem:
  `--use-fake-ui-for-media-stream --use-fake-device-for-media-stream --use-file-for-fake-audio-capture=ton.wav`
  (ton z `ffmpeg -f lavfi -i sine=frequency=110`), dźwięk bez gestu: `--autoplay-policy=no-user-gesture-required`.
  Poczekaj, aż serwer Vite odpowie, zanim otworzysz stronę.
  `el.click()` przez CDP nie jest gestem użytkownika – bez `--autoplay-policy` AudioContext nie wystartuje.
  Vite zatrzymuj po PID z portu (`ss -ltnp`), nie `pkill -f` – wzorzec trafia też we własną powłokę.
  Ciszę do testów: `ffmpeg -f lavfi -i anullsrc`; kilka tonów po kolei: `concat` kilku `sine`.
  Plik w scratchpadzie znika po nocy – brak pliku = **cisza bez błędu na stronie** (błąd tylko w logu Chromium:
  „Failed to read … as input to the fake device”). Równe szarpnięcia: `aevalsrc='0.6*exp(-2.5*mod(t\,0.75))*sin(2*PI*329.63*t)'`.
- Układ sprawdzaj pomiarem (brak poziomego przewijania) przy szerokościach 320, 390 i 768 px.

## Plan (stan na 2026-11-23)
Zrobione: stroik (auto + blokada struny + dźwięk wzorcowy), metronom (tempo, metrum, tap tempo,
Wake Lock), PWA, publikacja, profile z kopią zapasową, silnik postępu z nagłówkiem (seria, nutki, cel),
licznik „Ćwiczę 🎸” (przycisk pod paskiem postępu, działa na każdej zakładce) z bonusami za
metronom i nastrojenie gitary, 24–25 odznak z gablotą (🏅 w nagłówku) i świętowaniem,
komponenty pięciolinii i gryfu + zakładka „🎼 Nuty” (ściąga I pozycji: 24 nuty z krzyżykami,
„Posłuchaj”, „Losuj”; bez nutek ⭐ – to podgląd, punkty da gra). `FIRST_POSITION_NATURALS` = łatwiejszy
zestaw 17 nut bez krzyżyków (poziom Łatwy gry).
Gra „🎯 Zagraj nutę” (zakładka Gra): runda 10 nut, Łatwy/Trudny, sprawdzanie mikrofonem, sama włącza
„Ćwiczę”, odznaki 🎯 🎮 💯 🎓.
Ścieżka „🎵 Piosenki” (#2): 8 piosenek z domeny publicznej z rytmem i tekstem, frazy, korony 👑 1–2,
kłódki i ręczne odblokowanie, nutki fraza +1 / całość +3 / korona +5, „Posłuchaj” syntezą szarpniętej
struny, odznaki 🎶 pierwsza piosenka, 💎 3 korony (łącznie), 🏰 10 koron, 🗺️ cała ścieżka (lista
zamrożona), świętowanie nowej korony. Licznik „Ćwiczę” po „Zakończ” celowo działa dalej (liczy tylko granie).
Półka „🎄 Kolędy” (bez kłódek, w grudniu i styczniu nad ścieżką): 5 polskich kolęd ludowych z tekstem
(nuty z „Najstarszych polskich kolęd z nutami”, 1940, przeniesione do C/G-dur) + „Cicha noc” ze ścieżki
(to samo id = te same korony), odznaka 🎄 Kolędnik (korona w 3 różnych kolędach). W tekście „~” = spacja
w jednej sylabie („w~Bet-le-jem”).

Dalej, w tej kolejności (ustalone 2026-11-22; pojęcia w `GLOSSARY.md`, prawa autorskie: ADR 0001):
1. **Korona 3: rytm z metronomem** w tempie piosenki (wolniej = nutki bez korony).
   Najpierw wyrzucany prototyp: czy mikrofon trafia w rytm; jeśli nie – korona 3 za tempo całości.
   Razem z nią: odznaka „trzy korony w jednej piosence” (nowe id, 💎 zostaje za 3 łącznie)
   i kolekcjoner 25 koron (dziś maks. 16 – nie do zdobycia). Pokaż 3. miejsce na koronę (`CROWNS_AVAILABLE`).
2. **Import MusicXML** do półki „Nasze piosenki” (własne piosenki, bez kłódek, tylko w danych
   rodziny): linia melodii, automatyczna transpozycja do I pozycji (najmniej krzyżyków), oktawa
   dla wystających nut, lista zmian. Własna piosenka = rekord z id, `updatedAt`, nagrobkiem.
   Razem z nim odznaka 📻 korona we własnej piosence.
3. **Ręczny edytor** własnych piosenek (poprawki po imporcie, ćwiczenia z książki – dawne „zadania domowe”).
4. Przegląd całej punktacji ⭐ (czy nie dajemy za dużo / za mało za poszczególne ćwiczenia).
5. Później: akordy i bicie (tor m.in. dla taty), trener tempa w metronomie; brzmienie „Posłuchaj”
   z próbek gitary klasycznej (CC0) zamiast syntezy; automatyczna
   synchronizacja przez Firebase, jeśli ręczne kopie okażą się uciążliwe (wymaga zmiany zasady
   „brak backendu”, reguł dostępu tylko dla kont rodziny i sprawdzenia limitów darmowego planu).

## Zasady pracy
- Małe, działające kroki; po każdym kroku commit
- Przed większą funkcją przedstaw plan
- Wyjaśniaj krótko, co i dlaczego zrobiłeś – uczę się Claude Code
- Po każdym kroku napisz, co konkretnie zobaczę w aplikacji, a czego jeszcze nie
- Pytaj przed `git push`, publicznymi i nieodwracalnymi operacjami (force push, tworzenie repo)

## Agent skills

### Issue tracker

Zadania w GitHub Issues repo `Lamberto420/gitara` (przez `gh`). See `docs/agents/issue-tracker.md`.

### Triage labels

Domyślne etykiety: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` w katalogu głównym (tworzone dopiero, gdy są potrzebne). See `docs/agents/domain.md`.
