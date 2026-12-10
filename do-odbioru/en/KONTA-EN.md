# Konta EN: co założyć i jak podłączyć (do zrobienia przez właściciela)

Stan 10.12.2026. Zasada właściciela z 11.11: jedno konto = jeden język. Rolki po angielsku idą tylko na osobne konta EN, polskie konta zostają po polsku.

Ja nie zakładam kont, nie loguję się na nie i nie widzę haseł ani kluczy. Identyfikatory kont trafiają tylko do sekretów GitHub repozytorium `welife-social`, nigdy do czatu.

## 1. Instagram EN

1. W aplikacji Instagram: profil → przełącz konto → „Dodaj konto” → „Utwórz nowe konto”. Proponowana nazwa: `welife.world.en` (gdy zajęta: `welife.en`).
2. Ustawienia → „Typ konta i narzędzia” → „Przełącz na konto profesjonalne” → **Twórca** albo **Firma**, kategoria np. „Aplikacja”.
3. Bio (po angielsku, do 150 znaków):
   ```
   Meal plan + shopping list that builds itself, with products from partner stores in Poland. In English. Free, no subscription.
   ```
4. Link w bio:
   ```
   https://welife.world/en?utm_source=instagram&utm_medium=social&utm_campaign=bio-en
   ```
5. Połącz konto z tą samą stroną na Facebooku co konto polskie albo z nową stroną „WE.LIFE (English)”. Publikacja przez Graph API wymaga konta profesjonalnego połączonego ze stroną.

## 2. TikTok EN

1. W aplikacji TikTok: profil → nazwa konta u góry → „Dodaj konto”. Nazwa: `welife.world.en`.
2. Ustawienia → Konto → „Przełącz na konto firmowe” (albo zostaw konto osobiste, jeśli Zernio wymaga tego przy podłączaniu).
3. Bio: to samo co na Instagramie. Link (gdy TikTok pozwoli na link w bio):
   ```
   https://welife.world/en?utm_source=tiktok&utm_medium=social&utm_campaign=bio-en
   ```
4. Język aplikacji na tym koncie ustaw na angielski. Pierwsze filmy trafiają wtedy częściej do widzów anglojęzycznych.

## 3. YouTube

Osobny kanał nie jest potrzebny na start. Wystarczą angielskie tytuły i opisy do opublikowanych Shortów (`YOUTUBE-EN.md`). Wrócimy do kanału EN, jeśli test się sprawdzi.

## 4. Podłączenie w Zernio i sekrety

1. W panelu Zernio dodaj konta EN (TikTok, opcjonalnie Instagram) do tego samego profilu co polskie.
2. Skopiuj identyfikatory kont z Zernio i dodaj je jako sekrety repozytorium `welife-social` (GitHub → Settings → Secrets and variables → Actions → New repository secret):
   - `ZERNIO_TIKTOK_EN_ACCOUNT_ID`
   - `IG_EN_USER_ID` (jeśli Instagram EN idzie przez Graph API, jak polski)
3. Napisz mi tylko „konta EN podłączone”, bez wartości. Wtedy:
   - dopiszę w publikatorze pole `"account": "en"` w kolejce,
   - wstawię E01–E03 do kolejki (propozycja: 4 rolki EN tygodniowo, 18:00),
   - sprawdzę pierwszą publikację.

## 5. Ręcznie, bez automatów

Właściciel może jednorazowo, ręcznie dodać link do strony `/en` w grupach dla obcokrajowców w Polsce (np. grupy expatów w Warszawie i Krakowie, r/poland, r/warsaw, r/krakow), zgodnie z regulaminem każdej grupy. Projekty wpisów przygotuję osobno. Bez botów, bez automatycznych komentarzy i obserwowania.

## Miernik testu (2 tygodnie)

- Mediana wyświetleń rolek EN na TikToku ≥ 263 (mediana polskich rolek z przepisami).
- Co najmniej jedna rejestracja z linku `utm_campaign=bio-en` albo `shorts-en`.
