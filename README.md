# 🎯 秋招投递追踪系统

一个帮助应届生**记录、追踪和总结**秋招投递情况的全栈 Web 应用。

- 投递记录：公司、岗位、渠道、城市、薪资、内推人等一键管理
- 流程追踪：待投递 → 笔试 → 一面/二面/三面/HR面 → Offer/被拒，状态流转自动记录日期
- 面试笔记：每轮面试的复盘内容、问题记录、自评，随时回看
- 数据总结：看板统计、状态分布、投递趋势、流程转化漏斗，用数据复盘秋招
- 数据导出：Excel（xlsx）、CSV、JSON 备份一键导出，支持导入恢复

## 🛠 技术栈

| 端 | 技术 |
|---|---|
| 前端 | React 19 · TypeScript · Vite 8 · Ant Design 6 · ECharts 6 · React Router 7 |
| 后端 | Java 17 · Spring Boot 4 · MyBatis-Plus 3.5 · MySQL 8 |
| 部署 | GitHub Pages（前端）· GitHub Actions |

## 📁 项目结构

```
qiuzhao-tracker/
├── README.md
├── .github/workflows/deploy.yml   # 前端 GitHub Pages 自动部署
└── code/
    ├── frontend/                  # React + TypeScript + Vite
    │   └── src/
    │       ├── api/               # axios 接口封装
    │       ├── components/        # 组件（布局/看板/列表/详情/图表）
    │       ├── pages/             # 页面（看板/列表/详情/统计/设置）
    │       ├── hooks/             # 数据加载 hooks
    │       └── types/             # 领域类型定义
    └── backend/                   # Spring Boot + MyBatis-Plus
        └── src/main/java/com/qiuzhao/
            ├── controller/        # REST 接口
            ├── service/           # 业务逻辑
            ├── mapper/            # MyBatis-Plus Mapper
            ├── entity/            # 实体
            ├── dto/               # 请求/响应对象
            └── config/            # 配置（CORS、分页、JSON 处理器）
```

## 🚀 快速开始

### 前置要求
- Node.js 20.19+
- JDK 17+
- MySQL 8

### 1. 初始化数据库

```bash
mysql -u root -p < code/backend/src/main/resources/sql/init.sql
```

### 2. 配置数据库密码

```bash
# 复制示例配置并填入你的 MySQL 密码（此文件已被 .gitignore 排除，不会上传）
cp code/backend/src/main/resources/application-local.example.yml \
   code/backend/src/main/resources/application-local.yml
```

### 3. 启动后端（端口 8080）

```bash
cd code/backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
# Windows 下也可直接运行 run.cmd
```

### 4. 启动前端（端口 5173）

```bash
cd code/frontend
npm install
npm run dev
```

打开 <http://localhost:5173> 即可使用。

## 📦 部署

前端通过 GitHub Actions 自动部署到 GitHub Pages：

1. 将仓库推送到 GitHub（默认分支 `main`）
2. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**
3. 推送后 Actions 自动构建并发布前端

后端如需对外提供服务，可后续部署到云服务器或容器平台（如 Docker / 云主机）。

## 🔌 API 概览

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/applications` | 分页列表 + 筛选 |
| GET | `/api/applications/{id}` | 详情（含面试笔记） |
| POST | `/api/applications` | 新增投递 |
| PUT | `/api/applications/{id}` | 编辑投递 |
| DELETE | `/api/applications/{id}` | 删除投递 |
| PATCH | `/api/applications/{id}/status` | 状态流转 |
| POST/PUT/DELETE | `/api/applications/{id}/notes[/{noteId}]` | 面试笔记管理 |
| GET | `/api/stats/summary` | 看板汇总 |
| GET | `/api/stats/trend` | 每周投递趋势 |
| GET | `/api/applications/export/csv` | 导出 CSV |

## ⚠️ 说明

- 数据库密码仅保存在本地的 `application-local.yml`，不会提交到 Git
- 项目持续迭代中，欢迎提出建议或提交 PR
