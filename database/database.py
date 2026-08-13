import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'smartprice.db')

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    schema_file = os.path.join(os.path.dirname(__file__), 'schema.sql')
    if os.path.exists(schema_file):
        with open(schema_file, 'r') as f:
            cursor.executescript(f.read())
            
    conn.commit()
    conn.close()

def save_comparison_record(record):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        INSERT INTO price_comparisons 
        (product_name, input_url, lowest_price, highest_price, best_platform, total_savings, ai_recommendation, is_demo_data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        record['product_name'],
        record['input_url'],
        record['lowest_price'],
        record['highest_price'],
        record['best_platform'],
        record['total_savings'],
        record['ai_recommendation'],
        1 if record.get('is_demo_data', True) else 0
    ))
    
    conn.commit()
    conn.close()

def get_recent_comparisons(limit=10):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM price_comparisons ORDER BY id DESC LIMIT ?', (limit,))
    rows = cursor.fetchall()
    
    records = [dict(row) for row in rows]
    conn.close()
    return records

def get_price_history(product_name):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    cursor.execute('SELECT date_recorded, platform, price FROM price_history WHERE product_name LIKE ? ORDER BY id ASC', (f"%{product_name}%",))
    rows = cursor.fetchall()
    
    history = [dict(row) for row in rows]
    conn.close()
    return history
