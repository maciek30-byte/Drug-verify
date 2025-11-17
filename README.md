# Drugs Interaction Verifier

Aplikacja webowa do weryfikacji interakcji między lekami. Pozwala użytkownikom dodawać leki do koszyka i sprawdzać potencjalne niebezpieczne interakcje między nimi.

## Funkcjonalności

- Przeglądanie listy dostępnych leków
- Dodawanie leków do koszyka
- Automatyczne wykrywanie interakcji między lekami
- System ostrzeżeń o potencjalnych zagrożeniach (poziomy: wysoki, średni)
- Wyszukiwanie leków po nazwie
- Szczegółowe informacje o każdym leku

## Technologie

- **React 19** + TypeScript
- **Vite** - narzędzie do budowania
- **Tailwind CSS** - stylowanie
- **React Router** - routing
- **Vitest** - testy jednostkowe
- **json-server** - mock API

## Instalacja i uruchomienie

```bash
# Zainstaluj zależności
npm install

# Uruchom aplikację w trybie deweloperskim
npm run dev

# W osobnym terminalu uruchom mock API
npm run mock-api
```

## Dostępne skrypty

```bash
npm run dev          # Uruchom aplikację (dev)
npm run build        # Zbuduj aplikację
npm run preview      # Podgląd produkcyjnej wersji
npm run lint         # Sprawdź kod
npm run test         # Uruchom testy
npm run test:ui      # Uruchom testy z interfejsem UI
npm run test:coverage # Raport pokrycia testami
npm run mock-api     # Uruchom mock API na porcie 3001
```

## Architektura

Projekt wykorzystuje architekturę opartą na domenach:
- `Domains/Drugs` - zarządzanie lekami
- `Domains/Basket` - koszyk i wykrywanie interakcji
- `shared` - współdzielone komponenty, hooki i narzędzia

## Licencja

Private project
