import express from 'express';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

import { validateProductUrl, extractProductFromUrl } from './services/productExtractor';
import { searchEquivalentProducts } from './services/productSearch';
import { filterAndMatchListings } from './services/productMatcher';
import { comparePricesAndValue } from './services/priceComparator';
import { generateAIRecommendation } from './services/aiRecommendation';
import { 
  getDb, 
  saveComparisonRecord, 
  getRecentComparisons, 
  getPriceHistoryForProduct 
} from './database/database';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize SQLite Database
  await getDb();

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', service: 'SmartPrice AI' });
  });

  // Get Demo Quick-Test Products
  app.get('/api/demo-products', (req, res) => {
    const demoPath = path.resolve(process.cwd(), 'data/demo_products.json');
    if (fs.existsSync(demoPath)) {
      const data = JSON.parse(fs.readFileSync(demoPath, 'utf-8'));
      const samples = data.map((item: any) => ({
        id: item.id,
        name: item.canonical.name,
        category: item.canonical.category,
        url: item.canonical.base_url,
        image: item.canonical.image,
        sample_price: item.listings[0]?.price
      }));
      return res.json({ success: true, samples });
    }
    return res.json({ success: true, samples: [] });
  });

  // Compare API endpoint
  app.post('/api/compare', async (req, res) => {
    try {
      const { url } = req.body;
      if (!url || typeof url !== 'string') {
        return res.status(400).json({ 
          success: false, 
          error: 'Please enter a valid product URL.' 
        });
      }

      // 1. Validate URL
      const validation = validateProductUrl(url);
      if (!validation.isValid) {
        return res.status(400).json({ 
          success: false, 
          error: validation.error || 'Please enter a valid Amazon or Flipkart product URL.' 
        });
      }

      // 2. Extract product details
      const extracted = await extractProductFromUrl(url);

      // 3. Search equivalent listings across stores
      const rawListings = await searchEquivalentProducts(extracted);

      // 4. AI Product Matching
      const matchedResults = await filterAndMatchListings(extracted, rawListings);

      // 5. Numerical Price & Value Scoring
      const comparison = comparePricesAndValue(matchedResults);

      // 6. AI Recommendation
      const recommendation = await generateAIRecommendation(extracted, comparison);

      // 7. Save to Database
      await saveComparisonRecord({
        product_name: extracted.name,
        input_url: url,
        lowest_price: comparison.lowest_price,
        highest_price: comparison.highest_price,
        best_platform: comparison.best_platform,
        total_savings: comparison.max_savings,
        ai_recommendation: recommendation.recommendation,
        is_demo_data: extracted.is_demo
      });

      // 8. Fetch price history points for chart
      const priceHistory = await getPriceHistoryForProduct(extracted.model || extracted.name);

      return res.json({
        success: true,
        product: extracted,
        comparison,
        recommendation,
        price_history: priceHistory,
        is_demo: extracted.is_demo
      });

    } catch (error: any) {
      console.error('Error comparing prices:', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'An unexpected error occurred while comparing product prices.'
      });
    }
  });

  // Get Comparison History
  app.get('/api/history', async (req, res) => {
    try {
      const records = await getRecentComparisons(15);
      return res.json({ success: true, records });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite Middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SmartPrice AI server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
