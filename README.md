# Base64-Encoder/Decoder

Kodiert Text zu Base64 und dekodiert umgekehrt — live, in beide Richtungen,
mit korrekter UTF-8-Behandlung (Umlaute, Emojis etc. funktionieren).

## Features

- Text → Base64 und Base64 → Text, beide Felder live synchron
- Tauschen-Button für die Richtung
- Fehlerbehandlung bei ungültigem Base64

## Tech

Reines HTML, CSS und JavaScript — kein Framework, kein Build-Schritt. Nutzt
`TextEncoder`/`TextDecoder` zusammen mit `btoa`/`atob` für UTF-8-sicheres
Base64.

## Lokal öffnen

`index.html` einfach im Browser öffnen, fertig.
