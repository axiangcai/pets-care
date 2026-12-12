# 项目说明

## 项目概况

- 项目名称：`pets-care`（`package.json` 中的名称）。
- 项目类型：使用 Next.js App Router 构建的中文宠物洗护门店展示页。
- 当前唯一应用路由为 `/`，主体内容位于 `app/page.tsx`。
- 页面品牌名称为“尾巴日记”，文案与展示聚焦狗狗洗护、造型及日常护理。
- 当前仓库没有后端、数据库、API 路由或自动化测试文件；预约表单仅在前端生成本地提示，不会发送、保存或实际确认预约。

## 技术栈与版本

- Next.js：安装锁定版本 `16.5.1`；`package.json` 使用 `latest` 声明，具体安装版本由 `package-lock.json` 决定。
- React / React DOM：锁文件当前安装版本为 `19.3.1`。
- TypeScript：锁文件当前安装版本为 `6.0.3`，开启严格类型检查。
- CSS：页面样式写在 `app/globals.css`；仓库配置 Tailwind CSS 4 PostCSS 插件，但页面主体使用自定义 CSS 类。
- ESLint：ESLint 9，结合 Next.js Core Web Vitals 与 TypeScript 配置。
- 包管理器：npm（存在 `package-lock.json`）。

## 目录与文件职责

| 路径 | 用途 |
| --- | --- |
| `app/page.tsx` | 首页全部区块、静态内容、轮播/菜单/评价交互、预约意向表单。 |
| `app/layout.tsx` | 根布局、全局 CSS 引入、中文页面语言与 SEO 元数据。 |
| `app/globals.css` | 设计变量、版面、组件样式、响应式断点和减少动态效果设置。 |
| `public/images/` | 首页使用的门店场景图与宠物头像素材。 |
| `public/images/SOURCES.md` | 宠物头像图片的来源和许可说明。 |
| `pets_dog.md` | 常见宠物狗品种参考资料。 |
| `pets_cat.md` | 常见宠物猫品种参考资料；目前不是首页展示内容。 |
| `package.json` / `package-lock.json` | 依赖、脚本及 npm 安装锁定信息。 |
| `next.config.ts` | Next.js 配置；当前为空配置。 |
| `postcss.config.mjs` | 注册 `@tailwindcss/postcss`。 |
| `eslint.config.mjs` | ESLint 配置。 |
| `tsconfig.json` | TypeScript 编译器配置。 |
| `AGENTS.md` | 仓库已有的 Next.js Agent 说明；包含阅读本地 Next.js 文档和保留自动生成提示的要求。 |
| `AGENT.md` | 本文件：项目现状与维护说明。 |

## 首页内容与交互

首页从上到下包含：顶部提示条、主导航、主视觉和门店图片轮播、服务承诺、服务价格卡、护理理念、客户评价轮播、预约与门店联系信息、页脚。

- 主导航和主要按钮使用页内锚点导航。
- 门店图轮播包含前台、洗护区、用品展示区三张图，支持箭头和圆点切换；默认每 6 秒自动切换，鼠标悬停或键盘焦点进入时暂停，并尊重系统减少动态效果偏好。
- 评价区有 6 条写在 `app/page.tsx` 中的静态示例评价，支持箭头、圆点和自动轮播；默认每 5.2 秒切换，悬停/聚焦时暂停。
- 移动端导航由组件内状态控制展开与关闭。
- 预约表单使用浏览器原生必填校验及 `FormData` 读取字段。提交时阻止默认提交，只更新页面状态文字，并明确告知需要连接门店预约系统后才能正式接收预约。
- 页面展示的门店地址、联系电话、营业时间、价格、评价和预约说明均为当前源码中的页面内容；如用于真实营业，应由项目维护者核实其准确性。

## 图片资源

- 门店图片：`pet-shop-reception.png`、`pet-shop-grooming.png`、`pet-shop-retail.png`，直接从 `public/images/` 通过 `/images/...` 路径引用。
- 宠物头像：`pet-avatar-golden.webp`、`pet-avatar-bichon.webp`、`pet-avatar-corgi.webp`。`public/images/SOURCES.md` 记录这些文件于 2026 年 12 月 9 日从 Unsplash 下载及其来源。
- 页面通过 `next/image` 显示这些本地静态图片；添加新图时，应确认路径、替代文本和尺寸信息正确，并同步维护来源记录。

## 本地开发与检查

```bash
npm install
npm run dev
```

可用脚本：

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动 Next.js 开发服务器。 |
| `npm run build` | 执行生产构建（显式使用 `--webpack`）。 |
| `npm run start` | 启动已有的生产构建。 |
| `npm run lint` | 使用 ESLint 检查项目。 |

项目没有定义独立测试脚本或测试套件。修改后至少根据改动运行 `npm run lint`；涉及页面、类型或构建配置时运行 `npm run build`。

## 维护约定

1. 修改 Next.js 代码前，先从当前安装包的 `node_modules/next/dist/docs/` 阅读对应版本的相关指南；此项目的 Next.js 版本和 API 可能随依赖锁文件变化，不要只依赖其他版本的经验。
2. `AGENTS.md` 要求保留 `next dev` 生成的 Next.js Agent 提示区块。不要为了清理差异而删除；生成机制位于 `node_modules/next/dist/server/lib/generate-agent-files.js`。
3. 当前 `app/page.tsx` 顶部声明了 `"use client"`，因为整页使用 React 状态、效果和浏览器 API。若将页面拆分或迁移交互，需按本地 Next.js 文档处理 Server/Client Component 边界。
4. 全局样式统一入口为 `app/globals.css`。该文件目前包含大量页面样式，调整视觉布局时先检查已有类名和移动端媒体查询，避免重复或相互覆盖。
5. 价格、营业信息、评价、预约确认逻辑和猫狗品种资料都是不同类型的内容：更新时确认目标文件，避免把静态示例误认为实时业务数据。
6. 环境文件已由 `.gitignore` 排除（保留 `.env.example`）；如未来接入后端服务或密钥，应使用服务端环境变量，不能把私密值放入客户端代码。

