---
name: ux-copy
description: Texte in der Oberfläche schreiben oder prüfen — Knöpfe, Fehlermeldungen, leere Zustände, Bestätigungen, Onboarding, auf Deutsch. Verwenden bei „Text für“, „was soll auf dem Knopf stehen“, „Fehlermeldung formulieren“, beim Benennen von Aktionen und beim Prüfen der Texte vor der Präsentation.
argument-hint: "<Kontext oder zu prüfender Text>"
---

# Texte in der Oberfläche

Angepasste Fassung von `ux-copy` aus `anthropics/knowledge-work-plugins` (Apache-2.0, siehe `LICENSE`). Geändert: auf Deutsch, Regeln für deutsche Oberflächen ergänzt, Connector-Abschnitte und Ausgabeformat für Alternativen-Tabellen entfernt.

Kontext: $ARGUMENTS

## Grundsätze

1. **Klar:** genau sagen, was gemeint ist. Keine Fachsprache des Systems.
2. **Knapp:** so wenige Wörter wie möglich, ohne Bedeutung zu verlieren.
3. **Einheitlich:** dieselbe Sache heißt überall gleich. Die Aktion behält ihren Namen durch den ganzen Ablauf: Knopf „Termin buchen“, Bestätigung „Termin gebucht“.
4. **Nützlich:** jedes Wort hilft beim nächsten Schritt.
5. **Menschlich:** wie eine hilfsbereite Person, nicht wie ein Formular.

## Muster

**Knöpfe und Links.** Verb plus Gegenstand: „Angebot anfordern“, „Änderungen speichern“. Nie „OK“, „Weiter“, „Absenden“, wenn es genauer geht. Der Knopf sagt, was danach passiert ist.

**Fehlermeldungen.** Was ist passiert, warum, wie geht es weiter. „Die Zahlung wurde abgelehnt. Ihre Bank hat die Karte nicht freigegeben. Versuchen Sie eine andere Karte oder wenden Sie sich an Ihre Bank.“ Keine Schuldzuweisung, keine Codes, keine Entschuldigungsfloskel.

**Leere Zustände.** Was hier stehen wird, warum es leer ist, wie man anfängt. „Noch keine Aufträge. Legen Sie den ersten Auftrag an, dann erscheint er hier.“ Dazu die passende Aktion als Knopf.

**Bestätigungen.** Die Handlung nennen: „3 Dateien löschen?“ statt „Sind Sie sicher?“. Folge nennen: „Das lässt sich nicht rückgängig machen.“ Knöpfe mit der Handlung beschriften: „Dateien löschen“ und „Behalten“.

**Erfolg.** Sagen, was jetzt gilt, und was als Nächstes kommt: „Termin gebucht. Sie bekommen eine Bestätigung per E-Mail.“

**Laden.** Erwartung setzen: „Angebote werden geladen …“. Bei längerem Warten sagen, was passiert.

**Onboarding.** Ein Gedanke pro Schritt. Nutzen vor Funktion.

**Hilfetexte.** Nur, wenn sie eine echte Frage beantworten. Nie das Label wiederholen.

## Deutsche Oberflächen

- **Anrede festlegen und durchhalten.** „Sie“ für Behörden, Finanzen, Gesundheit, B2B im Mittelstand, ältere Zielgruppen. „du“ für Consumer-Apps, junge Zielgruppen, interne Team-Werkzeuge. Im Zweifel folgt die Wahl der Person aus dem Brief.
- **Satzschreibung.** „Neuen Auftrag anlegen“, nicht „Neuen Auftrag Anlegen“ und nicht in Großbuchstaben.
- **Infinitiv oder Imperativ, nicht mischen.** Knöpfe im Infinitiv („Speichern“, „Termin buchen“), Anleitungen im Imperativ mit Anrede („Wählen Sie einen Tag“).
- **Neutral formulieren statt gendern, wo es geht:** „Team“, „Kundschaft“, „Ansprechperson“, „alle, die …“. Sonst eine Form einheitlich verwenden.
- **Komposita kürzen.** „Rechnung senden“ statt „Rechnungsversand durchführen“. Verben statt Substantivierungen.
- **Deutsche Texte sind rund 30 % länger als englische.** Knöpfe und Tabs daraufhin prüfen, nichts abschneiden.
- **Formate:** Datum `07.12.2026` oder „Montag, 7. Dezember“, Uhrzeit `15:30 Uhr`, Geld `1.234,50 €` mit geschütztem Leerzeichen, Dezimalkomma. Im Code über `fmt` aus `@/lib/utils`.
- **Zeichen:** „deutsche Anführungszeichen“, Auslassungspunkte als ein Zeichen (…), Gedankenstrich mit Leerzeichen (–), echte Umlaute und ß.
- **Keine Anglizismen ohne Not:** „Anmelden“ statt „Einloggen“, „Einstellungen“ statt „Settings“, „Herunterladen“ statt „Downloaden“. Etablierte Begriffe wie „E-Mail“, „App“, „Dashboard“ sind in Ordnung.

## Ton nach Lage

- Erfolg: erfreut, ohne Überschwang.
- Fehler: ruhig, lösungsorientiert.
- Warnung: deutlich, mit Handlungsoption.
- Neutral: sachlich, kurz.

## Prüfung vor der Präsentation

Alle sichtbaren Texte des Kernablaufs einmal hintereinander lesen (Screenshots genügen): Heißt alles gleich? Stimmt die Anrede überall? Sagt jeder Knopf, was passiert? Steht irgendwo noch ein Platzhalter oder englischer Rest?
