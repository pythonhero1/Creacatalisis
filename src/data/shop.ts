import catalog from './catalog.json';

export interface Product {
  slug: string;
  name: string;
  price: number | null;
  url: string;
  photos: string[];
  details?: string[];
}

export const products: Product[] = catalog;
export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const productPath = (product: Product) => '/product-page/' + encodeURIComponent(product.slug) + '/';
export const email = 'info@creacatalisis.com';
export const customEmail = 'mailto:' + email + '?subject=Custom%20jewelry%20inquiry';
