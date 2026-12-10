-- 木语家居 数据库导出（MySQL 8.0 兼容）
-- 来源：backend/db/muyu.db（SQLite）
-- 姓名：李兴达 | 学号：24002120311 | 时间：2026-12-04
-- 用法：mysql -u root -p < muyu_mysql.sql，或在 Navicat/Workbench 中运行本文件

CREATE DATABASE IF NOT EXISTS `lxd_muyu` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `lxd_muyu`;

-- ----------------------------
-- lxd_categories
-- ----------------------------
DROP TABLE IF EXISTS `lxd_categories`;
CREATE TABLE IF NOT EXISTS `lxd_categories` (
  `lxd_id` INT NOT NULL AUTO_INCREMENT,
  `lxd_key` VARCHAR(64) NOT NULL,
  `lxd_name` VARCHAR(64) NOT NULL,
  `lxd_icon` VARCHAR(255) DEFAULT '',
  PRIMARY KEY (`lxd_id`),
  UNIQUE KEY `uk_key` (`lxd_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品分类';

INSERT INTO `lxd_categories` (`lxd_id`, `lxd_key`, `lxd_name`, `lxd_icon`) VALUES
  (1, 'living', '客厅系列', 'living.png'),
  (2, 'bedroom', '卧室系列', 'bedroom.png'),
  (3, 'dining', '餐厅系列', 'dining.png'),
  (4, 'office', '办公系列', 'office.png');

-- ----------------------------
-- lxd_products
-- ----------------------------
DROP TABLE IF EXISTS `lxd_products`;
CREATE TABLE IF NOT EXISTS `lxd_products` (
  `lxd_id` INT NOT NULL AUTO_INCREMENT,
  `lxd_name` VARCHAR(100) NOT NULL,
  `lxd_cat` VARCHAR(32) NOT NULL,
  `lxd_price` DECIMAL(10,2) NOT NULL DEFAULT 0,
  `lxd_stock` INT NOT NULL DEFAULT 0,
  `lxd_sales` INT NOT NULL DEFAULT 0,
  `lxd_rating` DECIMAL(2,1) NOT NULL DEFAULT 5,
  `lxd_img` VARCHAR(255) DEFAULT '',
  `lxd_desc` TEXT,
  `lxd_sub` VARCHAR(255) DEFAULT '',
  `lxd_old` DECIMAL(10,2) DEFAULT 0,
  `lxd_tag` VARCHAR(32) DEFAULT '',
  `lxd_badge` VARCHAR(32) DEFAULT '',
  `lxd_promo` VARCHAR(255) DEFAULT '',
  `lxd_params` TEXT,
  PRIMARY KEY (`lxd_id`),
  KEY `idx_cat` (`lxd_cat`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='商品表';

INSERT INTO `lxd_products` (`lxd_id`, `lxd_name`, `lxd_cat`, `lxd_price`, `lxd_stock`, `lxd_sales`, `lxd_rating`, `lxd_img`, `lxd_desc`, `lxd_sub`, `lxd_old`, `lxd_tag`, `lxd_badge`, `lxd_promo`, `lxd_params`) VALUES
  (1, '云朵现代简约沙发', 'living', 3299, 86, 1832, 4.9, 'sofa-modern.png', '高回弹海绵坐感，可拆洗布艺面料，扶手圆润包边，适合中小户型客厅。', '北美橡木框架·布艺软包', 4299, '热卖', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"客厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (2, 'L型转角布艺沙发', 'living', 4599, 52, 1267, 4.8, 'l-sofa.jpg', 'L型贵妃位设计，座深舒适，可折叠储物脚踏，大客厅首选。', '贵妃榻·实木高脚', 5599, '热卖', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"客厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (3, '皮质单人休闲沙发', 'living', 2199, 40, 934, 4.9, 'leather-sofa.jpg', '头层牛皮触感细腻，可调节靠背，摇椅功能，午休看书都惬意。', '头层牛皮·可躺可摇', 2699, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"客厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (4, '大理石纹岩板茶几', 'living', 1299, 120, 2104, 4.8, 'marble-table.jpg', '岩板台面耐磨防烫，下置双层储物格，简约不占地。', '天然纹理·储物抽屉', 1699, '新品', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"客厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (5, '现代实木电视柜', 'living', 1699, 76, 1508, 4.7, 'tv-cabinet.jpg', '北美橡木直拼，双抽双门，走线孔设计，承重稳固。', '原木色·大容量抽屉', 2099, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"客厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (6, '实木双人床', 'bedroom', 4599, 63, 2890, 4.9, 'bed-solid.png', '新西兰松木排骨架，齐边可贴墙，承重稳固，简约耐看。', '北美橡木·齐边设计', 5699, '爆款', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"卧室"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (7, '三门实木衣柜', 'bedroom', 5999, 30, 1120, 4.8, 'wardrobe.png', '三门对开，可调节层板，挂衣区充足，环保水性漆。', '原木色·大容量', 7399, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"卧室"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (8, '实木床头柜', 'bedroom', 699, 150, 3456, 4.8, 'nightstand.png', '小巧实用，圆角设计，可放床头小物，原木温润。', '原木色·单抽单开', 899, '热卖', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"卧室"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (9, '实木梳妆台', 'bedroom', 1999, 44, 876, 4.7, 'dresser.jpg', '自带化妆镜，三抽收纳，桌角圆润，卧室梳妆两相宜。', '带镜·三抽收纳', 2499, '新品', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"卧室"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (10, '简约卧室系列套装', 'bedroom', 10999, 18, 356, 4.9, 'bedroom-simple.jpg', '床、床头柜、衣柜一价配齐，风格统一，省心省力。', '床+柜+床头柜组合', 13999, '套装', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"卧室"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (11, '实木伸缩餐桌', 'dining', 2899, 58, 1674, 4.8, 'dining-table.jpg', '1.2米可伸至1.6米，轻松应对家庭聚餐，原木温润。', '北美橡木·可伸缩', 3599, '热卖', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"餐厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (12, '布艺餐椅', 'dining', 459, 200, 5230, 4.8, 'fabric-chair.jpg', '软包坐垫舒适，实木椅腿稳固，多色可选。', '软包坐垫·实木腿', 599, '爆款', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"餐厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (13, '实木餐边柜', 'dining', 2199, 66, 989, 4.7, 'sideboard.jpg', '长虹玻璃柜门，内置层板，收纳餐具酒具，台面可作水吧。', '大容量·长虹玻璃', 2699, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"餐厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (14, '高脚吧台椅', 'dining', 359, 130, 2130, 4.6, 'bar-stool.jpg', '吧台/岛台绝配，可旋转座面，脚踏设计更舒适。', '原木·可旋转', 459, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"餐厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (15, '北欧餐厅系列套装', 'dining', 4999, 25, 745, 4.8, 'dining-nordic.jpg', '餐桌配四把餐椅，风格统一，樱桃木色温润雅致。', '餐桌+四椅组合', 6399, '套装', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"餐厅"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (16, '电动升降办公桌', 'office', 2799, 70, 1560, 4.9, 'lift-desk.jpg', '双电机静音升降，三档记忆高度，久坐健康之选。', '双电机·记忆高度', 3499, '新品', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"办公"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (17, '人体工学椅', 'office', 1899, 90, 2340, 4.9, 'ergo-chair.png', '自适应腰靠，4D扶手，网布透气，久坐不累。', '腰靠·扶手可调', 2399, '爆款', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"办公"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (18, '实木书柜', 'office', 2499, 55, 1120, 4.8, 'bookshelf.jpg', '开放格设计，可调节层板，储物展示两相宜。', '开放格·大容量', 2999, '', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"办公"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (19, '实木会议桌', 'office', 6999, 12, 210, 4.8, 'meeting-table.jpg', '大板直拼桌面，多人会议适用，原木大气沉稳。', '大板直拼·沉稳', 8599, '套装', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"办公"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]'),
  (20, '现代办公系列套装', 'office', 8999, 20, 468, 4.8, 'office-modern.jpg', '办公桌、人体工学椅、书柜一站配齐，办公更高效。', '桌+椅+书柜组合', 10999, '套装', '最热', '限时抢7折,店长补贴', '[{"k":"主材","v":"北美FAS级橡木 / 环保水性漆"},{"k":"适用空间","v":"办公"},{"k":"售后","v":"7天无理由退换 · 3年质保"}]');

-- ----------------------------
-- lxd_orders
-- ----------------------------
DROP TABLE IF EXISTS `lxd_orders`;
CREATE TABLE IF NOT EXISTS `lxd_orders` (
  `lxd_id` INT NOT NULL AUTO_INCREMENT,
  `lxd_no` VARCHAR(64) NOT NULL,
  `lxd_user` VARCHAR(64) NOT NULL,
  `lxd_amount` DECIMAL(10,2) NOT NULL DEFAULT 0,
  `lxd_status` VARCHAR(32) NOT NULL DEFAULT '待发货',
  `lxd_created_at` VARCHAR(32) NOT NULL,
  PRIMARY KEY (`lxd_id`),
  UNIQUE KEY `uk_no` (`lxd_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='订单表';

INSERT INTO `lxd_orders` (`lxd_id`, `lxd_no`, `lxd_user`, `lxd_amount`, `lxd_status`, `lxd_created_at`) VALUES
  (1, 'DD20261001001', '李兴达', 4599, '配送中', '2026-11-17 10:20:00'),
  (2, 'DD20261002008', '李兴达', 2199, '已签收', '2026-11-16 11:20:00'),
  (3, 'DD20261003015', '王思雨', 1299, '已签收', '2026-11-15 12:20:00'),
  (4, 'DD20261127101', '李兴达', 599, '待付款', '2026-11-27 09:15:00'),
  (5, 'DD20261127102', '张一凡', 1462, '待发货', '2026-11-26 10:16:00'),
  (6, 'DD20261127103', '王思雨', 2325, '配送中', '2026-11-25 11:17:00'),
  (7, 'DD20261127104', '刘洋', 3188, '已签收', '2026-11-24 12:18:00'),
  (8, 'DD20261127105', '陈晓', 4051, '退款售后', '2026-11-23 13:19:00'),
  (9, 'DD20261127106', '赵敏', 4914, '待付款', '2026-11-22 14:20:00'),
  (10, 'DD20261127107', '孙悦', 5777, '待发货', '2026-11-21 15:21:00'),
  (11, 'DD20261127108', '周涛', 6640, '配送中', '2026-11-27 16:22:00'),
  (12, 'DD20261127109', '李兴达', 7503, '已签收', '2026-11-26 17:23:00'),
  (13, 'DD20261127110', '张一凡', 8366, '退款售后', '2026-11-25 18:24:00');

-- ----------------------------
-- lxd_users
-- ----------------------------
DROP TABLE IF EXISTS `lxd_users`;
CREATE TABLE IF NOT EXISTS `lxd_users` (
  `lxd_id` INT NOT NULL AUTO_INCREMENT,
  `lxd_username` VARCHAR(64) NOT NULL,
  `lxd_password_hash` VARCHAR(255) NOT NULL,
  `lxd_salt` VARCHAR(64) NOT NULL,
  `lxd_nickname` VARCHAR(64) DEFAULT '',
  `lxd_created_at` VARCHAR(32) NOT NULL,
  PRIMARY KEY (`lxd_id`),
  UNIQUE KEY `uk_username` (`lxd_username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

INSERT INTO `lxd_users` (`lxd_id`, `lxd_username`, `lxd_password_hash`, `lxd_salt`, `lxd_nickname`, `lxd_created_at`) VALUES
  (1, 'lixingda', '216e1603f068aada5554fc5043e7ab15b35013d9bc12758f22d84542dd87e60e2a1a97294a15fc0d5c949a34bc37f291af2dad94d2279de01bd140569fabd0f2', 'dc42ba61786a30e9a1a517dd3e9f7438', '李兴达', '2026-11-27 22:10:17');

