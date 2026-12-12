import { useEffect } from 'react';
import { ALL_CATALOG_PRODUCTS_FOR_SEO } from '@/lib/catalog';

export default function SeoStructuredData() {
  useEffect(() => {
    const id = 'cypher-products-jsonld';
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = id;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const itemList = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Cypher Urban Roastery Catalog',
      itemListElement: ALL_CATALOG_PRODUCTS_FOR_SEO.map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          sku: p.sku,
          image: p.image,
          description: p.description,
          brand: {
            '@type': 'Brand',
            name: p.sku.startsWith('NAB-') ? 'Nabtih by Cypher' : 'Cypher Urban Roastery',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'AED',
            price: p.price.toFixed(2),
            availability: 'https://schema.org/InStock',
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: p.rating.toFixed(1),
            reviewCount: p.reviewCount,
          },
        },
      })),
    };

    script.textContent = JSON.stringify(itemList);

    return () => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
    };
  }, []);

  return null;
}
