import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 shadow rounded">
      <img src={product.images?.[0] || '/images/placeholder.png'} alt={product.name} className="h-40 w-full object-cover rounded" />
      <h2 className="mt-2 font-semibold">{product.name}</h2>
      <p>${product.prices?.[0] ? (product.prices[0].unit_amount/100).toFixed(2) : '—'}</p>
      <Link href={`/products/${product.id}`} className="mt-2 inline-block bg-blue-500 text-white px-4 py-2 rounded">
        View
      </Link>
    </div>
  );
}
