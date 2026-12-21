# 项目信息

- 技术栈：Vite 8、React 19、TypeScript、React Router、Zustand、Sass。
- 样式方案：全局样式位于 `src/index.sass`，组件与页面样式使用同目录的 `index.sass` 文件。
- 路由方案：`BrowserRouter` + 嵌套路由，全局布局位于 `src/components/app-layout`。
- 当前页面路由：`/`、`/zustand`、`/lifecycle`、`/about`。
- 全局状态：`src/store/use-app-store.ts`，通过 Zustand 在不同路由之间共享状态。
- 包管理器：统一使用 `pnpm`。

# 项目约定

## 文件与目录命名

- 新增文件与目录统一使用小写加中划线（kebab-case），例如 `lifecycle-parent`、`use-app-store.ts`。
- 框架约定的入口和配置文件保持惯例，例如 `src/main.tsx`、`package.json`、`vite.config.ts`。

## React 组件

- React 组件导出名称必须与当前文件夹名对应的大驼峰（PascalCase）名称一致。
- 目录名仍保持小写加中划线，例如 `not-found` 导出 `NotFound`，`menu` 导出 `Menu`，不要附加 `Page` 等后缀。
- 优先使用函数组件和 React Hooks；需要验证类组件生命周期时可以使用类组件。
- 组件必须带明确的 TypeScript 类型，禁止使用 `any`。

## 组件与页面目录

- 全局组件统一放在 `src/components/<component-name>/` 下，目录内包含 `index.tsx` 和 `index.sass` 文件。
- 页面统一放在 `src/pages/<page-name>/` 下，目录内包含 `index.tsx` 和 `index.sass` 文件。
- 页面专属组件统一放在对应页面的 `components` 目录下，例如 `src/pages/lifecycle/components/lifecycle-parent/index.tsx`。
- 每个组件或页面必须拥有独立目录，并在 `index.tsx` 中导出与目录名对应的大驼峰组件。

## 样式

- 项目样式统一使用 Sass，组件与页面样式文件统一命名为 `index.sass`。
- 只有全局变量、基础样式和通用工具类放在 `src/index.sass`。
- 页面或组件专属样式必须放在对应的 `index.sass` 中。

## 依赖与验证

- 安装依赖优先使用 `pnpm`。
- 在 `package.json` 中添加新的生产依赖前必须先确认。
- 修改代码后对 TypeScript、TSX、JSON 和 Markdown 运行 Prettier。
- Prettier 暂不支持缩进语法的 `.sass` 文件，Sass 样式通过 `pnpm build` 编译校验。
- 修改完成后至少执行 `pnpm build` 和 `pnpm lint` 验证。
