export const metadata = {
  title: 'Products',
  description: 'Browse our curated collection of high-quality products at MyStore. From electronics to accessories, find exactly what you need with competitive prices and secure checkout.',
  keywords: ['products', 'electronics', 'accessories', 'shopping', 'online store', 'quality products'],
  openGraph: {
    title: 'Products | MyStore - Browse Our Quality Collection',
    description: 'Browse our curated collection of high-quality products at MyStore. From electronics to accessories, find exactly what you need with competitive prices and secure checkout.',
    url: '/products',
    type: 'website',
    images: [
      {
        url: '/images/og-products.jpg',
        width: 1200,
        height: 630,
        alt: 'MyStore Products - Quality Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Products | MyStore - Browse Our Quality Collection',
    description: 'Browse our curated collection of high-quality products at MyStore. From electronics to accessories, find exactly what you need with competitive prices and secure checkout.',
    images: ['/images/og-products.jpg'],
  },
  alternates: {
    canonical: '/products',
  },
};

export default function ProductsLayout({ children }) {
  return children;
}
