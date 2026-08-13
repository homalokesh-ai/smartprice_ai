-- SmartPrice AI Database Schema (SQLite)

CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    brand TEXT,
    model TEXT,
    variant TEXT,
    color TEXT,
    category TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS price_comparisons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    input_url TEXT NOT NULL,
    lowest_price REAL NOT NULL,
    highest_price REAL NOT NULL,
    best_platform TEXT NOT NULL,
    total_savings REAL NOT NULL,
    ai_recommendation TEXT,
    is_demo_data INTEGER DEFAULT 1,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS price_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    platform TEXT NOT NULL,
    price REAL NOT NULL,
    date_recorded TEXT NOT NULL
);
