# 诚信二手车网站

基于 Astro 的简单二手车网站（简体中文），部署在 Cloudflare Workers 上。

## 日常更新（不需要改代码）

| 想做的事 | 改哪里 |
| :-- | :-- |
| 改网站名称、电话、微信、地址 | `src/consts.ts` |
| 上架新车 | 在 `src/content/cars/` 新建一个 `.md` 文件（复制现有的一份再修改最省事） |
| 标记已售 | 在该车文件顶部加上 `sold: true` |
| 下架车辆 | 删除该车的 `.md` 文件 |
| 车辆图片 | 把图片放进 `public/cars/`，然后写 `heroImage: "/cars/文件名.jpg"` |
| 关于我们页面 | `src/pages/about.astro` |

文件名就是网址：`src/content/cars/honda-civic-2020.md` → `/cars/honda-civic-2020/`。
文件名请只用英文小写字母、数字和连字符。

车辆文件顶部 `---` 之间的字段：`title`、`description`、`listedDate`（如 `2026-11-01`）为必填；
`price`（万元）、`year`、`mileage`（万公里）不填时显示"待定"，填写时必须是数字、不要加引号；
`transmission`、`fuel`、`color`、`heroImage`、`sold` 为选填。以 `#` 开头的行会被忽略。
图片建议宽 1600 像素左右，并去除手机照片中的定位信息。

## 发布前检查

```bash
npm install        # 第一次使用时
npm run dev        # 本地预览：http://localhost:4321
npm run check      # 构建 + 类型检查 + Cloudflare 试部署（不会真正上线）
npm run deploy     # 正式发布到 Cloudflare（需先运行 npm run build）
```

如果某辆车的字段写错（例如缺少价格），`npm run build` 会报错并指出是哪个文件，网站不会被发布成坏的版本。

---

# Astro Starter Kit: Blog

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/cloudflare/templates/tree/main/astro-blog-starter-template)

![Astro Template Preview](https://github.com/withastro/astro/assets/2244813/ff10799f-a816-4703-b967-c78997e8323d)

<!-- dash-content-start -->

Create a blog with Astro and deploy it on Cloudflare Workers as a [static website](https://developers.cloudflare.com/workers/static-assets/).

Features:

- ✅ Minimal styling (make it your own!)
- ✅ 100/100 Lighthouse performance
- ✅ SEO-friendly with canonical URLs and OpenGraph data
- ✅ Sitemap support
- ✅ RSS Feed support
- ✅ Markdown & MDX support
- ✅ Built-in Observability logging

<!-- dash-content-end -->

## Getting Started

Outside of this repo, you can start a new project with this template using [C3](https://developers.cloudflare.com/pages/get-started/c3/) (the `create-cloudflare` CLI):

```bash
npm create cloudflare@latest -- --template=cloudflare/templates/astro-blog-starter-template
```

A live public deployment of this template is available at [https://astro-blog-starter-template.templates.workers.dev](https://astro-blog-starter-template.templates.workers.dev)

## 🚀 Project Structure

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

The `src/content/` directory contains "collections" of related Markdown and MDX documents. Use `getCollection()` to retrieve posts from `src/content/blog/`, and type-check your frontmatter using an optional schema. See [Astro's Content Collections docs](https://docs.astro.build/en/guides/content-collections/) to learn more.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                           | Action                                           |
| :-------------------------------- | :----------------------------------------------- |
| `npm install`                     | Installs dependencies                            |
| `npm run dev`                     | Starts local dev server at `localhost:4321`      |
| `npm run build`                   | Build your production site to `./dist/`          |
| `npm run preview`                 | Preview your build locally, before deploying     |
| `npm run astro ...`               | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help`         | Get help using the Astro CLI                     |
| `npm run build && npm run deploy` | Deploy your production site to Cloudflare        |
| `npm wrangler tail`               | View real-time logs for all Workers              |

## 👀 Want to learn more?

Check out [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Credit

This theme is based off of the lovely [Bear Blog](https://github.com/HermanMartinus/bearblog/).
