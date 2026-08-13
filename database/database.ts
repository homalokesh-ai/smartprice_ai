import fs from 'fs';
import path from 'path';
import initSqlJs, { Database } from 'sql.js';

const DB_DIR = path.resolve(process.cwd(), 'database');
const DB_FILE = path.join(DB_DIR, 'smartprice.db');

let dbInstance: Database | null = null;

export async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;

  const SQL = await initSqlJs();

  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (fs.existsSync(DB_FILE)) {
    const fileBuffer = fs.readFileSync(DB_FILE);
    dbInstance = new SQL.Database(fileBuffer);
  } else {
    dbInstance = new SQL.Database();
    saveDb();
  }

  // Initialize schema
  const schemaSql = fs.readFileSync(path.join(DB_DIR, 'schema.sql'), 'utf-8');
  dbInstance.exec(schemaSql);
  saveDb();

  // Seed sample price history if empty
  seedSampleData(dbInstance);

  return dbInstance;
}

export function saveDb() {
  if (!dbInstance) return;
  const data = dbInstance.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync(DB_FILE, buffer);
}

function seedSampleData(db: Database) {
  const check = db.exec("SELECT COUNT(*) as cnt FROM price_history");
  const count = check[0]?.values[0]?.[0] || 0;
  if (count === 0) {
    const seedPoints = [
      ["Apple iPhone 15 (128 GB) - Blue", "Flipkart", 69900, "30 Days Ago"],
      ["Apple iPhone 15 (128 GB) - Blue", "Flipkart", 67999, "20 Days Ago"],
      ["Apple iPhone 15 (128 GB) - Blue", "Flipkart", 65999, "10 Days Ago"],
      ["Apple iPhone 15 (128 GB) - Blue", "Flipkart", 62999, "Today"],

      ["Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", "Tata CLiQ", 34990, "30 Days Ago"],
      ["Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", "Tata CLiQ", 29990, "20 Days Ago"],
      ["Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", "Tata CLiQ", 27990, "10 Days Ago"],
      ["Sony WH-1000XM5 Wireless Noise Canceling Headphones - Black", "Tata CLiQ", 25990, "Today"]
    ];

    for (const [product, platform, price, date] of seedPoints) {
      db.run(
        "INSERT INTO price_history (product_name, platform, price, date_recorded) VALUES (?, ?, ?, ?)",
        [product, platform, price, date]
      );
    }
    saveDb();
  }
}

export async function saveComparisonRecord(record: {
  product_name: string;
  input_url: string;
  lowest_price: number;
  highest_price: number;
  best_platform: string;
  total_savings: number;
  ai_recommendation: string;
  is_demo_data: boolean;
}) {
  const db = await getDb();
  db.run(
    `INSERT INTO price_comparisons (product_name, input_url, lowest_price, highest_price, best_platform, total_savings, ai_recommendation, is_demo_data)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      record.product_name,
      record.input_url,
      record.lowest_price,
      record.highest_price,
      record.best_platform,
      record.total_savings,
      record.ai_recommendation,
      record.is_demo_data ? 1 : 0
    ]
  );
  saveDb();
}

export async function getRecentComparisons(limit: number = 10) {
  const db = await getDb();
  const res = db.exec(`SELECT id, product_name, input_url, lowest_price, highest_price, best_platform, total_savings, ai_recommendation, is_demo_data, timestamp FROM price_comparisons ORDER BY id DESC LIMIT ${limit}`);
  if (!res || res.length === 0) return [];

  const columns = res[0].columns;
  return res[0].values.map((row) => {
    const obj: Record<string, any> = {};
    columns.forEach((col, idx) => {
      obj[col] = row[idx];
    });
    return obj;
  });
}

export async function getPriceHistoryForProduct(productName: string) {
  const db = await getDb();
  const stmt = db.prepare("SELECT date_recorded, platform, price FROM price_history WHERE product_name LIKE ? ORDER BY id ASC");
  stmt.bind([`%${productName}%`]);
  
  const results: any[] = [];
  while (stmt.step()) {
    results.push(stmt.getAsObject());
  }
  stmt.free();
  return results;
}
