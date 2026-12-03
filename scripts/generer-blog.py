#!/usr/bin/env python3
"""
Générateur de blogue HamRadio Québec
Met à jour la liste des articles (blog/index.html) à partir du CSV.

Usage :
  python scripts/generer-blog.py

Le fichier blog.csv doit contenir les colonnes :
  - path      : lien relatif vers l'article (ex: blog/posts/bienvenue.html)
  - date      : date ISO (ex: 2026-12-03)
  - titre     : titre de l'article
  - extrait   : résumé (1-2 phrases)
  - tags      : mots-clés séparés par des virgules
"""

import csv
import os

BLOG_CSV = os.path.join(os.path.dirname(__file__), '..', 'site', 'blog', 'blog.csv')
BLOG_INDEX = os.path.join(os.path.dirname(__file__), '..', 'site', 'blog', 'index.html')

HEADER_TEMPLATE = """<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blogue — HamRadio Québec</title>
  <meta name="description" content="Articles et nouvelles sur la radioamateur au Québec.">
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <header class="site-header">
    <h1><a href="../index.html">HamRadio Québec</a></h1>
    <p class="slogan">🇬🇭 Radioamateur au Québec — Blogue, ressources, répéteurs</p>
  </header>
  <nav class="nav-principale">
    <button class="menu-toggle" aria-label="Menu">☰ Menu</button>
    <ul>
      <li><a href="../index.html">Accueil</a></li>
      <li><a href="index.html" class="actif">Blogue</a></li>
      <li><a href="../repetiteurs/index.html">Répéteurs</a></li>
      <li><a href="../certificats/index.html">Certificats</a></li>
      <li><a href="../numerique/index.html">Numérique</a></li>
      <li><a href="../chirp/index.html">CHIRP</a></li>
      <li><a href="../ressources/index.html">Ressources</a></li>
      <li><a href="../apropos/index.html">À propos</a></li>
    </ul>
  </nav>
  <main>
    <div class="page">
      <h2>📝 Blogue HamRadio Québec</h2>
      <p>Articles, nouvelles, conseils et découvertes sur la radioamateur au Québec.</p>
      <ul class="article-liste">
"""

FOOTER_TEMPLATE = """      </ul>
      <p class="mt-2"><a href="../index.html">← Retour à l'accueil</a></p>
    </div>
  </main>
  <footer class="site-footer">
    <p class="footer-73">73 — Bonne écoute !</p>
    <p>HamRadio Québec — <span id="annee-courante">2026</span></p>
    <p><a href="../apropos/index.html">À propos de ce site</a></p>
  </footer>
  <script src="../js/main.js"></script>
</body>
</html>
"""

def lire_articles(csv_path):
    """Lit le fichier CSV et retourne les articles triés par date (récent 1er)."""
    articles = []
    if not os.path.exists(csv_path):
        print(f"⚠️  Fichier introuvable : {csv_path}")
        return articles

    with open(csv_path, 'r', encoding='utf-8') as f:
        lecteur = csv.DictReader(f)
        for row in lecteur:
            articles.append(row)

    # Trier par date décroissante
    articles.sort(key=lambda a: a.get('date', '0000-00-00'), reverse=True)
    return articles


def article_en_html(art):
    """Génère le bloc HTML pour un article dans la liste."""
    tags_html = ''
    tags = [t.strip() for t in art.get('tags', '').split(',') if t.strip()]
    if tags:
        tags_str = ' '.join(f'<span>{t}</span>' for t in tags)
        tags_html = f'<span class="article-tags">{tags_str}</span>'

    return f"""
        <li>
          <span class="article-date">{art.get('date', '')}</span>
          <span class="article-titre"><a href="{art.get('path', '#')}">{art.get('titre', '')}</a></span>
          <p class="article-extrait">{art.get('extrait', '')}</p>
          {tags_html}
        </li>"""


def generer_index(articles):
    """Génère la page blog/index.html."""
    contenu = HEADER_TEMPLATE
    if articles:
        for art in articles:
            contenu += article_en_html(art)
    else:
        contenu += '\n        <li><em>Aucun article pour le moment. Revenez bientôt !</em></li>\n'

    contenu += FOOTER_TEMPLATE

    with open(BLOG_INDEX, 'w', encoding='utf-8') as f:
        f.write(contenu)

    print(f"✅ Blogue généré : {len(articles)} article(s)")
    print(f"   → {BLOG_INDEX}")


def main():
    print("📝 Générateur de blogue HamRadio Québec")
    articles = lire_articles(BLOG_CSV)
    generer_index(articles)
    print("✨ Terminé !")


if __name__ == '__main__':
    main()