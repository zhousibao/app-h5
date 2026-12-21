# 项目信息

- 技术栈：Vite 8、React 19、TypeScript、React Router、Zustand、SCSS。
- 样式方案：使用 SCSS Modules，全局样式位于 `src/index.module.scss`，组件与页面样式使用同目录的 `index.module.scss` 文件。
- 路由方案：`BrowserRouter` + 嵌套路由，全局布局位于 `src/components/app-layout`。
- 当前页面路由：`/`、`/zustand`、`/lifecycle`、`/about`。
- 路由状态：各路由通过同目录的 `store.ts` 管理 Zustand 状态，例如 `src/pages/zustand-demo/store.ts` 和 `src/pages/lifecycle/store.ts`。
- 包管理器：统一使用 `pnpm`。

# 项目约定

## 文件与目录命名

- 新增文件与目录统一使用小写加中划线（kebab-case），例如 `lifecycle-parent`、`menu-items.ts`。
- 框架约定的入口和配置文件保持惯例，例如 `src/main.tsx`、`package.json`、`vite.config.ts`。

## React 组件

- React 组件导出名称必须与当前文件夹名对应的大驼峰（PascalCase）名称一致。
- 目录名仍保持小写加中划线，例如 `not-found` 导出 `NotFound`，`menu` 导出 `Menu`，不要附加 `Page` 等后缀。
- 优先使用函数组件和 React Hooks；需要验证类组件生命周期时可以使用类组件。
- 组件必须带明确的 TypeScript 类型，禁止使用 `any`。

## 组件与页面目录

- 全局组件统一放在 `src/components/<component-name>/` 下，目录内包含 `index.tsx` 和 `index.module.scss` 文件。
- 页面统一放在 `src/pages/<page-name>/` 下，目录内包含 `index.tsx` 和 `index.module.scss` 文件。
- 页面专属组件统一放在对应页面的 `components` 目录下，例如 `src/pages/lifecycle/components/lifecycle-parent/index.tsx`。
- 路由专属的组件、样式、`store.ts`、`types.ts` 等内容全部放在对应路由目录下，不拆分到全局 `src/components`、`src/store` 或 `src/types`。
- 每个组件或页面必须拥有独立目录，并在 `index.tsx` 中导出与目录名对应的大驼峰组件。

## 样式

- 项目样式统一使用 SCSS Modules，组件与页面样式文件统一命名为 `index.module.scss`。
- 只有全局变量、基础样式和通用工具类放在 `src/index.module.scss`。
- 页面或组件专属样式必须放在对应的 `index.module.scss` 中。
- 使用 CSS Modules 默认导入：`import style from "./index.module.scss"`，类名通过 `style.className` 访问，不使用样式副作用导入。

## 依赖与验证

- 安装依赖优先使用 `pnpm`。
- 在 `package.json` 中添加新的生产依赖前必须先确认。
- 修改完成后对 TypeScript、TSX、JSON、Markdown 和 SCSS 运行 Prettier，样式同时通过 `pnpm build` 编译校验。
- 修改完成后至少执行 `pnpm build` 和 `pnpm lint` 验证。
