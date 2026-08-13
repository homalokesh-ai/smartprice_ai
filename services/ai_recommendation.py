def generate_ai_recommendation(product, comparison):
    best = comparison['best_deal_listing']
    platform = best['platform']
    price = best['price']
    savings = comparison['max_savings']
    
    savings_text = f"saving you ₹{savings:,} compared to competing listings." if savings > 0 else "offering the top market deal."
    
    rec_text = f"{platform} delivers the best overall value for {product['name']} at ₹{price:,}, {savings_text} It maintains a strong {best.get('rating', 4.5)}⭐ rating with over {best.get('reviews', 1000):,} reviews."
    
    return {
        'recommended_platform': platform,
        'recommendation': rec_text,
        'key_highlights': [
            f"Lowest price found: ₹{price:,}",
            f"Save up to ₹{savings:,} across stores",
            f"Verified seller rating: {best.get('rating', 4.5)}⭐"
        ]
    }
