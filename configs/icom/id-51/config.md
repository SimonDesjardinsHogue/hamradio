# Configuration ICOM ID-51 Plus

Le **ID-51 Plus** est le talkie **D-STAR** de référence chez ICOM,
compatible analogique + D-STAR (numérique).

## ⚙️ Spécifications

| Caractéristique | Valeur |
|:----------------|:-------|
| **Bandes** | 144–148 MHz (VHF), 430–450 MHz (UHF) |
| **Modes** | Analogique FM + D-STAR (DV, DD) |
| **Puissance** | 5W max (VHF/UHF) |
| **GPS** | Oui (intégré) |
| **Bluetooth** | Oui (RS-91) |
| **Terminal** | D-STAR (voix + données simultanées) |

## ⚙️ Configuration pour le Québec

### Analogique

| Paramètre | Valeur |
|:----------|:-------|
| **Squelch** | 3–5 |
| **TOT** | 60 secondes |
| **Power** | High (5W) |
| **Step** | 5.00 kHz |

### D-STAR

| Paramètre | Valeur |
|:----------|:-------|
| **URCALL** | CQCQCQ (appel général) |
| **RPT1** | Indicatif du répéteur + G |
| **RPT2** | Indicatif du répéteur |
| **MYCALL** | Ton indicatif |
| **Your Call** | Indicatif de la station appelée (ou CQCQCQ) |

### Exemple pour un répéteur D-STAR

```
URCALL : CQCQCQ
RPT1   : VE2xxx G
RPT2   : VE2xxx
MYCALL : VE2xxx
YOUR   : CQCQCQ
```

> 💡 Le **module suffixe** (A, B, C) indique la bande : A = UHF, B = VHF, C = 1.2 GHz.

## 📡 Réseau D-STAR — Québec

- **DRATS** : Réseau D-STAR francophone
- **REF D-STAR** : Réseau français (connecté via DRATS)
- Les répéteurs D-STAR sont moins nombreux au Québec que les analogiques ou DMR

## 🖥️ Programmation

- Logiciel : **ICOM CS-51** ou **RS-MS3A** (gratuit)
- Câble : USB (micro-USB sur ID-51)
- Guide officiel : https://icom-japan.com

---

*Document mis à jour le 3 décembre 2026*