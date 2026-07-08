# reading-list-demo

一个记录个人读书清单的小工具：添加书籍、按状态（想读/在读/已读）筛选、给喜欢的书标星收藏。后端 Express + JSON 文件存储，前端原生 HTML/JS，不依赖任何框架。项目约定见 `CLAUDE.md`。

## 已知问题

- **收藏按钮点了没反应**：点星标后界面没有变化，刷新页面也没有保存上，需要排查是前端没发请求、后端没处理成功，还是别的原因，并修复。
- **缺一个按书名搜索的功能**：书单条目多了以后需要能按标题关键词过滤，目前没有这个入口，需要在合适的位置补上（后端接口 + 前端界面）。

可以把这个仓库交给 Coding Agent，让它读一遍代码和 `CLAUDE.md` 里的项目约定，自己定位问题、修复，并补上缺的功能。

## 运行

```bash
npm install
npm start
# 打开 http://localhost:3000
```

## 目录结构

```
reading-list-demo/
├── CLAUDE.md       # 项目约定（技术栈、数据格式、id 规则）
├── server.js       # Express 后端
├── data.json       # 书籍数据，JSON 文件持久化
└── public/
    └── index.html  # 前端页面，原生 HTML + JS
```
