# Decyzje Techniczne

## Wybór Technologii

### 1. Stan Aplikacji - Context API
**Decyzja:** Użycie React Context API do zarządzania stanem aplikacji.

**Uzasadnienie:**
- Zgodnie z zaleceniami React dla aplikacji średniej skali
- Wystarczające dla aktualnych wymagań projektu
- Brak konieczności wprowadzania dodatkowych zależności (Redux, Zustand)

**Uwagi:**
- W przypadku większej skali aplikacji, gimnastykowanie z Contextem aby nie powodować re-renders mogłoby być uciążliwe
- Przy rozbudowie warto rozważyć przejście na bardziej zaawansowane rozwiązanie (Redux Toolkit, Zustand)

### 2. Routing - React Router v7 (DATA API)
**Decyzja:** React Router w wersji 7 z wykorzystaniem Data API.

**Uzasadnienie:**
- Zgodnie z aktualnymi zaleceniami dla React Router
- Wsparcie dla data loaders i actions
- Layout jest osadzony jako parent route, wykorzystując nested routing (best practice w React Router v6+)
- Nowoczesny pattern ładowania danych na poziomie routingu

### 3. Stylowanie - Tailwind CSS
**Decyzja:** Tailwind CSS jako główny framework do stylowania.

**Uzasadnienie:**
- Bardzo szybki w użyciu (utility-first approach)
- Lekki - nieużywane klasy są usuwane w procesie budowania
- Popularny i dobrze wspierany przez community
- Doskonała dokumentacja
- Łatwa integracja z Vite

**Kompromisy:**
- Ze względu na ograniczenia czasowe, style są proste i podstawowe
- W produkcyjnej wersji warto by rozbudować design system

### 4. Fetching Danych - Natywny Fetch API
**Decyzja:** Klasyczny Fetch z prostym wrapperem zamiast bibliotek typu Axios czy React Query.

**Uzasadnienie:**
- Niska złożoność pobierania danych w aplikacji
- Brak potrzeby zaawansowanych features (interceptory, automatyczne retry, etc.)
- Mniejszy bundle size

**Uwagi:**
- W aplikacji produkcyjnej warto rozważyć:
  - Axios (dla lepszej obsługi błędów, interceptorów)
  - React Query / RTK Query (dla cache'owania, synchronizacji)
  - Więcej przypadków edge'owych w wrapper'ze

### 5. Mapowanie Nazewnictwa
**Decyzja:** Przemapowanie polskich nazw z API na angielskie w kodzie.

**Uzasadnienie:**
- Lepsze dopasowanie do standardów kodowania w JavaScript/TypeScript
- Łatwiejsza praca dla międzynarodowych zespołów
- Spójność z konwencją nazewnictwa

**Status:**
- ✅ Przemapowane najczęściej używane pola
- ⚠️ Niektóre pola pozostały po polsku (np. "poziom" zamiast "level") ze względu na czas

### 6. Testowanie - Vitest + Testing Library
**Decyzja:** Vitest jako test runner z React Testing Library.

**Uzasadnienie:**
- Vitest - bardzo szybki, natywnie wspiera Vite
- React Testing Library - zgodnie z best practices testowania React
- Lepsze DX niż Jest w projektach Vite

## Struktura Projektu

**Decyzja:** Architektura oparta na domenach (Domain-Driven Design lite).

**Struktura:**
```
src/
├── Domains/
│   ├── Drugs/       # Domena leków
│   ├── Basket/      # Domena koszyka i interakcji
└── shared/          # Współdzielone komponenty, hooki, utils
```

**Uzasadnienie:**
- Łatwiejsza nawigacja w kodzie
- Klarowny podział odpowiedzialności
- Skalowalność - łatwo dodawać nowe domeny
- Współdzielone elementy w `shared` zapobiegają duplikacji

## Co można poprawić

### Krótkoterminowo:
- ✨ Zwiększenie reużywalności niektórych komponentów
- 🎨 Poprawa stylów i design systemu (obecnie bardzo podstawowe ze względu na czas)
- 🌍 Dodanie pełnego mapowania angielskich nazw

### Długoterminowo:
- Rozważenie bardziej zaawansowanego rozwiązania do zarządzania stanem przy rozbudowie
- Wprowadzenie React Query dla lepszego cache'owania danych
- Rozbudowa systemu testów (więcej integration tests)
- Implementacja CI/CD pipeline
