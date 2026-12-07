# Daniel

[中文主页](https://mousse23333.github.io/zh/) · [English homepage](https://mousse23333.github.io/) · [中文手记](https://mousse23333.github.io/zh/notes/) · [Notes](https://mousse23333.github.io/notes/)

## 写一篇手记

1. 打开中文手记目录，点 **写手记**。英文目录的 **Write a note** 也会打开对应文件夹。使用有仓库写入权限的 GitHub 账号登录。
2. 给文件起一个简短的名字，例如 `small-observations.md`。填写标题、一句话摘要、实际日期和正文。
3. 提交到 `main`。GitHub 会发布文章，把它加入对应语言的目录，并在首页列出最近三篇。

```markdown
---
title: "一次观察"
summary: "记下下一次实验要检验的一个问题。"
date: 2026-12-07
---

在这里写正文。可使用小标题、链接、列表和图片。
```

可先发一种语言。在 `src/notes/zh/` 和 `src/notes/en/` 使用**相同文件名**，两篇译文就会互相链接。仅有一种语言时，语言按钮会通往另一种语言的手记目录。文件名决定永久网址，修改标题不会改变链接。这里提交的手记是公开的。

## 维护主页

- 在 `src/_data/home.json` 编辑两种语言的简介和项目。新增项目只需添加一条记录，附上地址、中英文标题和描述；已有的插画标识可复用。
- `src/_data/site.json` 存放署名、站点地址和导航文案。共享排版在 `src/_includes/` 和 `styles.css`。
- 用 Node.js 24 执行 `npm ci`，然后用 `npm start` 本地预览。运行 `npm run build` 生成 `_site/`。GitHub Pages 只发布生成后的静态文件。

## Writing in English

Open [Notes](https://mousse23333.github.io/notes/) and choose **Write a note**. Give the Markdown file a short name and fill in the title, summary and publication date. Committing to `main` publishes the entry. Add a Chinese version with the same filename whenever you like.
