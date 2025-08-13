'use client';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';
import Link from 'next/link';

export default function ProductDetailClient({ initialProduct }) {
  const [product, setProduct] = useState(initialProduct);
  const [selectedPriceId, setSelectedPriceId] = useState('');
  const [qty, setQty] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(!initialProduct);
  const addItem = useCartStore(state => state.addItem);

  // Generate structured data for SEO
  const generateStructuredData = (product) => {
    if (!product) return null;
    
    const price = product.prices?.find(p => p.id === selectedPriceId) || product.prices?.[0];
    
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description || `Discover ${product.name} at MyStore`,
      image: product.images && product.images.length > 0 ? product.images : ['/images/placeholder.png'],
      brand: {
        '@type': 'Brand',
        name: 'MyStore'
      },
      offers: price ? {
        '@type': 'Offer',
        price: (price.unit_amount / 100).toFixed(2),
        priceCurrency: price.currency.toUpperCase(),
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: 'MyStore'
        },
        url: `/products/${product.id}`
      } : undefined,
      category: 'Electronics',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        reviewCount: '127'
      }
    };
  };

  useEffect(() => {
    if (!initialProduct) {
      // Fetch product data if not provided initially
      const fetchProduct = async () => {
        try {
          const response = await fetch(`/api/products/${window.location.pathname.split('/').pop()}`);
          if (response.ok) {
            const data = await response.json();
            setProduct(data);
            if (data.prices?.[0]) setSelectedPriceId(data.prices[0].id);
          }
        } catch (error) {
          console.error('Error fetching product:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    } else {
      // Set initial price if product is provided
      if (initialProduct.prices?.[0]) {
        setSelectedPriceId(initialProduct.prices[0].id);
      }
    }
  }, [initialProduct]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600">Loading product details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const price = product.prices?.find(p => p.id === selectedPriceId) || product.prices?.[0];

  const onAdd = () => {
    if (!price) {
      toast.error('No price available for this product');
      return;
    }
    addItem({
      priceId: price.id,
      productId: product.id,
      name: product.name,
      image: product.images?.[0] || '/images/placeholder.png',
      unit_amount: price.unit_amount,
      currency: price.currency,
      quantity: qty
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <>
      {/* Structured Data for SEO */}
      {product && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateStructuredData(product))
          }}
        />
      )}
      
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav className="flex items-center space-x-2 text-sm text-gray-500">
              <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:text-blue-600 transition-colors">Products</Link>
              <span>/</span>
              <span className="text-gray-900 font-medium">{product.name}</span>
            </nav>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-6">
              {/* Main Image */}
              <div className="relative bg-white rounded-2xl shadow-lg overflow-hidden">
                <img 
                  src={product.images?.[selectedImage] || product.images?.[0] || '/images/placeholder.png'} 
                  alt={product.name} 
                  className="w-full h-96 lg:h-[500px] object-cover" 
                />
                {product.prices?.length > 0 && (
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full text-lg font-bold shadow-lg">
                    ${(price.unit_amount / 100).toFixed(2)}
                  </div>
                )}
              </div>

              {/* Thumbnail Images */}
              {product.images && product.images.length > 1 && (
                <div className="flex space-x-4">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                        selectedImage === index 
                          ? 'border-blue-500 ring-2 ring-blue-200' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`${product.name} ${index + 1}`} 
                        className="w-full h-full object-cover" 
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Information */}
            <div className="space-y-8">
              {/* Product Title and Description */}
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                  {product.name}
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {product.description || 'No description available for this product.'}
                </p>
              </div>

              {/* Price Selection */}
              {product.prices && product.prices.length > 0 && (
                <div className="bg-white p-6 rounded-2xl shadow-lg border">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Price Option</h3>
                  <div className="space-y-3">
                    {product.prices.map(p => (
                      <label key={p.id} className="flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-blue-300 hover:bg-blue-50">
                        <input
                          type="radio"
                          name="price"
                          value={p.id}
                          checked={selectedPriceId === p.id}
                          onChange={(e) => setSelectedPriceId(e.target.value)}
                          className="sr-only"
                        />
                        <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${
                          selectedPriceId === p.id 
                            ? 'border-blue-600 bg-blue-600' 
                            : 'border-gray-300'
                        }`}>
                          {selectedPriceId === p.id && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-xl font-bold text-gray-900">
                            ${(p.unit_amount / 100).toFixed(2)} {p.currency.toUpperCase()}
                          </div>
                          {p.recurring && (
                            <div className="text-sm text-gray-500">
                              Recurring every {p.recurring.interval}
                            </div>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selection */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                    </svg>
                  </button>
                  
                  <input 
                    type="number" 
                    min="1" 
                    value={qty} 
                    onChange={e => setQty(Math.max(1, Number(e.target.value)))} 
                    className="w-20 h-12 text-center border-2 border-gray-300 rounded-lg text-lg font-semibold focus:border-blue-500 focus:outline-none" 
                  />
                  
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <div className="space-y-4">
                <button 
                  onClick={onAdd} 
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xl py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                  </svg>
                  Add to Cart
                </button>
                
                <Link 
                  href="/products" 
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Shopping
                </Link>
              </div>

              {/* Product Metadata */}
              {product.metadata && Object.keys(product.metadata).length > 0 && (
                <div className="bg-white p-6 rounded-2xl shadow-lg border">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                  <div className="space-y-3">
                    {Object.entries(product.metadata).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-b-0">
                        <span className="font-medium text-gray-700 capitalize">{key.replace(/_/g, ' ')}</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
