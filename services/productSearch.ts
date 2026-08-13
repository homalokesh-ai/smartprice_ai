import fs from 'fs';
import path from 'path';
import { ExtractedProduct } from './productExtractor';

export interface ProductListing {
  platform: string;
  name: string;
  price: number;
  original_price: number;
  discount: number;
  rating: number;
  reviews: number;
  availability: string;
  delivery?: string;
  url: string;
  image: string;
}

function getDemoDataset() {
  const filePath = path.resolve(process.cwd(), 'data/demo_products.json');
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return [];
}

export async function searchEquivalentProducts(extracted: ExtractedProduct): Promise<ProductListing[]> {
  const demoDataset = getDemoDataset();

  // Search demo dataset for matching brand / model / keywords
  const searchTerms = `${extracted.brand} ${extracted.model} ${extracted.name}`.toLowerCase();

  let matchedDemoItem = demoDataset.find((item: any) => {
    const canonicalName = item.canonical.name.toLowerCase();
    const brand = item.canonical.brand.toLowerCase();
    const model = item.canonical.model.toLowerCase();
    return (
      canonicalName.includes(extracted.model.toLowerCase()) ||
      (searchTerms.includes(brand) && searchTerms.includes(model))
    );
  });

  if (!matchedDemoItem) {
    // Default to first item if no exact match found
    matchedDemoItem = demoDataset[0];
  }

  // Transform listings to ensure consistent structure
  const listings: ProductListing[] = matchedDemoItem.listings.map((item: any) => {
    const origPrice = item.original_price || Math.round(item.price * 1.15);
    const discountPct = Math.round(((origPrice - item.price) / origPrice) * 100);

    return {
      platform: item.platform,
      name: item.name,
      price: item.price,
      original_price: origPrice,
      discount: discountPct > 0 ? discountPct : 5,
      rating: item.rating || 4.3,
      reviews: item.reviews || 1000,
      availability: item.availability || "In Stock",
      delivery: item.delivery || "Free Delivery",
      url: item.url,
      image: item.image || extracted.image
    };
  });

  return listings;
}
