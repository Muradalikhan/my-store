import ProductDetailClient from './ProductDetailClient';

// Dynamic SEO Metadata
export async function generateMetadata({ params }) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products/${params.id}`, {
      next: { revalidate: 60 }
    });
    
    if (!response.ok) {
      return {
        title: 'Product Not Found',
        description: 'The requested product could not be found on MyStore.',
      };
    }
    
    const product = await response.json();
    const price = product.prices?.[0];
    const priceText = price ? ` - $${(price.unit_amount / 100).toFixed(2)}` : '';
    
    return {
      title: `${product.name}${priceText}`,
      description: product.description || `Discover ${product.name} at MyStore. High-quality product with competitive pricing and secure checkout.`,
      keywords: [
        product.name.toLowerCase(),
        'product',
        'ecommerce',
        'online shopping',
        'quality products',
        'secure checkout'
      ],
      openGraph: {
        title: `${product.name}${priceText} | MyStore`,
        description: product.description || `Discover ${product.name} at MyStore. High-quality product with competitive pricing and secure checkout.`,
        url: `/products/${params.id}`,
        type: 'website',
        images: product.images && product.images.length > 0 ? [
          {
            url: product.images[0],
            width: 800,
            height: 600,
            alt: product.name,
          },
        ] : [
          {
            url: '/images/og-product.jpg',
            width: 800,
            height: 600,
            alt: product.name,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.name}${priceText} | MyStore`,
        description: product.description || `Discover ${product.name} at MyStore. High-quality product with competitive pricing and secure checkout.`,
        images: product.images && product.images.length > 0 ? [product.images[0]] : ['/images/og-product.jpg'],
      },
      alternates: {
        canonical: `/products/${params.id}`,
      },
    };
  } catch (error) {
    return {
      title: 'Product Details',
      description: 'View detailed product information at MyStore.',
    };
  }
}

async function getProduct(id) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products/${id}`, {
      next: { revalidate: 60 }
    });
    
    if (!response.ok) {
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export default async function ProductDetail({ params }) {
  const product = await getProduct(params.id);
  
  return <ProductDetailClient initialProduct={product} />;
}
