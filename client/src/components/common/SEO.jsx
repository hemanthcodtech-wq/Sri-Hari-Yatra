import { Helmet } from 'react-helmet-async';
import { businessData } from '../../data/businessData';

const SITE_URL = 'https://www.srihariyatratoursandtravels.com';

export default function SEO({
  title,
  description = businessData.supportingTagline,
  canonicalPath = '/',
  keywords = 'Car travels in Tirupati, Tirupati tours and travels, Tirupati car rentals, Tirumala tour packages, Tirupati airport taxi, South India temple tours',
}) {
  const fullTitle = title
    ? `${title} | ${businessData.name}`
    : `${businessData.name} | Car Travels & Tour Packages in Tirupati`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: businessData.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description,
    telephone: businessData.primaryPhone,
    email: businessData.email,
    areaServed: ['Tirupati', 'Tirumala', 'Andhra Pradesh', 'Tamil Nadu', 'Karnataka', 'South India'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plot No. 25, DS Naidu Layout, Near Mangalam Main Road',
      addressLocality: 'Tirupati',
      addressRegion: 'Andhra Pradesh',
      postalCode: '517507',
      addressCountry: 'IN',
    },
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${SITE_URL}/logo.png`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
}
