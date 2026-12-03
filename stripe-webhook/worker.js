/**
 * HamRadio Québec — Webhook Stripe
 * Cloudflare Worker pour livraison automatique des guides PDF après paiement.
 *
 * Déploiement :
 *   npm install
 *   npx wrangler deploy worker.js
 *   Configurer Stripe Dashboard → Webhooks → https://worker/api/stripe
 */

// ---- Configuration ----
// STRIPE_SECRET_KEY : clé secrète Stripe (sk_live_...)
// PRODUCTS_JSON    : produits dispo avec leur fichier PDF associé

const RESEND_API_KEY = 're_xxxxx'; // À remplacer par ta clé Resend (https://resend.com)

async function envoyerEmail(destinataire, produit) {
  const url = 'https://api.resend.com/emails';
  const payload = {
    from: 'HamRadio Québec <ventes@hamradioquebec.com>',
    to: [destinataire],
    subject: `📘 Ton guide "${produit.name}" est prêt !`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
        <h1 style="color:#1a3a5c;">Merci pour ton achat !</h1>
        <p>Bonjour,</p>
        <p>Merci d'avoir acheté <strong>${produit.name}</strong> sur HamRadio Québec.</p>
        <p>Ton guide est prêt à être téléchargé :</p>
        <p style="text-align:center;">
          <a href="${produit.downloadUrl}"
             style="display:inline-block;padding:14px 28px;background:#28a745;
                    color:#fff;text-decoration:none;border-radius:6px;">
            📥 Télécharger mon guide
          </a>
        </p>
        <p style="color:#666;font-size:0.9em;">
          Ce lien est personnel et expirera dans 7 jours.
        </p>
        <hr><p>73 — HamRadio Québec 📻</p>
      </div>
    `
  };

  const resp = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    const err = await resp.text();
    console.error(`Erreur envoi email (${destinataire}):`, err);
  } else {
    console.log(`Email envoyé à ${destinataire} pour ${produit.name}`);
  }
}

function genererURLTelechargement(produitId, email) {
  const token = btoa(JSON.stringify({
    produit: produitId,
    email: email,
    exp: Date.now() + 7 * 24 * 3600 * 1000
  }));
  return `https://hamradio-webhook.workers.dev/api/download?token=${token}`;
}

/**
 * POST /api/stripe — Reçoit les événements Stripe
 */
async function gererWebhookStripe(request) {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  try {
    const body = await request.json();
    const eventType = body.type;
    console.log(`Événement Stripe : ${eventType}`);

    if (eventType === 'checkout.session.completed') {
      const session = body.data.object;
      const email = session.customer_details?.email;
      const productId = session.metadata?.product_id;
      const montant = session.amount_total;

      if (!email || !productId) {
        console.error('Données manquantes : email ou product_id');
        return new Response('OK', { status: 200 });
      }

      console.log(`Achat : ${email} - ${productId} (${montant / 100} $)`);

      const produits = JSON.parse(PRODUCTS_JSON);
      const produit = produits.find(p => p.id === productId);
      if (!produit) {
        console.error(`Produit inconnu : ${productId}`);
        return new Response('OK', { status: 200 });
      }

      produit.downloadUrl = genererURLTelechargement(productId, email);
      await envoyerEmail(email, produit);
    }

    return new Response('OK', { status: 200 });
  } catch (err) {
    console.error('Erreur webhook:', err);
    return new Response('Internal error', { status: 500 });
  }
}

/**
 * GET /api/download — Sert le fichier PDF après validation du token
 */
async function gererTelechargement(request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');
  if (!token) return new Response('Token manquant', { status: 400 });

  try {
    const data = JSON.parse(atob(token));
    if (data.exp < Date.now()) return new Response('Lien expiré', { status: 410 });

    const produits = JSON.parse(PRODUCTS_JSON);
    const produit = produits.find(p => p.id === data.produit);
    if (!produit || !produit.file) return new Response('Fichier introuvable', { status: 404 });

    const file = await PDF_BUCKET.get(produit.file);
    if (!file) return new Response('Fichier introuvable', { status: 404 });

    return new Response(file.body, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${produit.file}"`,
        'Cache-Control': 'private, max-age=300'
      }
    });
  } catch (err) {
    console.error('Erreur download:', err);
    return new Response('Token invalide', { status: 400 });
  }
}

/**
 * Route principale
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Stripe-Signature'
    };

    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

    let response;
    switch (path) {
      case '/api/stripe':
        response = await gererWebhookStripe(request);
        break;
      case '/api/download':
        response = await gererTelechargement(request);
        break;
      default:
        response = new Response('HamRadio Québec — Webhook actif', { status: 200 });
        break;
    }

    const respHeaders = new Headers(response.headers);
    Object.entries(corsHeaders).forEach(([k, v]) => respHeaders.set(k, v));
    return new Response(response.body, { status: response.status, headers: respHeaders });
  }
};