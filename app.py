import os
import json
from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

from services.product_extractor import extract_product_from_url, validate_product_url
from services.product_search import search_equivalent_products
from services.product_matcher import filter_and_match_listings
from services.price_comparator import compare_prices_and_value
from services.ai_recommendation import generate_ai_recommendation
from database.database import init_db, save_comparison_record, get_recent_comparisons, get_price_history

load_dotenv()

app = Flask(__name__, static_folder='static', template_folder='templates')
CORS(app)

# Initialize SQLite Database
init_db()

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/compare', methods=['POST'])
def compare():
    data = request.json or {}
    url = data.get('url', '').strip()

    validation = validate_product_url(url)
    if not validation['is_valid']:
        return jsonify({
            'success': False,
            'error': validation.get('error', 'Please enter a valid Amazon or Flipkart product URL.')
        }), 400

    try:
        # 1. Product Extraction
        extracted = extract_product_from_url(url)
        
        # 2. Search equivalent products across stores
        listings = search_equivalent_products(extracted)
        
        # 3. AI Product Matching
        matched_results = filter_and_match_listings(extracted, listings)
        
        # 4. Numerical Comparison & Best Value Score
        comparison = compare_prices_and_value(matched_results)
        
        # 5. AI Recommendation
        ai_rec = generate_ai_recommendation(extracted, comparison)
        
        # 6. Save Record to Database
        save_comparison_record({
            'product_name': extracted['name'],
            'input_url': url,
            'lowest_price': comparison['lowest_price'],
            'highest_price': comparison['highest_price'],
            'best_platform': comparison['best_platform'],
            'total_savings': comparison['max_savings'],
            'ai_recommendation': ai_rec['recommendation'],
            'is_demo_data': extracted.get('is_demo', True)
        })

        # 7. Price History
        history = get_price_history(extracted['name'])

        return jsonify({
            'success': True,
            'product': extracted,
            'comparison': comparison,
            'recommendation': ai_rec,
            'price_history': history,
            'is_demo': extracted.get('is_demo', True)
        })

    except Exception as e:
        return jsonify({
            'success': False,
            'error': f"Error processing product comparison: {str(e)}"
        }), 500

@app.route('/api/history', methods=['GET'])
def history():
    records = get_recent_comparisons(10)
    return jsonify({'success': True, 'records': records})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3000))
    app.run(host='0.0.0.0', port=port, debug=True)
