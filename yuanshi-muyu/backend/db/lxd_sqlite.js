/**
 * 姓名：李兴达 | 学号：24002120311 | 时间：2026-11-27 | 大模型：DeepSeek-V4.1-Flash
 * 功能：创建并初始化 SQLite 数据库 muyu.db，建表、导入种子数据（商品/分类/订单）与默认管理员
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { DatabaseSync } = require('node:sqlite');

// 数据库文件固定放在 backend/db/muyu.db
const lxd_db_dir = __dirname;
const lxd_db_file = path.join(lxd_db_dir, 'muyu.db');
const lxd_data_dir = path.join(__dirname, '..', '..', 'data');

// 打开（不存在则自动创建）数据库
const lxd_db = new DatabaseSync(lxd_db_file);

// 建表 SQL：商品、分类、订单、用户
function lxd_initSchema() {
  lxd_db.exec(`
    CREATE TABLE IF NOT EXISTS lxd_products (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_name TEXT NOT NULL,
      lxd_cat TEXT NOT NULL,
      lxd_price REAL NOT NULL DEFAULT 0,
      lxd_stock INTEGER NOT NULL DEFAULT 0,
      lxd_sales INTEGER NOT NULL DEFAULT 0,
      lxd_rating REAL NOT NULL DEFAULT 5,
      lxd_img TEXT DEFAULT '',
      lxd_desc TEXT DEFAULT '',
      lxd_sub TEXT DEFAULT '',
      lxd_old REAL DEFAULT 0,
      lxd_tag TEXT DEFAULT '',
      lxd_badge TEXT DEFAULT '',
      lxd_promo TEXT DEFAULT '',
      lxd_params TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS lxd_categories (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_key TEXT NOT NULL UNIQUE,
      lxd_name TEXT NOT NULL,
      lxd_icon TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS lxd_orders (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_no TEXT NOT NULL UNIQUE,
      lxd_user TEXT NOT NULL,
      lxd_amount REAL NOT NULL DEFAULT 0,
      lxd_status TEXT NOT NULL DEFAULT '待发货',
      lxd_created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS lxd_users (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_username TEXT NOT NULL UNIQUE,
      lxd_password_hash TEXT NOT NULL,
      lxd_salt TEXT NOT NULL,
      lxd_nickname TEXT DEFAULT '',
      lxd_created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS lxd_banners (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_img TEXT NOT NULL DEFAULT '',
      lxd_title TEXT DEFAULT '',
      lxd_sub TEXT DEFAULT '',
      lxd_link TEXT DEFAULT '',
      lxd_sort INTEGER NOT NULL DEFAULT 0,
      lxd_active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS lxd_activities (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_section TEXT NOT NULL DEFAULT '01',
      lxd_tag TEXT DEFAULT '',
      lxd_save TEXT DEFAULT '',
      lxd_price INTEGER NOT NULL DEFAULT 0,
      lxd_pid INTEGER,
      lxd_sort INTEGER NOT NULL DEFAULT 0,
      lxd_active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS lxd_coupons (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_group_key TEXT NOT NULL DEFAULT 'shop',
      lxd_amount INTEGER NOT NULL DEFAULT 0,
      lxd_cond TEXT DEFAULT '',
      lxd_sort INTEGER NOT NULL DEFAULT 0,
      lxd_active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS lxd_reviews (
      lxd_id INTEGER PRIMARY KEY AUTOINCREMENT,
      lxd_user TEXT DEFAULT '',
      lxd_product TEXT DEFAULT '',
      lxd_rate INTEGER NOT NULL DEFAULT 5,
      lxd_text TEXT DEFAULT '',
      lxd_time TEXT DEFAULT '',
      lxd_sort INTEGER NOT NULL DEFAULT 0,
      lxd_active INTEGER NOT NULL DEFAULT 1
    );
  `);
  console.log('[lxd_db] 数据表初始化完成：' + lxd_db_file);
}

// 读取 data 目录下的 JSON 数据文件，返回 data 数组
function lxd_readSeed(file) {
  const lxd_full = path.join(lxd_data_dir, file);
  const lxd_json = JSON.parse(fs.readFileSync(lxd_full, 'utf8'));
  return lxd_json.data || [];
}

// 生成加盐密码哈希（scrypt）
function lxd_hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString('hex');
}

// 导入分类种子数据（仅当分类表为空时执行）
function lxd_seedCategories() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_categories').get();
  if (row.n > 0) return;
  const list = lxd_readSeed('categories.json');
  const stmt = lxd_db.prepare('INSERT INTO lxd_categories (lxd_key, lxd_name, lxd_icon) VALUES (?, ?, ?)');
  lxd_db.exec('BEGIN');
  list.forEach(function (c) {
    const match = String(c.link || '').match(/cat=([^&]+)/);
    const key = match ? match[1] : String(c.id);
    stmt.run(key, c.name, c.icon || '');
  });
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 分类种子数据导入完成：' + list.length + ' 条');
}

// 导入商品种子数据（仅当商品表为空时执行，20 件商品）
function lxd_seedProducts() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_products').get();
  if (row.n > 0) return;
  const list = lxd_readSeed('products.json');
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_products (lxd_name, lxd_cat, lxd_price, lxd_stock, lxd_sales, lxd_rating, lxd_img, lxd_desc, lxd_sub, lxd_old, lxd_tag, lxd_badge, lxd_promo, lxd_params) ' +
    'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  list.forEach(function (p) {
    stmt.run(p.name, p.cat, p.price, p.stock, p.sales, p.rate, p.img, p.desc, p.sub || '', p.old || 0, p.tag || '', p.badge || '', p.promo || '', JSON.stringify(p.params || []));
  });
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 商品种子数据导入完成：' + list.length + ' 条');
}

// 格式化日期为 YYYY-MM-DD HH:mm:ss
function lxd_fmtDate(d) {
  const pad = function (n) { return String(n).padStart(2, '0'); };
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
    pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

// 导入订单种子数据（3 条历史订单 + 10 条分页演示订单，分布在近 7 天）
function lxd_seedOrders() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_orders').get();
  if (row.n > 0) return;
  const users = ['李兴达', '张一凡', '王思雨', '刘洋', '陈晓', '赵敏', '孙悦', '周涛'];
  const statuses = ['待付款', '待发货', '配送中', '已签收', '退款售后'];
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_orders (lxd_no, lxd_user, lxd_amount, lxd_status, lxd_created_at) VALUES (?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  // 3 条历史订单（7 天以前）
  const history = [
    ['DD20261001001', '李兴达', 4599, '已签收'],
    ['DD20261002008', '李兴达', 2199, '已签收'],
    ['DD20261003015', '王思雨', 1299, '已签收']
  ];
  history.forEach(function (o, i) {
    const d = new Date();
    d.setDate(d.getDate() - (10 + i));
    d.setHours(10 + i, 20, 0, 0);
    stmt.run(o[0], o[1], o[2], o[3], lxd_fmtDate(d));
  });
  // 10 条近 7 天订单，用于后台分页与趋势图演示
  for (let i = 0; i < 10; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (i % 7));
    d.setHours(9 + (i % 10), 15 + i, 0, 0);
    const no = 'DD20261127' + String(101 + i);
    stmt.run(no, users[i % users.length], 599 + i * 863, statuses[i % statuses.length], lxd_fmtDate(d));
  }
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 订单种子数据导入完成：13 条');
}

// 导入首页轮播种子数据（3 条启用 + 5 条停用，仅当表为空时执行）
function lxd_seedBanners() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_banners').get();
  if (row.n > 0) return;
  const list = lxd_readSeed('banners.json');
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_banners (lxd_img, lxd_title, lxd_sub, lxd_link, lxd_sort, lxd_active) VALUES (?, ?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  list.forEach(function (b, i) {
    stmt.run(b.img, b.title, b.sub, b.link, i + 1, 1);
  });
  // 5 条停用占位，便于后台演示启用 / 停用
  const offs = [
    ['living-modern.jpg', '原木单椅 · 午后小憩', '白橡木框架，棉麻软包', 'list.html?cat=living'],
    ['bedroom-simple.jpg', '卧室收纳 · 井然有序', '三门实木衣柜，大容量分层', 'list.html?cat=bedroom'],
    ['dining-nordic.jpg', '团圆餐叙 · 一桌四椅', '樱桃木色，温润雅致', 'list.html?cat=dining'],
    ['office-modern.jpg', '居家办公 · 静谧书房', '电动升降桌，久坐更健康', 'list.html?cat=office'],
    ['hero.jpg', '季节焕新 · 限时特惠', '全场实木家具限时7折', 'list.html?sort=hot']
  ];
  offs.forEach(function (b, i) {
    stmt.run(b[0], b[1], b[2], b[3], i + 4, 0);
  });
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 轮播种子数据导入完成：8 条（启用 3 条）');
}

// 导入首页 01 活动区种子数据（3 条启用 + 5 条停用，仅当表为空时执行）
function lxd_seedActivities() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_activities').get();
  if (row.n > 0) return;
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_activities (lxd_section, lxd_tag, lxd_save, lxd_price, lxd_pid, lxd_sort, lxd_active) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  // 与首页当前展示完全一致的活动商品（pid 对应 lxd_products 主键）
  const list = [
    ['01', '实木床热卖TOP1', '付款立省699元', 1299, 6],
    ['01', '超高质价比', '付款立省1556元', 2599, 10],
    ['01', '新款真皮沙发', '付款立省5371元', 8698, 3]
  ];
  list.forEach(function (a, i) {
    stmt.run(a[0], a[1], a[2], a[3], a[4], i + 1, 1);
  });
  // 5 条停用占位，便于后台演示启用 / 停用
  for (let i = 0; i < 5; i++) {
    stmt.run('01', '备选活动 ' + (i + 1), '付款立省' + (100 + i) + '元', 999 + i * 500, null, i + 4, 0);
  }
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 活动种子数据导入完成：8 条（启用 3 条）');
}

// 导入优惠券种子数据（店铺立减券 5 张 + 满额消费券 4 张，仅当表为空时执行）
function lxd_seedCoupons() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_coupons').get();
  if (row.n > 0) return;
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_coupons (lxd_group_key, lxd_amount, lxd_cond, lxd_sort, lxd_active) VALUES (?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  const shop = [[50, '满3500元减'], [100, '满6000元减'], [200, '满10000元减'], [400, '满15000元减'], [800, '满25000元减']];
  shop.forEach(function (c, i) {
    stmt.run('shop', c[0], c[1], i + 1, 1);
  });
  const full = [150, 250, 300, 600];
  full.forEach(function (amount, i) {
    stmt.run('full', amount, '', i + 1, 1);
  });
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 优惠券种子数据导入完成：9 条');
}

// 导入用户口碑种子数据（取真实评价前 8 条，仅当表为空时执行）
function lxd_seedReviews() {
  const row = lxd_db.prepare('SELECT COUNT(*) AS n FROM lxd_reviews').get();
  if (row.n > 0) return;
  const list = lxd_readSeed('reviews.json').slice(0, 8);
  const stmt = lxd_db.prepare(
    'INSERT INTO lxd_reviews (lxd_user, lxd_product, lxd_rate, lxd_text, lxd_time, lxd_sort, lxd_active) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  lxd_db.exec('BEGIN');
  list.forEach(function (r, i) {
    stmt.run(r.user, r.product, Number(r.rate) || 5, r.text, r.time, i + 1, 1);
  });
  lxd_db.exec('COMMIT');
  console.log('[lxd_db] 评价种子数据导入完成：' + list.length + ' 条');
}

// 创建默认管理员账号 lixingda / 123456（已存在则跳过）
function lxd_seedUsers() {
  const exists = lxd_db.prepare('SELECT lxd_id FROM lxd_users WHERE lxd_username = ?').get('lixingda');
  if (exists) return;
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = lxd_hashPassword('123456', salt);
  lxd_db.prepare(
    'INSERT INTO lxd_users (lxd_username, lxd_password_hash, lxd_salt, lxd_nickname, lxd_created_at) VALUES (?, ?, ?, ?, ?)'
  ).run('lixingda', hash, salt, '李兴达', lxd_fmtDate(new Date()));
  console.log('[lxd_db] 默认管理员已创建：lixingda / 123456');
}

// 迁移：为已存在的老库补齐扩展列（幂等，每次启动检测），并回填默认值
function lxd_migrateProducts() {
  const cols = lxd_db.prepare("PRAGMA table_info(lxd_products)").all().map(function (c) { return c.name; });
  var changed = false;
  if (cols.indexOf('lxd_badge') === -1) {
    lxd_db.exec("ALTER TABLE lxd_products ADD COLUMN lxd_badge TEXT DEFAULT ''");
    changed = true;
    console.log('[lxd_db] 迁移：lxd_products 新增列 lxd_badge');
  }
  if (cols.indexOf('lxd_promo') === -1) {
    lxd_db.exec("ALTER TABLE lxd_products ADD COLUMN lxd_promo TEXT DEFAULT ''");
    changed = true;
    console.log('[lxd_db] 迁移：lxd_products 新增列 lxd_promo');
  }
  if (cols.indexOf('lxd_params') === -1) {
    lxd_db.exec("ALTER TABLE lxd_products ADD COLUMN lxd_params TEXT DEFAULT ''");
    changed = true;
    console.log('[lxd_db] 迁移：lxd_products 新增列 lxd_params');
  }
  // 仅在本次新增列时回填默认值，避免覆盖用户后续在后台修改的内容
  if (changed) {
    lxd_db.prepare("UPDATE lxd_products SET lxd_badge = '最热' WHERE lxd_badge IS NULL OR lxd_badge = ''").run();
    lxd_db.prepare("UPDATE lxd_products SET lxd_promo = '限时抢7折,店长补贴' WHERE lxd_promo IS NULL OR lxd_promo = ''").run();
    var spaceMap = { living: '客厅', bedroom: '卧室', dining: '餐厅', office: '办公' };
    var upd = lxd_db.prepare('UPDATE lxd_products SET lxd_params = ? WHERE lxd_id = ?');
    lxd_db.prepare('SELECT lxd_id, lxd_cat FROM lxd_products WHERE lxd_params IS NULL OR lxd_params = \'\'').all().forEach(function (r) {
      var arr = [
        { k: '主材', v: '北美FAS级橡木 / 环保水性漆' },
        { k: '适用空间', v: spaceMap[r.lxd_cat] || '全屋' },
        { k: '售后', v: '7天无理由退换 · 3年质保' }
      ];
      upd.run(JSON.stringify(arr), r.lxd_id);
    });
    console.log('[lxd_db] 迁移：已回填默认角标、促销标签与产品参数');
  }
}

// 依次初始化表结构与全部种子数据
function lxd_init() {
  lxd_initSchema();
  lxd_migrateProducts();
  lxd_seedCategories();
  lxd_seedProducts();
  lxd_seedOrders();
  lxd_seedBanners();
  lxd_seedActivities();
  lxd_seedCoupons();
  lxd_seedReviews();
  lxd_seedUsers();
}

lxd_init();

module.exports = {
  lxd_db: lxd_db,
  lxd_db_file: lxd_db_file,
  lxd_hashPassword: lxd_hashPassword,
  lxd_fmtDate: lxd_fmtDate
};
