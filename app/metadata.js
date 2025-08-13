// Centralized metadata configuration for MyStore
export const pageMetadata = {
  checkout: {
    title: 'Checkout',
    description: 'Complete your purchase securely at MyStore. Review your cart items, update quantities, and proceed with secure Stripe payment processing.',
    keywords: ['checkout', 'shopping cart', 'secure payment', 'stripe', 'purchase', 'payment processing'],
    openGraph: {
      title: 'Checkout | MyStore - Secure Payment Processing',
      description: 'Complete your purchase securely at MyStore. Review your cart items, update quantities, and proceed with secure Stripe payment processing.',
      url: '/checkout',
      type: 'website',
      images: [
        {
          url: '/images/og-checkout.jpg',
          width: 1200,
          height: 630,
          alt: 'MyStore Checkout - Secure Payment Processing',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Checkout | MyStore - Secure Payment Processing',
      description: 'Complete your purchase securely at MyStore. Review your cart items, update quantities, and proceed with secure Stripe payment processing.',
      images: ['/images/og-checkout.jpg'],
    },
    alternates: {
      canonical: '/checkout',
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  },
  success: {
    title: 'Payment Successful',
    description: 'Thank you for your purchase at MyStore! Your payment was successful and your order has been confirmed. We appreciate your business.',
    keywords: ['payment successful', 'order confirmation', 'thank you', 'purchase complete', 'order confirmed'],
    openGraph: {
      title: 'Payment Successful | MyStore - Order Confirmed',
      description: 'Thank you for your purchase at MyStore! Your payment was successful and your order has been confirmed. We appreciate your business.',
      url: '/success',
      type: 'website',
      images: [
        {
          url: '/images/og-success.jpg',
          width: 1200,
          height: 630,
          alt: 'MyStore Payment Success - Order Confirmed',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Payment Successful | MyStore - Order Confirmed',
      description: 'Thank you for your purchase at MyStore! Your payment was successful and your order has been confirmed. We appreciate your business.',
      images: ['/images/og-success.jpg'],
    },
    alternates: {
      canonical: '/success',
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  },
  cancel: {
    title: 'Payment Cancelled',
    description: 'Your payment was cancelled at MyStore. Your cart items are still available for purchase. Feel free to complete your order when you\'re ready.',
    keywords: ['payment cancelled', 'order cancelled', 'payment failed', 'cart items available', 'complete order later'],
    openGraph: {
      title: 'Payment Cancelled | MyStore - Order Not Completed',
      description: 'Your payment was cancelled at MyStore. Your cart items are still available for purchase. Feel free to complete your order when you\'re ready.',
      url: '/cancel',
      type: 'website',
      images: [
        {
          url: '/images/og-cancel.jpg',
          width: 1200,
          height: 630,
          alt: 'MyStore Payment Cancelled - Order Not Completed',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Payment Cancelled | MyStore - Order Not Completed',
      description: 'Your payment was cancelled at MyStore. Your cart items are still available for purchase. Feel free to complete your order when you\'re ready.',
      images: ['/images/og-cancel.jpg'],
    },
    alternates: {
      canonical: '/cancel',
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
  },
};

// Helper function to get metadata for a specific page
export function getPageMetadata(pageName) {
  return pageMetadata[pageName] || null;
}
