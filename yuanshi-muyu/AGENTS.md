# agents.md · 项目开发规则

> 项目：木语家居（源氏木语风格移动端电商网站）
> 姓名：李兴达　学号：24002120311
> 适用对象：所有参与本项目的开发者与 AI 编程助手

## 一、命名约定（姓名缩写：lxd / li）

> 本人姓名：李兴达（学号 24002120311），姓名缩写统一取 **lxd**（拼音首字母），前端短前缀使用 **li**。
> 凡本人编写的接口、数据表、字段、变量、文件与文档，命名中必须体现该缩写，便于区分作者与归属。

| 对象 | 命名规则 | 示例 |
| --- | --- | --- |
| 前端 CSS 类名、id、自定义属性 | `li_` 开头 | `.li_card`、`#liHot`、`--li_primary` |
| 前端 JS 变量 / 函数 / 全局对象 | `li_` 开头，或挂在 `LI` 命名空间 | `li_page`、`LI.queryProducts()` |
| localStorage / sessionStorage 键 | `li_` 开头 | `li_cart`、`li_fav`、`li_user` |
| 后端路由文件名、Node 变量 / 函数 | `lxd_` 开头 | `routes/lxd_api.js`、`lxd_requireAuth()` |
| **接口路径** | `/api/` 之后必须带 `lxd_` 资源段 | `/api/lxd_products/list`、`/api/lxd_admin/orders/add` |
| 数据库名、表名、字段名、索引名 | `lxd_` 开头 | `lxd_muyu`、`lxd_products`、`lxd_order_no` |
| 请求 / 响应中的业务字段 | `lxd_` 开头（`code`、`message`、`data` 除外） | `lxd_keyword`、`lxd_page` |
| 本地存储的临时键（已领券、地址等） | `li_` 开头 | `li_coupons`、`li_address` |
| 文档文件 | `学号-姓名-主题.md` | `24002120311-李兴达-interface.md` |
| Git 提交信息 | `<type>(lxd): <简述>` 或 `<type>(模块): <简述>` | `feat(lxd): 新增优惠券列表接口` |
| 文件名、目录名 | 英文小写 + 下划线/短横线，禁止汉字（文档类除外） | `lxd_admin.css`、`lxd-chat.html` |

补充规则：

- **接口归属标注**：每个接口在文档中必须标注「李兴达 · lxd」，新增接口路径一律带 `lxd_` 资源段；已上线的 49 个既有接口（如 `/api/products/list`）保持路径不变以兼容线上页面，不强制重命名，但文档中需注明其作者与所属模块。
- **禁止占用他人前缀**：不得使用他人姓名缩写（如 `wang_`、`zhang_`）为自己新建的表、字段、接口命名。
- **接口风格**：统一 `/api/` 前缀，RESTful 风格——资源名 + 请求方法表达语义（GET 查询、POST 新增、PUT 修改、PATCH 局部更新、DELETE 删除）。
- **标识唯一性**：同一模块内的表名、接口资源名、CSS 类名不得重复，新增前先全文检索确认。

## 二、目录约定

```text
yuanshi-muyu/
├── index.html ~ *.html     # 前台页面（后台管理 admin.html 单独计算）
├── css/                    # 样式，主样式表固定为 lixingda.css
├── js/                     # 公共脚本与页面脚本
├── data/                   # 兜底 JSON 数据（离线演示用）
├── img/                    # 图片素材（全部本地）
├── icons/                  # iconfont 图标字体（全部本地）
├── backend/                # Express 接口服务（端口 8311）
│   ├── server.js           # 服务入口
│   ├── routes/             # 路由模块
│   ├── db/                 # SQLite 数据库文件
│   └── .env                # 密钥配置（禁止提交）
├── agents.md               # 本文件
├── README.md               # 项目说明与运行步骤
└── 24002120311-李兴达-*.md  # 提示词 / 接口 / 数据库文档
```

## 三、代码风格

- 原生 HTML5 + CSS3 + ES6，禁止使用 Vue / React / jQuery / Bootstrap 等框架。
- 除本地 ECharts、iconfont 外，禁止通过 CDN 引入任何在线资源。
- 每个文件头部必须包含注释：姓名、学号、时间、大模型；每个 JS 函数上方写一行功能注释。
- 使用 2 空格缩进，字符串统一单引号（JS），CSS 使用 `--li_` 前缀自定义变量。
- 所有接口返回统一结构：`{ "code": 0, "message": "ok", "data": ... }`，失败时 `code` 非 0。
- 前端请求统一走 `LI.request`（或 fetch 封装），数据与错误信息输出到浏览器控制台。

## 四、安全约定

- `backend/.env` 保存数据库与 AI 密钥，必须存在于 `.gitignore` 中，禁止提交或写入文档。
- 后台接口必须校验 `Authorization: Bearer <token>`，未登录返回 401，前端统一跳转登录页。
- 密码使用 `crypto.scrypt` 加盐哈希存储，禁止明文。

## 五、接口与文档约定

- 新增或修改接口，必须同步更新 `24002120311-李兴达-interface.md`，每条包含：接口名称、请求方法、路径、参数、返回示例、作者（李兴达 · lxd）。
- 文档中的接口清单按模块分组（前台公开 / 后台管理 / AI / 知识库），并注明接口总数。
- 所有接口返回结构固定为 `{ code, message, data }`，`data` 内字段沿用 `lxd_` 命名。
- 前端新增页面若调用接口，必须同时提供本地 JSON 兜底（`data/*.json`）或内置 `LI._DB`，保证纯静态托管下页面不空白。

## 六、数据库约定

- 数据库文件固定在 `backend/db/muyu.db`，所有表名以 `lxd_` 开头，字段名同样以 `lxd_` 开头。
- 每张新建表必须写入不少于 8 条真实业务测试数据，禁止空表交付。
- 新增或修改表结构，必须同步更新 `24002120311-李兴达-database.md`，写明表名、用途、字段类型、约束与示例数据。
- 对外提供 MySQL 查看版时，统一导出到 `backend/db/muyu_mysql.sql`，库名 `lxd_muyu`，字符集 `utf8mb4`。

