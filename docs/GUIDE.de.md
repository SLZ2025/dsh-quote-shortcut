# Ausgewählten Text per Tastenkürzel zitieren

Ausgewählten Antworttext in **DeepSeek Harness** mit einem Tastenkürzel zitieren.

DeepSeek Harness bietet bereits eine native Zitat-Aktion, wenn Sie Text in einer Antwort
markieren. Dieses Plugin legt diese Aktion auf die Tastatur: Text markieren, `Alt+R`
drücken, und die Auswahl wird als Markdown-Zitat in das aktive Eingabefeld eingefügt.
Kopieren, Einfügen oder erneutes Tippen ist nicht nötig.

## Voraussetzungen

- DeepSeek Harness mit Web-Client (die Desktop-App ist enthalten).
- Deklarierte Kompatibilität mit DSH `^0.3.0-rc.5 || ^0.4.0-rc.1`.

## Installation

1. Öffnen Sie in DeepSeek Harness die Seite **Plugins**.
2. Installieren Sie das Bundle `dsh-quote-shortcut@0.2.0`.
3. Ist die Client-Hälfte nicht sofort aktiv, **laden Sie die Seite einmal neu**.

Für die lokale Entwicklung übergeben Sie dem Installationsprogramm den absoluten Pfad
dieses Verzeichnisses anstelle des npm-Paketnamens.

## Verwendung

1. Markieren Sie Text in einer Antwort, damit die native Zitat-Aktion verfügbar ist.
2. Drücken Sie in DeepSeek Harness Desktop unter Windows, macOS oder Linux `Alt+R`.
3. Der markierte Text wird als Markdown-Zitat in das aktive Eingabefeld eingefügt.

In einem browserbasierten Web-Profil gibt es keine Standardbelegung; legen Sie sie in den
Einstellungen fest. Ohne nutzbare Textauswahl oder bei geöffnetem Modal wird das Kürzel
nicht abgefangen, und andere Aktionen funktionieren weiter.

## Tastenkürzel ändern

Öffnen Sie **Einstellungen → Tastaturkürzel** (unter Windows `Ctrl+/`), suchen Sie nach
`引用选中文本`, `quote` oder `quote selection`, wählen Sie den Befehl und nehmen Sie die
gewünschte Tastenkombination auf. Dort können Sie die Belegung auch entfernen oder den
Standard wiederherstellen.

Die Befehlsbezeichnung lautet derzeit in jeder UI-Sprache `引用选中文本`; die englischen
Aliase bleiben durchsuchbar.

## Gut zu wissen

- **Nativ statt nachgebildet.** Das Plugin ruft die eigene Zitat-Aktion von DSH und den
  Einfügepfad des Eingabefelds auf. Es interpretiert kein Markdown, ändert nicht das DOM des
  Eingabefelds und greift nicht auf die Zwischenablage zu.
- **Auswahlabhängig.** Ist die Auswahl verschwunden oder lehnt das Eingabefeld das Zitat ab,
  wird nichts eingefügt und die Auswahl bleibt erhalten.
- **Nur im Client und eigenständig.** Keine Host-Routen, zusätzlichen Abhängigkeiten,
  Netzwerkanfragen, Telemetrie oder dauerhafte Speicherung.
- **Unter Windows Desktop geprüft.** Die Standardbelegungen für macOS und Linux nutzen
  dieselben öffentlichen APIs, wurden auf diesen Systemen aber nicht separat getestet.

Hinweise zur Registrierung des Kürzels, zur unsichtbaren Auswahlbrücke und zum Lebenszyklus
finden Sie in den
[technischen Details](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/docs/DETAIL.md)
und im [englischen README](https://github.com/SLZ2025/dsh-quote-shortcut/blob/main/README.md).
