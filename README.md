# SmartPrice AI 🛒🤖

**AI-Powered Smart Price Comparison Engine for E-Commerce Deals**

SmartPrice AI is a hackathon-ready full-stack web application designed to help online shoppers instantly find the best product deals across major platforms (Amazon India, Flipkart, Croma, Reliance Digital, Tata CLiQ). Paste any product URL, and SmartPrice AI will extract product details, locate equivalent listings across stores, perform AI-based specification matching, score the best overall value using a transparent scoring algorithm, and provide an AI-generated shopping recommendation.

---

## 1. Problem Statement

E-commerce buyers waste time manually opening multiple tabs across Amazon, Flipkart, and Croma to compare prices and deal terms. Simple keyword searches often fail because stores use slightly different title formats (e.g. *"Apple iPhone 15 Blue 128 GB"* vs *"Apple iPhone 15 - 128GB (Blue)"*). Furthermore, buyers struggle to determine whether a cheaper option on store B is truly better value when factoring in customer ratings, review counts, and delivery promises.

---

## 2. Solution

**SmartPrice AI** automates this end-to-end workflow:
1. **URL Parsing & Feature Extraction**: Automatically extracts brand, model, storage, RAM, color, and specs.
2. **Multi-Store Discovery**: Finds candidate listings across major shopping stores.
3. **AI Spec Matcher**: Uses Gemini 3.6 Flash to verify if two product titles represent the exact same physical product and variant.
4. **Transparent Best-Value Scoring**: Calculates an un-biased value score (60% Price + 25% Rating + 15% Review Count).
5. **AI Deal Advisory**: Generates a natural language summary explaining why the recommended option provides maximum value and savings.

---

## 3. Key Features

- **Instant URL Comparison**: Paste an Amazon or Flipkart URL to kickstart comparison.
- **AI Product Matching**: Eliminates false positives by evaluating brand, model, generation, storage, and color.
- **Savings Banner**: Highlights maximum money saved (e.g., *"You can save ₹2,000"*).
- **Interactive Step-by-Step Loader**: Visual progress modal illustrating URL analysis, spec parsing, store query, AI matching, and recommendation generation.
- **30-Day Price Trend History**: Displays historical price points stored in SQLite with price buying advice.
- **Saved History**: Persistent SQLite recording of past comparison queries.
- **Hackathon Demo Mode**: Reliable fallback dataset in `data/demo_products.json` ensuring seamless zero-downtime presentations.

---

## 4. Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons
- **Backend**: Express.js, Node.js (with Python Flask option included)
- **AI Engine**: `@google/genai` (Gemini 3.6 Flash) for product spec extraction, variant matching, and deal recommendation
- **Database**: SQLite (`sql.js`) with persistent storage at `database/smartprice.db`

---

## 5. Project Structure

```
smartprice-ai/
├── server.ts                   # Express Backend Entry Point & API Routes
├── app.py                      # Python Flask Backend Alternative
├── requirements.txt            # Python Dependencies
├── package.json                # Node.js Dependencies & Build Scripts
├── .env.example                # Environment Variable Template
├── README.md                   # Project Documentation & Hackathon Pitch
├── database/
│   ├── database.ts             # SQLite Database Access Layer (Node)
│   ├── database.py             # SQLite Database Access Layer (Python)
│   └── schema.sql              # Database Tables Schema
├── services/
│   ├── productExtractor.ts     # URL Validation & Metadata Extraction
│   ├── productSearch.ts        # Multi-Store Listing Search
│   ├── productMatcher.ts       # Gemini AI Product Variant Matcher
│   ├── priceComparator.ts      # Numerical Best-Value Scoring Engine
│   └── aiRecommendation.ts     # Gemini AI Shopping Recommendation Generator
├── data/
│   └── demo_products.json      # Offline / Hackathon Demo Dataset
├── src/
│   ├── App.tsx                 # Main React App Entry
│   ├── components/             # UI Components (Hero, Results, History, Loader)
│   └── types.ts                # TypeScript Data Interfaces
```

---

## 6. Installation & Environment Setup

### Environment Variables (`.env`)

Create a `.env` file at the project root:

```env
GEMINI_API_KEY="your_gemini_api_key_here"
```

---

### Running the Application

#### Node.js / Express Setup (Recommended for AI Studio Cloud Run)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server (runs backend & frontend on port 3000):
   ```bash
   npm run dev
   ```

3. Open your browser at `http://localhost:3000`.

---

#### Python / Flask Setup (Alternative for Python Environments)

1. Create a virtual environment and install dependencies:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. Run the Flask application:
   ```bash
   python3 app.py
   ```

3. Open `http://localhost:3000`.

---

## 7. How AI is Used

1. **Smart Product Extraction**: Gemini 3.6 Flash parses complex, messy product title slugs and extracts structured JSON specifications (`brand`, `model`, `variant`, `color`, `storage`).
2. **AI Variant Matcher**: Evaluates candidate store listings using deep semantic reasoning to ensure identical model generation, storage capacity, and color before comparing prices.
3. **Natural Language Deal Advisor**: Analyzes the numerical comparison matrix and writes a concise, customer-friendly rationale explaining why a specific platform offers the top value deal.

---

## 8. Hackathon Presentation Pitch (Under 2 Minutes)

1. **Introduction**: *"Hi judges! Today we present SmartPrice AI—an intelligent price comparison engine built to save online shoppers time and money."*
2. **Demonstration**:
   - Click the **📱 Apple iPhone 15** quick sample chip.
   - Click **Compare Prices**.
   - Show the step-by-step loading animation (*URL Analysis → Store Query → AI Spec Matching → Value Calculation*).
   - Point out the **"You can save ₹2,000"** banner.
   - Highlight the **🤖 AI Recommendation** generated by Gemini.
   - Show the **Price Comparison Table** with the **🏆 BEST DEAL** badge on Flipkart (₹62,999 vs ₹64,999 on Amazon).
   - Click **View AI Spec Matching Rationale** to showcase Gemini's confidence score.
   - Click **Saved History** to showcase SQLite persistence.

---

## 9. Future Improvements

- **Price Alert Notifications**: Automated email/WhatsApp notifications when price drops below a threshold.
- **Browser Extension**: One-click price comparison popup directly on Amazon/Flipkart product pages.
- **Affiliate Link Integration**: Monetization via affiliate networks.
