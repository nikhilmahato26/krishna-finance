import React from 'react';
import { Helmet } from 'react-helmet-async';
import { businessConfig } from '@/config/business';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  breadcrumbs?: BreadcrumbItem[];
  structuredDataType?: 'home' | 'service' | 'page';
  serviceName?: string;
  serviceDescription?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  path = '/',
  breadcrumbs,
  structuredDataType = 'page',
  serviceName,
  serviceDescription,
}) => {
  const siteUrl = businessConfig.siteUrl.trim().replace(/\/+$/, '');
  const canonicalUrl = siteUrl ? `${siteUrl}${path}` : '';

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: businessConfig.name,
    description: businessConfig.description,
    telephone: businessConfig.phoneDisplay,
    email: businessConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '118, First Floor, Star Platinum Complex, Near Madhuram Gate',
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.region,
      postalCode: businessConfig.address.postalCode,
      addressCountry: businessConfig.address.country,
    },
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  const financialServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: serviceName ? `${serviceName} — ${businessConfig.name}` : businessConfig.name,
    description: serviceDescription || description,
    telephone: businessConfig.phoneDisplay,
    email: businessConfig.email,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Junagadh, Gujarat, India',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '118, First Floor, Star Platinum Complex, Near Madhuram Gate',
      addressLocality: businessConfig.address.city,
      addressRegion: businessConfig.address.region,
      postalCode: businessConfig.address.postalCode,
      addressCountry: businessConfig.address.country,
    },
    ...(canonicalUrl ? { url: canonicalUrl } : {}),
  };

  const breadcrumbSchema =
    breadcrumbs && breadcrumbs.length > 0 && siteUrl
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: `${siteUrl}${crumb.path}`,
          })),
        }
      : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}

      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:site_name" content={businessConfig.name} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {/* Structured Data using strictly verified business details */}
      {structuredDataType === 'home' && (
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      )}
      {(structuredDataType === 'home' || structuredDataType === 'service') && (
        <script type="application/ld+json">
          {JSON.stringify(financialServiceSchema)}
        </script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
    </Helmet>
  );
};
