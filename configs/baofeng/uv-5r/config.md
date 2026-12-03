# Configuration Baofeng UV-5R

Le Baofeng UV-5R est le talkie le plus populaire pour débuter.

## ⚙️ Paramètres recommandés

### Réglages de base

| Paramètre | Valeur recommandée | Notes |
|:----------|:------------------:|:------|
| **VHF Power** | High (≈5W) | Baisse à Low (≈1W) pour usage local |
| **UHF Power** | High (≈4W) | Baisse à Low pour économiser la batterie |
| **Squelch** | 3–5 | 1 = le plus sensible, 9 = le plus strict |
| **Step VHF** | 5.00 kHz | Standard au Canada |
| **Step UHF** | 6.25 kHz | Optionnel (5.00 kHz ou 6.25 kHz) |
| **TOT** (Time-out Timer) | 60 secondes | Évite les transmissions bloquées |
| **Display Mode** | Name | Affiche le nom du canal |
| **Backlight** | Auto | Économise la batterie |
| **Beep** | On ou Off | Désactivable en mode discret |
| **VOX** | Off | Évite les déclenchements intempestifs |
| **Dual Watch** | Off | Utilise la batterie plus vite |

### Réglages avancés (par canal)

| Paramètre | Description |
|:----------|:------------|
| **Frequency** | Fréquence de réception en MHz |
| **TX Frequency** | Fréquence d'émission (si duplex ≠ None) |
| **Tone Mode** | None, Tone, TSQL, DTCS, Cross |
| **Tone (CTCSS)** | Tone à émettre (ex: 103.5 Hz) |
| **ToneSql** | Tone pour squelch récepteur (TSQL) |
| **DTCS Code** | Code numérique pour mode DTCS |
| **Duplex** | None (simplex), + ou - (shift), Off (RX only) |
| **Offset** | Décalage TX/RX en MHz |
| **Mode** | FM (wide, 5 kHz) ou NFM (narrow, 2.5 kHz) |
| **Skip** | S = sauter ce canal en scan |

## 📡 Canal type — Répéteur VE2RMR

```
Frequency : 146.910 MHz
Name      : VE2RMR
Tone Mode : Tone
Tone      : 103.5 Hz
Duplex    : - (minus)
Offset    : 0.600 MHz
Mode      : FM
Power     : High
```

> 💡 Le décalage de -600 kHz signifie que l'input (émission) est à **146.310 MHz**.
> Le UV-5R calcule automatiquement la fréquence TX quand Duplex et Offset sont configurés.

## 🎛️ Branchements (jacks)

| Jack | Usage |
|:----:|:------|
| **3.5 mm** (TRS) | Audio + RX |
| **2.5 mm** (TRS) | TX (PTT) + données |

Le câble de programmation combine les deux jacks vers USB.

## 🖥️ Programmation avec CHIRP

Voir le [Guide CHIRP](../../site/chirp/index.html) complet.

### Résumé

1. Télécharge **CHIRP Daily Build** sur https://chirpmyradio.com
2. Branche le câble (attention aux drivers Prolific !)
3. **Radio → Download From Radio** → Baofeng → UV-5R
4. Modifie les canaux ou importe un CSV
5. **Radio → Upload To Radio**
6. Redémarre le UV-5R

### Problèmes courants

| Erreur | Solution |
|:-------|:---------|
| **Radio Did Not Respond** | Câble mal enfoncé, batterie faible |
| **Could not open Com Port** | Débranche/rebranche le câble USB |
| **Run-time error 8020** | Driver Prolific trop récent → rétrograde à v3.2.0.0 |
| **Fail Connect** | Canal occupé → canal vide ou enlever l'antenne |

## 🔋 Accessoires recommandés

| Accessoire | Utilité |
|:-----------|:--------|
| **Batterie 3800 mAh** | Autonomie ×2 par rapport à la batterie d'origine |
| **Antenne Nagoya NA-771** | Meilleur gain que l'antenne d'origine |
| **Câble programming FTDI** | Évite les problèmes de drivers Prolific |
| **Chargeur de bureau** | Charge plus rapide que le chargeur mural |
| **Kit main-libres (earpiece)** | Utile en déplacement |

---

*Document mis à jour le 3 décembre 2026*

Sources : CHIRP Wiki, Miklor, expérience personnelle