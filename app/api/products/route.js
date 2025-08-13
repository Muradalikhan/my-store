import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function GET() {
  try {
    const productsRes = await stripe.products.list({ active: true, limit: 100 });
    const pricesRes = await stripe.prices.list({ active: true, limit: 100 });

    const pricesByProduct = {};
    for (const p of pricesRes.data) {
      if (!pricesByProduct[p.product]) pricesByProduct[p.product] = [];
      pricesByProduct[p.product].push({
        id: p.id,
        currency: p.currency,
        unit_amount: p.unit_amount,
        recurring: p.recurring ?? null,
      });
    }

    const out = productsRes.data.map((prod) => ({
      id: prod.id,
      name: prod.name,
      description: prod.description,
      images: prod.images,
      metadata: prod.metadata,
      prices: (pricesByProduct[prod.id] || []).sort((a,b) => (a.unit_amount||0) - (b.unit_amount||0))
    }));

    return new Response(JSON.stringify(out), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
