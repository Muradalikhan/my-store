'use client';
import Link from 'next/link';

export default function ProductsClient({ initialProducts }) {
  const products = initialProducts || [];

  // Generate structured data for SEO
  const generateStructuredData = (products) => {
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'MyStore Products',
      description: 'Browse our curated collection of high-quality products',
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: product.name,
          description: product.description,
          image: product.images?.[0] || '/images/placeholder.png',
          url: `/products/${product.id}`,
          offers: product.prices?.[0] ? {
            '@type': 'Offer',
            price: (product.prices[0].unit_amount / 100).toFixed(2),
            priceCurrency: product.prices[0].currency.toUpperCase(),
            availability: 'https://schema.org/InStock'
          } : undefined
        }
      }))
    };
  };

  if (!products.length) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No Products Found</h2>
          <p className="text-gray-600">We're working on bringing you amazing products soon!</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Structured Data for SEO */}
      {products.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateStructuredData(products))
          }}
        />
      )}
      
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Discover our curated collection of high-quality products
              </p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-6 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <div key={product.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={product.images?.[0] || '/images/placeholder.png'} 
                    alt={product.name} 
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Price Badge */}
                  {product.prices?.length > 0 && (
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                      ${(product.prices[0].unit_amount / 100).toFixed(2)}
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-1 leading-relaxed">
                    {product.description || 'No description available'}
                  </p>

                  {/* Price and Currency */}
                  {product.prices?.length > 0 && (
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-2xl font-bold text-blue-600">
                        ${(product.prices[0].unit_amount / 100).toFixed(2)}
                      </div>
                      <span className="text-sm text-gray-500 uppercase">
                        {product.prices[0].currency}
                      </span>
                    </div>
                  )}

                  {/* Action Button */}
                  <Link 
                    href={`/products/${product.id}`} 
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>View Details</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Can't Find What You're Looking For?</h3>
              <p className="text-gray-600 mb-6">
                We're constantly adding new products. Check back soon or contact us for custom requests.
              </p>
              <Link 
                href="/" 
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300"
              >
                <span>Back to Home</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
