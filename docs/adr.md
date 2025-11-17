# Architecture Decision Records (ADR)

## ADR-001: Logika Biznesowa Weryfikacji Interakcji

**Status:** Zaakceptowane

**Kontekst:**
Rozumiem cel logiki biznesowej. Przeważnie miejsce na takie sprawdzenia to backend. Jeśli z jakichś powodów musi to być frontend, warto pomyśleć nad optymalizacją.

**Decyzja:**
Implementacja logiki weryfikacji interakcji po stronie frontendu z mechanizmem lazy loading reguł.

**Uzasadnienie:**
- Brak wymagań dotyczących implementacji backendowej
- Możliwość szybkiego prototypowania i testowania
- Wszystkie dane są dostępne lokalnie przez json-server

**Konsekwencje:**
- ⚠️ W wersji produkcyjnej należałoby:
  - Przenieść logikę na backend
  - Dodać cache'owanie wyników
  - Rozważyć Web Workers dla ciężkich obliczeń przy dużej skali danych
  - Implementować rate limiting

---

## ADR-002: Lazy Loading Reguł Interakcji

**Status:** Zaakceptowane

**Kontekst:**
Reguły interakcji są pobierane tylko wtedy, gdy użytkownik rozpocznie interakcję z koszykiem.

**Decyzja:**
Rozpoczęcie pobierania reguł dopiero w momencie, gdy użytkownik zacznie cokolwiek robić z koszykiem.

**Uzasadnienie:**
- Nie obciążamy aplikacji na początku
- Lepsze initial load time
- Reguły są potrzebne tylko gdy użytkownik aktywnie używa koszyka

**Implementacja:**
```typescript
// useDetectedInteractions.ts:27
if (basketIds.size > 0 && allRules === null && !isLoading) {
  loadRules();
}
```

**Konsekwencje:**
- ✅ Lepsza wydajność przy starcie aplikacji
- ⚠️ Na tę skalę to over-engineering, ale pokazuje świadomość optymalizacji przy większej skali

---

## ADR-003: Single Endpoint dla Reguł Interakcji

**Status:** Zaakceptowane z zastrzeżeniami

**Kontekst:**
Kluczowa logika biznesowa opiera się na jednym endpoincie `/interakcje`.

**Decyzja:**
Wykorzystanie pojedynczego endpointu bez redundancji.

**Ryzyka:**
- Single Point of Failure - jeśli endpoint padnie, główna funkcjonalność aplikacji nie działa
- Brak cache'owania może prowadzić do niepotrzebnych requestów

**Rekomendacje dla produkcji:**
1. **Cache'owanie:** Dodać cache'owanie ostatnich wyników
2. **Fallback:** Zapasowy endpoint w razie awarii głównego
3. **Monitoring:** Szczególnie ważne, jeśli to główna funkcja, na której aplikacja zarabia
4. **Rate Limiting:** Ochrona przed nadmiernym użyciem

---

## ADR-004: Brak Systemu Tłumaczeń (i18n)

**Status:** Tymczasowe rozwiązanie

**Kontekst:**
Polskie napisy są zahardkodowane w komponetach.

**Decyzja:**
Brak implementacji systemu tłumaczeń ze względu na brak wytycznych.

**Obecna implementacja:**
- Wszystkie teksty po polsku bezpośrednio w JSX
- Brak przygotowania pod wielojęzyczność

**Rekomendacje:**
Nawet jeśli nie ma wymagań dot. tłumaczeń, warto:
1. Przenieść teksty do osobnych plików JSON
2. Utworzyć strukturę pod przyszłe i18n (np. `pl.json`, `en.json`)
3. Używać biblioteki typu `react-i18next` lub prostego własnego rozwiązania

**Przykład:**
```typescript
// Zamiast:
<h1>Koszyk Leków</h1>

// Lepiej:
<h1>{t('basket.title')}</h1>
```

---

## ADR-005: Brak Synchronizacji Backend ↔ Frontend

**Status:** Zaakceptowane (na razie)

**Kontekst:**
Brak synchronizacji stanu między BE a FE. Dokumentacja i struktura endpointa nie wskazywała na taką potrzebę.

**Decyzja:**
Brak mechanizmu synchronizacji w czasie rzeczywistym.

**Uwagi:**
- ✅ Mam to na uwadze przy dalszym rozwoju
- Obecna architektura zakłada, że dane z API są źródłem prawdy
- Koszyk jest przechowywany tylko lokalnie (localStorage)

**Potencjalne rozszerzenia:**
- WebSocket dla real-time updates
- Polling dla okresowej synchronizacji
- Optimistic UI updates z rollback mechanizmem

---

## ADR-006: Strategia Offline-First

**Status:** Odrzucone (na razie)

**Kontekst:**
Na daną chwilę aplikacja blokuje się, jeśli json-server nie działa.

**Decyzja:**
Brak implementacji trybu offline. Aplikacja wymaga działającego API.

**Uzasadnienie:**
- Nie mamy nic zaimplementowanego co działa offline
- Wyświetlanie pustych divów mija się z celem
- Lepiej pokazać problem użytkownikowi jasno i wyraźnie

**Implementacja:**
```typescript
// ErrorDisplay pokazuje komunikat, gdy API nie odpowiada
<RouteErrorBoundary /> // Obsługuje błędy na poziomie routingu
```

**Przyszłe rozszerzenia:**
W przypadku wprowadzenia cache'u lub Service Workers:
- Pokazać widok offline z ostatnio cache'owanymi danymi
- Informacja o braku połączenia z API
- Możliwość pracy w trybie read-only na cache'owanych danych

---

## Podsumowanie

### Decyzje akceptowalne w obecnej skali:
- ✅ Logika na frontendzie
- ✅ Lazy loading reguł
- ✅ Brak synchronizacji real-time
- ✅ Brak trybu offline

### Wymaga uwagi przy skalowaniu:
- ⚠️ Single endpoint - dodać redundancję
- ⚠️ Brak i18n - przygotować strukturę
- ⚠️ Brak cache'owania - dodać strategię cache'owania
- ⚠️ Blokowanie przy braku API - rozważyć offline mode

### Priorytety na najbliższy czas:
1. Implementacja cache'owania reguł interakcji
2. Przygotowanie struktury pod i18n
3. Dodanie lepszej obsługi błędów API
