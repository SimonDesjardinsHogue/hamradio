# Configuration Yaesu FT-70D

Le **FT-70D** est un talkie **C4FM/Fusion** (numérique Yaesu) et analogique.

## ⚙️ Spécifications

| Caractéristique | Valeur |
|:----------------|:-------|
| **Bandes** | 144–148 MHz (VHF), 430–450 MHz (UHF) |
| **Modes** | Analogique FM + C4FM (Fusion) |
| **Puissance VHF** | 5W max |
| **Puissance UHF** | 5W max |
| **GPS** | Oui (intégré) |
| **AMS** | Auto Mode Select (analogique/numérique auto) |
| **Bluetooth** | Optionnel (via adaptateur) |

## ⚙️ Configuration pour le Québec

### Analogique

| Paramètre | Valeur |
|:----------|:-------|
| **Squelch** | 3–5 |
| **TOT** | 60 secondes |
| **Power** | High (5W) |
| **Step VHF** | 5.00 kHz |
| **Step UHF** | 5.00 kHz |

### C4FM/Fusion — WIRES-X

| Paramètre | Valeur |
|:----------|:-------|
| **Mode** | DN (Voice) ou VW (Voice + Data) |
| **AMS** | On (passe auto entre analog et numérique) |
| **DG-ID** | 00 (appel général) ou ID spécifique |
| **WIRES-X** | Configurer avec l'ID du répéteur WIRES-X |

## 📡 Réseau WIRES-X

Pour accéder au réseau Yaesu WIRES-X :
1. Activer le GPS (pour la localisation du répéteur le plus proche)
2. Scanner les répéteurs WIRES-X via la fonction **DX Scan**
3. Se connecter avec le call de l'opérateur

## 🖥️ Programmation

- Logiciel : **Yaesu ADMS-7** (FT-70D) ou via **CHIRP** (Daily Build)
- Câble : USB-C intégré
- Guide officiel : https://yaesu.com

---

*Document mis à jour le 3 décembre 2026*