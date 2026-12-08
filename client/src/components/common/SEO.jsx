import { Helmet } from 'react-helmet-async';
import { businessData } from '../../data/businessData';

export default function SEO({
  title,
  description = businessData.supportingTagline,
  canonicalPath = '/',
}) {
  const fullTitle = title
    ? `${title} | ${businessData.name}`
    : `${businessData.name} | Car Travels & Tour Packages in Tirupati`;

  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: businessData.name,
    description,
    telephone: businessData.primaryPhone,
    email: businessData.email,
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
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <link rel="canonical" href={`https://sri-hari-yatra.vercel.app${canonicalPath}`} />
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
}
