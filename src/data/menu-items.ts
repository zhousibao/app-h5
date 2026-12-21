export type MenuAccent = "violet" | "teal" | "amber";

export type MenuItem = {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  accent: MenuAccent;
  index: string;
};

export const menuItems: MenuItem[] = [
  {
    path: "/zustand",
    title: "Zustand 状态管理",
    eyebrow: "全局 Store",
    description: "通过跨路由共享的计数器，验证状态读取、更新与页面间保持。",
    accent: "violet",
    index: "01",
  },
  {
    path: "/lifecycle",
    title: "React 生命周期顺序",
    eyebrow: "运行时记录",
    description: "挂载父子类组件，实时观察创建、更新和卸载阶段的实际调用顺序。",
    accent: "teal",
    index: "02",
  },
  {
    path: "/about",
    title: "项目说明",
    eyebrow: "技术栈",
    description: "查看当前项目结构、路由方案和状态管理约定。",
    accent: "amber",
    index: "03",
  },
];
