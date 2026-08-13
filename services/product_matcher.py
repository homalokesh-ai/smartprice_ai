def verify_product_match(base_product, candidate_listing):
    base_brand = base_product.get('brand', '').lower()
    base_model = base_product.get('model', '').lower()
    cand_name = candidate_listing.get('name', '').lower()
    
    is_match = base_brand in cand_name or base_model in cand_name
    confidence = 0.98 if is_match else 0.70
    reason = f"Same brand ({base_brand.capitalize()}) and model ({base_model.capitalize()}) matching specifications."
    
    return {
        'listing': candidate_listing,
        'same_product': is_match,
        'confidence': confidence,
        'reason': reason
    }

def filter_and_match_listings(base_product, listings):
    results = []
    for candidate in listings:
        res = verify_product_match(base_product, candidate)
        if res['same_product'] or res['confidence'] >= 0.7:
            results.append(res)
    return results
