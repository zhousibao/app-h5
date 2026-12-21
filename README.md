# React Lab

一个用于实践 React 路由、状态管理与类组件生命周期的前端示例项目。项目基于 Vite 构建，采用 React 19、TypeScript、React Router 和 Zustand，并统一使用 SCSS Modules 管理样式。

## 功能与路由

项目通过 `BrowserRouter` 和嵌套路由共享全局布局，各功能页面的组件、样式与状态均收拢在对应路由目录中。

| 路由         | 页面             | 说明                                                          |
| ------------ | ---------------- | ------------------------------------------------------------- |
| `/`          | 菜单             | 集中展示并进入各个功能页面                                    |
| `/zustand`   | Zustand 状态管理 | 演示路由级 store 的读取、更新、重置，以及页面切换后的状态保持 |
| `/lifecycle` | React 生命周期   | 通过父子类组件的真实回调，观察挂载、更新和卸载时的执行顺序    |
| `/about`     | 项目说明         | 展示项目架构、路由方案与技术栈                                |
| `*`          | 404              | 未匹配到已注册路由时显示                                      |

## 技术栈

- **构建工具**：Vite 8
- **视图层**：React 19
- **开发语言**：TypeScript 6
- **路由**：React Router
- **状态管理**：Zustand 5
- **样式**：Sass / SCSS Modules
- **代码检查**：ESLint
- **包管理器**：pnpm

## 快速开始

环境要求：Node.js `^20.19.0 || >=22.12.0`，以及 pnpm。

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 类型检查并构建生产版本
pnpm build

# 运行 ESLint
pnpm lint

# 本地预览构建产物
pnpm preview
```

## 项目结构

```text
src/
├── app.tsx                         # 路由配置与页面装配
├── main.tsx                        # 应用入口
├── index.module.scss               # 全局变量、基础样式与通用工具类
├── assets/                         # 静态资源
├── components/
│   └── app-layout/                 # 全局布局、顶部导航与路由出口
├── data/
│   └── menu-items.ts               # 菜单页路由与展示配置
└── pages/
    ├── menu/                       # 首页菜单
    ├── zustand-demo/               # Zustand 计数器示例
    │   └── store.ts                # 路由级 Zustand store
    ├── lifecycle/                  # 类组件生命周期示例
    │   ├── store.ts                # 挂载状态、版本与日志
    │   ├── types.ts                # 生命周期事件类型
    │   └── components/             # 生命周期页面专属组件
    ├── about/                      # 项目说明
    └── not-found/                  # 404 页面
```

## 实现说明

### 路由与布局

`src/app.tsx` 使用嵌套路由将菜单、功能页和 404 页面挂载到 `AppLayout` 下。布局组件通过 `Outlet` 渲染当前页面，并通过 `NavLink` 维护导航选中状态。

### Zustand 状态管理

`zustand-demo` 的计数器保存在模块级 store 中。在同一浏览器会话内切换路由时状态保持不变；刷新整个页面后状态会恢复为初始值。当前示例未接入持久化存储。

`lifecycle` 同样使用路由级 store 管理父子组件的挂载状态、更新版本和生命周期日志。生命周期回调先进入队列，再异步写入 store，避免记录日志时再次触发组件渲染而形成循环。

### 样式方案

全局变量、基础样式和通用类名位于 `src/index.module.scss`；页面与组件专属样式放在各自目录的 `index.module.scss` 中，并通过 CSS Modules 默认导入。`vite.config.ts` 已开启 `localsConvention: "camelCaseOnly"`，因此 SCSS 中的短横线类名在 TSX 中应使用小驼峰形式访问。

## 开发约定

- 新增文件和目录使用小写加中划线（kebab-case）。
- 每个页面或组件使用独立目录，入口文件统一命名为 `index.tsx`，样式文件统一命名为 `index.module.scss`。
- React 组件导出名与目录名对应的大驼峰名称保持一致，例如 `about` 导出 `About`。
- 路由专属的组件、样式、类型和 store 保留在对应页面目录内。
- 优先使用函数组件、React Hooks 和 SCSS Modules，并为 TypeScript 代码提供明确类型，避免使用 `any`。
- 依赖安装统一使用 pnpm；新增生产依赖前需先确认。
- 修改完成后使用 Prettier 格式化代码，并运行 `pnpm build` 与 `pnpm lint`。

## 可用脚本

| 命令           | 作用                           |
| -------------- | ------------------------------ |
| `pnpm dev`     | 启动 Vite 开发服务器           |
| `pnpm build`   | 执行 TypeScript 检查并构建产物 |
| `pnpm lint`    | 使用 ESLint 检查代码           |
| `pnpm preview` | 预览 `dist` 中的构建结果       |
