import os
import json

def search_equivalent_products(extracted):
    demo_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'demo_products.json')
    if os.path.exists(demo_path):
        with open(demo_path, 'r', encoding='utf-8') as f:
            demo_data = json.load(f)
            
        model_lower = extracted.get('model', '').lower()
        matched_item = None
        for item in demo_data:
            if model_lower in item['canonical']['name'].lower() or item['canonical']['model'].lower() in model_lower:
                matched_item = item
                break
                
        if not matched_item and demo_data:
            matched_item = demo_data[0]
            
        if matched_item:
            return matched_item['listings']
            
    return [{
        'platform': extracted.get('platform', 'Amazon'),
        'name': extracted.get('name'),
        'price': extracted.get('price', 62999),
        'original_price': extracted.get('original_price', 69900),
        'discount': 10,
        'rating': extracted.get('rating', 4.5),
        'reviews': extracted.get('reviews', 1000),
        'availability': 'In Stock',
        'url': extracted.get('url', ''),
        'image': extracted.get('image', '')
    }]
