# Stripe Webhook — HamRadio Québec

Livraison automatique des guides PDF après paiement Stripe.

## Déploiement

```bash
cd stripe-webhook
npm install
npx wrangler deploy worker.js
```

## Configuration Stripe Dashboard

1. Dans Stripe Dashboard → **Developers → Webhooks**
2. Ajouter un endpoint : `https://hamradio-webhook.workers.dev/api/stripe`
3. Événement : `checkout.session.completed`

## Variables d'environnement

Configurer dans Cloudflare Dashboard (ou wrangler.toml) :
- `STRIPE_SECRET_KEY` : clé secrète Stripe (sk_live_...)
- `PRODUCTS_JSON` : liste des produits (JSON)

## Fichiers PDF

Uploader les PDF dans un bucket R2 (Cloudflare Object Storage) nommé `hamradio-pdfs`.

## Email

- Service : Resend (https://resend.com) — gratuit 100 emails/jour
- Configurer `RESEND_API_KEY` dans le code avant déploiement

## API

| Route | Méthode | Description |
|:------|:--------|:------------|
| `/api/stripe` | POST | Webhook Stripe |
| `/api/download?token=xxx` | GET | Téléchargement PDF |