import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function GET(req, { params }) {
  try {
    const prodId = params.id;
    const product = await stripe.products.retrieve(prodId);
    const prices = await stripe.prices.list({ product: prodId, active: true });
    const mapped = prices.data.map(p => ({
      id: p.id,
      currency: p.currency,
      unit_amount: p.unit_amount,
      recurring: p.recurring ?? null,
    }));
    return new Response(JSON.stringify({ ...product, prices: mapped }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
