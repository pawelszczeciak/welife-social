# Wstrzymane posty

Automat nie czyta tego katalogu. Posty o 7 sklepach partnerskich (Bee.pl, MarketBio, Coś dla zdrowia,
Vivi Polska, Cafes Guilis, Królewskie Miody, Bosalo) czekają, aż sekcja sklepów będzie włączona
na produkcji (`WELIFE_WEBEPARTNERS_AFFILIATE_ENABLED=true`, Bee osobno). Wtedy: ustaw `publish_at`
i `id` z datą, przenieś plik do `queue/` i dodaj pliki media (R17, K5 z welife-app).
Każdy post ujawnia linki partnerskie i możliwą prowizję.

**6.12.2026:** właściciel napisał, że sklepy są podpięte i mają być widoczne w postach. Od tego dnia opisy rolek-przepisów
mówią ogólnie o produktach sklepów partnerskich na liście (tak jak strona welife.world). Posty wymieniające konkretne sklepy
z tego katalogu nadal czekają, aż wiadomo, które sklepy są włączone na produkcji (nagranie ekranu: `do-odbioru/sklepy/NAGRANIE.md`).

## Wersje angielskie (`en/`), wstrzymane 11.11.2026

Decyzja właściciela: jedno konto = jeden język. Na obecnych kontach (@welife.world na Instagramie i TikToku,
strona WE.LIFE na Facebooku, kanał YouTube) wychodzą tylko treści polskie, 3 dziennie (8:30, 12:30, 18:30).
Po 9 dniach wersje angielskie miały takie same wyniki jak polskie (bliskie zera), a dwa języki na jednym
koncie utrudniają platformie dobranie widowni.

W `en/` leżą angielskie pozycje, które czekały w kolejce (pliki media zostały w `media/`). Wrócą na osobnych
kontach anglojęzycznych, gdy polskie zaczną działać. Wtedy: nowe `publish_at`, przeniesienie do `queue/`.

### Nowy angielski zestaw (15.11.2026): R31–R38

`en/*-r31-en.json` … `en/*-r38-en.json` to angielskie odpowiedniki polskich rolek R31–R38 (kolejka 18–21.11):
nowy, morski wygląd, angielskie ekrany aplikacji, bez słowa „beta”, konto opisane jako bezpłatne. Daty w plikach są
umowne (ten sam dzień co wersja polska, 15:00); przy uruchomieniu angielskiego konta ustaw nowe `publish_at` i `id`.

Starsze pozycje w `en/` (sprzed 15.11) są w starej, zielonej szacie i piszą o wersji beta. Nie publikować ich bez
ponownego renderu i przepisania opisów.

## Zapas z listopada (`zapas-2026-11/`), wstrzymany 23.11.2026

Decyzja właściciela z 23.11: jedna publikacja dziennie zamiast trzech i treść, która jest użyteczna sama w sobie
(przepis, gotowa lista), zamiast rolek pokazujących funkcje aplikacji. Po trzech tygodniach rolki „o funkcjach”
miały na TikToku ok. 250 wyświetleń każda i nie przyniosły obserwujących.

W tym katalogu leżą pozycje zaplanowane wcześniej na 24.11–2.12 (rolki R43–R60, karty C14–C17, quizy K9, K11, K13).
Pliki media zostały w `media/`. Można je przywrócić pojedynczo: nowe `publish_at` i `id`, przeniesienie do `queue/`.

2.12.2026 doszły tu dwie karuzele-quizy, K10 (była na 4.12) i K12 (była na 8.12). Właściciel zgodził się zastąpić je
odcinkami 4 i 5 serii „Rodzinny czat”, bo karuzele wychodzą tylko na Instagram i Facebook, gdzie nie mają odbioru.
