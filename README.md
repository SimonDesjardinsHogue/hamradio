# HamRadio — Baofeng UV-5R

## Frequences Mauricie / Trois-Rivières (Québec, Canada)

### 📑 Table des matières

1. [Répéteurs Mauricie / Trois-Rivières](#-répéteurs--mauricie--trois-rivières)
2. [Fréquences Simplex](#-fréquences-simplex-talk-around)
3. [Météo (Weatheradio Canada)](#-météo-environnement-canada--weatheradio)
4. [Fichier CSV pour CHIRP](#-fichier-csv-pour-chirp)
5. [Certificats d'opérateur radioamateur](#-certificats-dopérateur-radioamateur-canada)
6. [Radios numériques](#-radios-numériques)
7. [Ressources et liens](#-ressources-et-liens)
8. [Fréquences par région](#-fréquences-par-région)
9. [Configurations par modèle](#-configurations-par-modèle-de-radio)

---

## 🏙️ Répéteurs — Mauricie / Trois-Rivières

| Fréquence (MHz) | Indicatif | Lieu | Décalage | Tone (CTCSS) | Description |
|:---------------:|:---------:|:----:|:--------:|:------------:|:-----------:|
| **146.910** | VE2RMR | Trois-Rivières | -600 kHz | 103.5 Hz | Répéteur principal — Réseau Mauricien des Radioamateurs |
| **443.200** | VE2RMR | Trois-Rivières | +5 MHz | 103.5 Hz | Répéteur UHF |
| **146.700** | VE2RTR | Trois-Rivières | -600 kHz | 103.5 Hz | Répéteur VHF |
| **444.700** | VE2RST | Trois-Rivières | +5 MHz | 103.5 Hz | Répéteur UHF |
| **147.315** | VE2RIG | Louiseville | +600 kHz | 103.5 Hz | Répéteur VHF |
| **147.030** | VE2RCK | Shawinigan | +600 kHz | 103.5 Hz | Répéteur VHF |
| **146.865** | VE2RCL | La Tuque | -600 kHz | 103.5 Hz | Répéteur VHF |
| **146.805** | VE2RDA | Drummondville | -600 kHz | 103.5 Hz | Répéteur VHF |
| **146.775** | VE2RVA | Victoriaville | -600 kHz | 103.5 Hz | Répéteur VHF |

> **Notes sur les répéteurs :**
> - **Décalage (Offset)** : -600 kHz signifie que ton émission (input) est à *fréquence - 0.6 MHz*. Ton Baofeng UV-5R gère ça automatiquement quand tu configures le décalage (RPTR dans CHIRP).
> - **Tone CTCSS 103.5 Hz** : Très commun au Québec (appelé « code C2 » sur certaines anciennes table). La plupart des répéteurs de la région utilisent **103.5 Hz**.

---

## 📻 Fréquences Simplex (Talk-Around)

| Fréquence (MHz) | Usage |
|:---------------:|:-----:|
| **146.520** | National simplex — appel (2m) |
| **446.000** | National simplex — appel (70cm) |
| **147.420** | Simplex local |
| **147.540** | Simplex local |
| **147.570** | Simplex local |

---

## 🌤️ Météo (Environnement Canada — Weatheradio)

| Fréquence (MHz) | Station |
|:---------------:|:-------:|
| **162.400** | Canal 1 — Possible à Trois-Rivières |
| **162.425** | Canal 2 |
| **162.450** | Canal 3 |
| **162.475** | Canal 4 — Possible à Trois-Rivières |
| **162.500** | Canal 5 |
| **162.525** | Canal 6 |
| **162.550** | Canal 7 |

> À Trois-Rivières, la station météo la plus susceptible d'être reçue est sur **162.400 MHz** (environnement Canada, secteur centre-du-Québec). Essaye aussi **162.475 MHz**.

---

## 🛠️ Fichier CSV pour CHIRP

Un fichier **`frequences_mauricie.csv`** est inclus dans ce dossier. Tu peux l'importer directement dans **CHIRP** (logiciel gratuit de programmation radio) :

1. Télécharge CHIRP : https://chirp.danplanet.com
2. Branche ton Baofeng UV-5R avec le câble de programmation
3. Dans CHIRP : **File > Open** → sélectionne `frequences_mauricie.csv`
4. **Upload to Radio** pour transférer vers le UV-5R

### CHIRP — Configuration par défaut suggérée

| Paramètre | Valeur |
|:----------|:------:|
| VHF Power | High (5W) |
| UHF Power | High (4W) |
| Squelch | 3-5 |
| Step | 5.00 kHz (VHF), 6.25 kHz (UHF — optionnel) |
| Display Mode | Name |
| Time-out Timer (TOT) | 60 sec |

---

## 🌐 Site web / Blogue HamRadio Québec

Un site web statique complet a été créé dans le dossier `site/`. Tu peux l'ouvrir localement ou le déployer sur GitHub Pages / Netlify.

### 📁 Structure du site

```
site/
├── index.html                 ← Page d'accueil
├── blog/
│   ├── index.html             ← Liste des articles (généré automatiquement)
│   ├── blog.csv               ← Métadonnées des articles
│   └── posts/                 ← 5 articles de blogue
├── repetiteurs/index.html     ← Répéteurs Mauricie / Trois-Rivières
├── certificats/index.html     ← Certificats ISDE
├── numerique/index.html       ← Radios numériques
├── chirp/index.html           ← Guide CHIRP Baofeng UV-5R
├── ressources/index.html      ← Liens, clubs, organismes
├── apropos/index.html         ← À propos
├── css/style.css              ← Feuille de style
└── js/main.js                 ← JavaScript (menu mobile)
```

### 📝 Blogue — 5 articles

| Article | Sujet |
|:--------|:------|
| `bienvenue-hamradio.html` | Présentation du site et de la radioamateur en Mauricie |
| `programmer-baofeng-chirp.html` | Guide CHIRP pas-à-pas pour le Baofeng UV-5R |
| `repeuteurs-mauricie.html` | Les répéteurs de la Mauricie |
| `certificat-radioamateur-canada.html` | Obtenir son certificat ISDE |
| `radios-numeriques-quebec.html` | Introduction aux modes numériques |

### 🛠️ Générateur de blogue

Un script Python (`scripts/generer-blog.py`) génère la page `blog/index.html` à partir du fichier `blog/blog.csv`. Pour ajouter un article :

1. Crée le fichier HTML dans `blog/posts/`
2. Ajoute une ligne dans `blog/blog.csv` (path, date, titre, extrait, tags)
3. Exécute `python scripts/generer-blog.py`

### 🚀 Déploiement

| Plateforme | Commande / Action |
|:-----------|:------------------|
| **GitHub Pages** | Push le dossier `site/` vers la branche `gh-pages` |
| **Netlify** | Glisse-déposer le dossier `site/` |
| **Local** | Ouvre `site/index.html` dans un navigateur |

---

## 📡 Fréquences par région

Le dossier `frequences/` contient des fiches détaillées par région, en Markdown (.md) et CSV (compatible CHIRP).

```
frequences/
├── canada/
│   ├── meteo.md          ← Météo Canada (Weatheradio) — 7 canaux
│   ├── simplex.md        ← Fréquences simplex nationales
│   └── urgences.md       ← Urgences, détresse, ARES/Canwarn
├── quebec/
│   ├── repetiteurs.csv   ← Répertoire des répéteurs Québec
│   └── repetiteurs.md    ← Détails, clubs, tones standard
├── mauricie/
│   ├── repetiteurs.csv   ← CSV CHIRP Mauricie
│   └── repetiteurs.md    ← Répéteurs VHF/UHF, simplex local, météo
└── trois-rivieres/
    ├── repetiteurs.csv   ← CSV CHIRP Trois-Rivières
    └── repetiteurs.md    ← Répéteurs locaux + clubs VE2MO
```

### 📋 Contenu des fichiers

| Région | Couvre |
|:-------|:-------|
| **Canada** | Urgences (121.5, 156.8, 406 MHz), météo (162.400-550 MHz), simplex national (146.520, 446.000) |
| **Québec** | Répéteurs principaux (VE2RMR, VE2RST, VE2RVA), tone standard 103.5 Hz, clubs |
| **Mauricie** | 9 répéteurs (VE2RMR, VE2RTR, VE2RIG, VE2RCK…), simplex local, météo |
| **Trois-Rivières** | 4 répéteurs locaux + 5 à proximité, 3 canaux simplex, club VE2MO |

> 💡 Les fichiers **.csv** sont au format compatible **CHIRP** :
> copie-les dans CHIRP via *File → Open*, édite, puis *Upload To Radio*.

---

## 🛠️ Configurations par modèle de radio

Le dossier `configs/` contient des guides de configuration pour différents modèles de radios.

```
configs/
├── baofeng/
│   └── uv-5r/
│       └── config.md     ← Guide complet UV-5R (CHIRP, réglages, accessoires)
├── anytone/
│   └── at-d878uv/
│       └── config.md     ← Guide DMR + analogique (TG Québec, BrandMeister)
├── yaesu/
│   ├── ft-70d/
│   │   └── config.md     ← Guide C4FM/Fusion + WIRES-X
│   └── ft-5d/
│       └── config.md     ← Guide FT-5D (écran tactile, Bluetooth)
└── icom/
    └── id-51/
        └── config.md     ← Guide D-STAR (URCALL, RPT, MYCALL)
```

### 📋 Modèles supportés

| Modèle | Mode | Config. incluse |
|:-------|:----:|:----------------|
| **Baofeng UV-5R** | Analogique | CHIRP, réglages, décalages, tones, dépannage, accessoires |
| **AnyTone AT-D878UV** | DMR + Analogique | DMR BrandMeister, TG Québec 302, Color Code 1 |
| **Yaesu FT-70D** | C4FM/Fusion + Analogique | WIRES-X, AMS, DG-ID |
| **Yaesu FT-5D** | C4FM/Fusion + Analogique | Réf. FT-70D, spécificités FT-5D |
| **ICOM ID-51 Plus** | D-STAR + Analogique | URCALL CQCQCQ, RPT1/RPT2, module A/B/C |

> 💡 Chaque guide inclut : spécifications, réglages recommandés pour le Québec,
> exemple de configuration, et liens vers les ressources officielles.

---

## 🎓 Certificats d'opérateur radioamateur (Canada)

Au Canada, les radioamateurs sont régis par **Innovation, Sciences et Développement économique Canada (ISDE)**. Il existe trois niveaux de certification :

### Compétence de base (Basic)

Le premier niveau, obligatoire pour tout radioamateur. Permet d'opérer sur **toutes les bandes** (HF, VHF, UHF).

**Privilèges :**
- Toutes les bandes (160m à 23cm)
- Puissance max : 250 W (HF) / selon la bande
- Accès aux répéteurs et modes numériques

**Préparation (disponible chez VE2GCF) :**
| Ressource | Format | Prix |
|:----------|:------:|:----:|
| Cours vidéo (2h30) — notions importantes | USB / WEB | 25-28$ |
| Manuel « À la découverte de la radioamateur » 2026 | Papier / ePUB | 23-26$ |
| Manuel « À la découverte de l'électronique » 2026 | Papier / ePUB | 25-28$ |
| Banque de questions officielle | USB / WEB | 25-28$ |

### Compétence supérieure (Advanced)

**Privilèges supplémentaires :**
- Puissance max augmentée (jusqu'à 1600 W sur certaines bandes HF)
- Construction et modification d'émetteurs permis
- Accès à certains modes et fréquences restreints

**Préparation :** Manuel + Banque de questions — 25-28$

### Code Morse

Non obligatoire depuis 2007 au Canada, mais toujours utile en HF (CW).

**Cours Morse VE2GCF** — Méthode progressive :
- Lettres par groupes de 3 ou 4
- Vitesse réglable
- Chiffres et signes de ponctuation
- Exemples de contacts (QSO)

### Liens officiels

| Ressource | Lien |
|:----------|:----:|
| ISDE — Centre de service des certificats | https://ised-isde.canada.ca/site/services-certificats-operateur-radioamateur/fr |
| ISDE — Génération d'examens | https://ised-isde.canada.ca/site/services-certificats-operateur-radioamateur/fr#xl_xr_page_generation |
| VE2GCF — André Guévin (cours et ressources) | https://ve2gcf.raqi.ca |
| RAQI — Fédération des clubs radioamateurs du Québec | https://www.raqi.ca |

> Depuis octobre 2026 : impression des certificats **à domicile** via le profil web ISDE.

---

## 📻 Radios numériques

Les modes numériques transforment la voix en données pour une meilleure qualité et des fonctionnalités avancées (GPS, messagerie, APRS).

### Principaux modes

| Mode | Description | Marques | Bandes |
|:----:|:------------|:--------|:------:|
| **DMR** | TDMA, 2 slots/fréquence. BrandMeister | Motorola, AnyTone, TYT | VHF/UHF |
| **D-STAR** | Voix + données. Réseau DRATS, REF | ICOM (ID-51, ID-4100) | VHF/UHF/1.2G |
| **C4FM/Fusion** | AMS (auto analog/num). WIRES-X | Yaesu (FT-5D, FT-70D) | VHF/UHF |
| **FT4/FT8** | Faible puissance, contests HF | WSJT-X (K1JT) | HF |
| **JS8Call** | Messagerie textes + fichiers | WSJT-X | HF/VHF |

### Baofeng UV-5R et numérique

⚠️ **Ton UV-5R est analogique uniquement.** Solutions :
- **Écouter** le trafic numérique (bruit numérique audible)
- **Hotspot DMR** (ZumSpot, MM-DVM) pour connecter au réseau DMR
- **Changer pour une radio numérique** plus tard (AnyTone AT-D878UV ~200$, GD-77 ~100$, ID-51 Plus ~350$, FT-70D ~180$)

> Plus d'infos : https://ve2gcf.raqi.ca/#xl_xr_page_numerique

---

## 🔗 Ressources et liens

### 🏛️ Organismes officiels

| Organisation | Rôle | Lien |
|:-------------|:-----|:----:|
| **ISDE** | Réglementation, certificats, examens, indicatifs | https://ised-isde.canada.ca/site/services-certificats-operateur-radioamateur/fr |
| **RAC** | Association nationale des radioamateurs canadiens | https://www.rac.ca |
| **RAQI** | Fédération des clubs radioamateurs du Québec | https://www.raqi.ca |
| **ARRL** | Association américaine (ressources, contests, DX) | https://www.arrl.org |
| **REF** | Réseau des Émetteurs Français | https://web.r-e-f.org |

### 🏠 Clubs radioamateurs — Québec

| Club / Indicatif | Lieu | Lien |
|:-----------------|:-----|:----:|
| **VE2MO** — Mauricie Centre-du-Québec | Trois-Rivières | https://ve2mo.com |
| **VE2UMS** — Union Métropolitaine des Sans-filistes | Montréal | https://ve2ums.ca |
| **VE2CRAQ** — Club radioamateur de Québec inc. | Québec | https://craq.club |
| **VE2CRL** — Laval-Laurentides | Laval | https://crall.ca |
| **VE2RVL** — Station répétitrice de Laval | Laval | https://ve2rvl.ca |
| **VE2CLM** — Rive-Sud de Montréal | Montérégie | https://www.ve2clm.ca |
| **VE2CVR** — Vallée du Richelieu | Richelieu | https://www.ve2cvr.org |
| **VE2CWQ** — Canwarn-Québec | Québec | https://www.ve2cwq.ca |
| **VE2CBS** — Sorel-Tracy | Sorel-Tracy | https://ve2cbs.com |
| **VE2CMH** — Baie-Comeau | Baie-Comeau | https://clubradioamateurbaiecomeau.com |
| **VE2CSI** — Sept-Îles | Sept-Îles | https://clubs.raqi.ca/ve2csi |

### 📚 Apprentissage & 🛒 Magasins

| Ressource / Magasin | Description | Lien |
|:--------------------|:------------|:----:|
| **VE2GCF** — André Guévin | Cours vidéo, manuels, Morse | https://ve2gcf.raqi.ca |
| **ISDE** — Génération d'examens | Pratique en ligne | https://ised-isde.canada.ca/site/services-certificats-operateur-radioamateur/fr |
| **Radioworld** — Toronto | Magasin spécialisé radioamateur | https://www.radioworld.ca |

### 📡 Réseaux de répéteurs

| Ressource | Lien |
|:----------|:----:|
| **RepeaterBook** — Répertoire mondial des répéteurs | https://www.repeaterbook.com |
| **RAQI** — Liste des répéteurs Québec | https://www.raqi.ca |

---

## ⚠️ Avertissement

> Assure-toi d'avoir ta **certification d'opérateur radioamateur valide** (ou d'opérer sous supervision) avant d'émettre sur les fréquences amateur. L'écoute seule (sans transmettre) est permise sans licence. Au Canada, c'est **Innovation, Sciences et Développement économique Canada (ISDE)** qui régit les radioamateurs.
>
> Pour obtenir ton certificat : https://ised-isde.canada.ca/site/services-certificats-operateur-radioamateur/fr
>
> **Nouveau (2026) :** Impression à domicile des certificats disponible via le profil web ISDE.

---

*73 — Bonne écoute et bon DX !* 📻 🛰️

---

Crédits : Contenu adapté du site de **André Guévin VE2GCF** (https://ve2gcf.raqi.ca) et d'ISDE Canada.