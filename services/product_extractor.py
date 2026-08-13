import os
import json

def validate_product_url(url_str):
    if not url_str or not isinstance(url_str, str):
        return {'is_valid': False, 'platform': 'Unknown', 'error': 'Please enter a valid product URL.'}
    
    clean_url = url_str.strip().lower()
    if not clean_url.startswith('http://') and not clean_url.startswith('https://'):
        return {'is_valid': False, 'platform': 'Unknown', 'error': 'Please enter a valid Amazon or Flipkart product URL.'}
    
    platform = 'Unknown'
    if 'amazon.' in clean_url:
        platform = 'Amazon'
    elif 'flipkart.' in clean_url:
        platform = 'Flipkart'
    elif 'croma.' in clean_url:
        platform = 'Croma'
    elif 'reliancedigital.' in clean_url:
        platform = 'Reliance Digital'
    elif 'tatacliq.' in clean_url:
        platform = 'Tata CLiQ'
    elif 'myntra.' in clean_url:
        platform = 'Myntra'
        
    if platform == 'Unknown':
        return {
            'is_valid': False,
            'platform': 'Unknown',
            'error': 'Please enter a valid Amazon or Flipkart product URL.'
        }
        
    return {'is_valid': True, 'platform': platform}

def extract_product_from_url(input_url):
    val = validate_product_url(input_url)
    if not val['is_valid']:
        raise ValueError(val.get('error', 'Invalid URL'))

    # Load demo dataset
    demo_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'demo_products.json')
    if os.path.exists(demo_path):
        with open(demo_path, 'r', encoding='utf-8') as f:
            demo_data = json.load(f)
            
        lower_url = input_url.lower()
        for item in demo_data:
            for kw in item.get('keywords', []):
                if kw.lower() in lower_url:
                    canonical = item['canonical']
                    matched = item['listings'][0]
                    for l in item['listings']:
                        if l['platform'].lower() == val['platform'].lower():
                            matched = l
                            break
                    return {
                        'name': matched.get('name') or canonical['name'],
                        'brand': canonical['brand'],
                        'model': canonical['model'],
                        'variant': canonical['variant'],
                        'color': canonical['color'],
                        'price': matched['price'],
                        'original_price': matched.get('original_price'),
                        'rating': matched.get('rating', 4.5),
                        'reviews': matched.get('reviews', 1000),
                        'platform': matched['platform'],
                        'url': input_url,
                        'image': matched.get('image') or canonical['image'],
                        'is_demo': True
                    }

    # Default fallback
    return {
        'name': 'Apple iPhone 15 (128 GB) - Blue',
        'brand': 'Apple',
        'model': 'iPhone 15',
        'variant': '128GB',
        'color': 'Blue',
        'price': 62999,
        'original_price': 69900,
        'rating': 4.6,
        'reviews': 18450,
        'platform': val['platform'],
        'url': input_url,
        'image': 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=600&q=80',
        'is_demo': True
    }
