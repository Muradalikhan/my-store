export const metadata = {
  title: 'Home',
  description: 'Welcome to MyStore - Your premier destination for quality products. Discover amazing electronics, accessories, and more with secure Stripe payments and exceptional service.',
  keywords: ['home', 'welcome', 'featured products', 'quality products', 'secure shopping'],
  openGraph: {
    title: 'MyStore - Premium E-commerce Store | Quality Products & Secure Shopping',
    description: 'Welcome to MyStore - Your premier destination for quality products. Discover amazing electronics, accessories, and more with secure Stripe payments and exceptional service.',
    url: '/',
    type: 'website',
    images: [
      {
        url: '/images/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'MyStore Homepage - Premium E-commerce Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyStore - Premium E-commerce Store | Quality Products & Secure Shopping',
    description: 'Welcome to MyStore - Your premier destination for quality products. Discover amazing electronics, accessories, and more with secure Stripe payments and exceptional service.',
    images: ['/images/og-home.jpg'],
  },
  alternates: {
    canonical: '/',
  },
};

export default function HomeLayout({ children }) {
  return children;
}
