import { GoogleGenAI, Type } from "@google/genai";
import fs from 'fs';
import path from 'path';

export interface ExtractedProduct {
  name: string;
  brand: string;
  model: string;
  variant: string;
  color: string;
  storage?: string;
  ram?: string;
  price: number;
  original_price?: number;
  rating: number;
  reviews: number;
  platform: string;
  url: string;
  image: string;
  is_demo: boolean;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "mock_key_for_dev",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});

// Load demo products dataset
function getDemoDataset() {
  const filePath = path.resolve(process.cwd(), 'data/demo_products.json');
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  return [];
}

export function validateProductUrl(urlStr: string): { isValid: boolean; platform: string; error?: string } {
  if (!urlStr || typeof urlStr !== 'string') {
    return { isValid: false, platform: 'Unknown', error: 'Please enter a valid product URL.' };
  }

  const cleanUrl = urlStr.trim().toLowerCase();
  
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    return { isValid: false, platform: 'Unknown', error: 'Please enter a valid Amazon or Flipkart product URL starting with http:// or https://' };
  }

  let platform = 'Unknown';
  if (cleanUrl.includes('amazon.')) platform = 'Amazon';
  else if (cleanUrl.includes('flipkart.')) platform = 'Flipkart';
  else if (cleanUrl.includes('croma.')) platform = 'Croma';
  else if (cleanUrl.includes('reliancedigital.')) platform = 'Reliance Digital';
  else if (cleanUrl.includes('tatacliq.')) platform = 'Tata CLiQ';
  else if (cleanUrl.includes('myntra.')) platform = 'Myntra';

  if (platform === 'Unknown') {
    return { 
      isValid: false, 
      platform: 'Unknown', 
      error: 'Please enter a valid Amazon or Flipkart product URL.' 
    };
  }

  return { isValid: true, platform };
}

export async function extractProductFromUrl(inputUrl: string): Promise<ExtractedProduct> {
  const validation = validateProductUrl(inputUrl);
  if (!validation.isValid) {
    throw new Error(validation.error || 'Invalid product URL');
  }

  const demoDataset = getDemoDataset();
  const lowerUrl = inputUrl.toLowerCase();

  // Check if input URL matches any keyword in demo dataset
  for (const item of demoDataset) {
    for (const kw of item.keywords) {
      if (lowerUrl.includes(kw.toLowerCase())) {
        const canonical = item.canonical;
        const matchedListing = item.listings.find((l: any) => l.platform.toLowerCase() === validation.platform.toLowerCase()) || item.listings[0];
        return {
          name: matchedListing.name || canonical.name,
          brand: canonical.brand,
          model: canonical.model,
          variant: canonical.variant,
          color: canonical.color,
          storage: canonical.variant,
          price: matchedListing.price,
          original_price: matchedListing.original_price,
          rating: matchedListing.rating,
          reviews: matchedListing.reviews,
          platform: matchedListing.platform,
          url: inputUrl,
          image: matchedListing.image || canonical.image,
          is_demo: true
        };
      }
    }
  }

  // If not matched in demo dataset, attempt Gemini smart parsing from URL slug / text
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze this shopping product URL and extract product specifications:
URL: ${inputUrl}
Platform: ${validation.platform}`,
        config: {
          systemInstruction: 'You are an e-commerce product extraction parser. Extract structured details from the URL slug and title hints.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              brand: { type: Type.STRING },
              model: { type: Type.STRING },
              variant: { type: Type.STRING },
              color: { type: Type.STRING },
              price: { type: Type.NUMBER },
              original_price: { type: Type.NUMBER },
              rating: { type: Type.NUMBER },
              reviews: { type: Type.NUMBER }
            },
            required: ['name', 'brand', 'model']
          }
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text.trim());
        return {
          name: parsed.name || 'Extracted Product',
          brand: parsed.brand || 'Generic',
          model: parsed.model || 'Standard',
          variant: parsed.variant || 'Default',
          color: parsed.color || 'Standard',
          price: parsed.price || 4999,
          original_price: parsed.original_price || 5999,
          rating: parsed.rating || 4.2,
          reviews: parsed.reviews || 350,
          platform: validation.platform,
          url: inputUrl,
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
          is_demo: false
        };
      }
    } catch (e) {
      console.warn('Gemini extraction fallback triggered:', e);
    }
  }

  // Fallback to default sample product if live extraction fails
  const defaultDemo = demoDataset[0];
  const firstListing = defaultDemo.listings[0];
  return {
    name: firstListing.name,
    brand: defaultDemo.canonical.brand,
    model: defaultDemo.canonical.model,
    variant: defaultDemo.canonical.variant,
    color: defaultDemo.canonical.color,
    price: firstListing.price,
    original_price: firstListing.original_price,
    rating: firstListing.rating,
    reviews: firstListing.reviews,
    platform: validation.platform,
    url: inputUrl,
    image: firstListing.image,
    is_demo: true
  };
}
