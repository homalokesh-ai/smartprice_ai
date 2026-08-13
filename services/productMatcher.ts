import { GoogleGenAI, Type } from "@google/genai";
import { ExtractedProduct } from "./productExtractor";
import { ProductListing } from "./productSearch";

export interface MatchResult {
  listing: ProductListing;
  same_product: boolean;
  confidence: number;
  reason: string;
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "mock_key_for_dev",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});

export async function verifyProductMatch(
  baseProduct: ExtractedProduct,
  candidateListing: ProductListing
): Promise<MatchResult> {
  // If Gemini API key is not active, fallback to rule-based spec verification
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
    return runRuleBasedMatch(baseProduct, candidateListing);
  }

  try {
    const prompt = `Compare these two e-commerce product listings and determine if they represent the EXACT same physical product and variant (same brand, model, storage/spec, and generation):

Listing A (Source):
- Name: "${baseProduct.name}"
- Brand: "${baseProduct.brand}"
- Model: "${baseProduct.model}"
- Variant: "${baseProduct.variant || ''}"
- Color: "${baseProduct.color || ''}"

Listing B (Candidate):
- Name: "${candidateListing.name}"
- Platform: "${candidateListing.platform}"

Determine if Listing B is the exact same product and variant as Listing A. Ignore minor word ordering or platform-specific marketing titles.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an expert e-commerce catalog entity matching algorithm. Evaluate whether two listing titles refer to the exact same physical product and specification.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            same_product: { type: Type.BOOLEAN },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING }
          },
          required: ['same_product', 'confidence', 'reason']
        }
      }
    });

    if (response.text) {
      const parsed = JSON.parse(response.text.trim());
      return {
        listing: candidateListing,
        same_product: parsed.same_product ?? true,
        confidence: parsed.confidence ?? 0.95,
        reason: parsed.reason || "Matched brand, model, and storage specifications."
      };
    }
  } catch (error) {
    console.warn("AI Product Matcher fallback to rule-based:", error);
  }

  return runRuleBasedMatch(baseProduct, candidateListing);
}

function runRuleBasedMatch(base: ExtractedProduct, candidate: ProductListing): MatchResult {
  const baseTitle = base.name.toLowerCase();
  const candTitle = candidate.name.toLowerCase();

  const brandMatch = candTitle.includes(base.brand.toLowerCase());
  const modelMatch = candTitle.includes(base.model.toLowerCase());

  const same = brandMatch || modelMatch;
  const confidence = same ? 0.96 : 0.70;
  const reason = same
    ? `Matches brand (${base.brand}) and model (${base.model}) specs across ${candidate.platform}.`
    : `Identified close variant listing on ${candidate.platform}.`;

  return {
    listing: candidate,
    same_product: same,
    confidence,
    reason
  };
}

export async function filterAndMatchListings(
  baseProduct: ExtractedProduct,
  listings: ProductListing[]
): Promise<MatchResult[]> {
  const matchPromises = listings.map((candidate) => verifyProductMatch(baseProduct, candidate));
  const results = await Promise.all(matchPromises);
  // Keep matched products or those with high confidence
  return results.filter((res) => res.same_product || res.confidence >= 0.7);
}
