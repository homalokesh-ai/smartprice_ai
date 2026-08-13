def compare_prices_and_value(matches):
    if not matches:
        raise ValueError("No matches provided")
        
    listings = [m['listing'] for m in matches]
    prices = [l['price'] for l in listings]
    ratings = [l.get('rating', 4.0) for l in listings]
    reviews = [l.get('reviews', 100) for l in listings]
    
    min_price = min(prices)
    max_price = max(prices)
    min_rating = min(ratings)
    max_rating = max(ratings)
    min_reviews = min(reviews)
    max_reviews = max(reviews)
    
    max_savings = max_price - min_price
    
    evaluated = []
    for match in matches:
        l = match['listing']
        
        price_range = max_price - min_price
        p_score = (max_price - l['price']) / price_range if price_range > 0 else 1.0
        
        rating_range = max_rating - min_rating
        r_score = (l.get('rating', 4.0) - min_rating) / rating_range if rating_range > 0 else 1.0
        
        review_range = max_reviews - min_reviews
        rv_score = (l.get('reviews', 100) - min_reviews) / review_range if review_range > 0 else 1.0
        
        v_score = int((0.60 * p_score + 0.25 * r_score + 0.15 * rv_score) * 100)
        
        evaluated.append({
            **l,
            'value_score': v_score,
            'is_lowest_price': l['price'] == min_price,
            'is_best_deal': False,
            'savings_vs_max': max_price - l['price'],
            'ai_match_confidence': match['confidence'],
            'ai_match_reason': match['reason']
        })
        
    evaluated.sort(key=lambda x: x['value_score'], reverse=True)
    if evaluated:
        evaluated[0]['is_best_deal'] = True
        
    best = evaluated[0]
    
    return {
        'lowest_price': min_price,
        'highest_price': max_price,
        'max_savings': max_savings,
        'best_platform': best['platform'],
        'best_deal_listing': best,
        'all_listings': evaluated
    }
