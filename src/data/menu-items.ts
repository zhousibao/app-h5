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
    eyebrow: "路由 Store",
    description:
      "通过路由级 store 验证计数器状态读取、更新与页面返回后的保持。",
    accent: "violet",
    index: "01",
  },
  {
    path: "/lifecycle",
    title: "React 生命周期顺序",
    eyebrow: "React生命周期",
    description: "挂载父子类组件，实时观察创建、更新和卸载阶段的实际调用顺序。",
    accent: "teal",
    index: "02",
  },
  {
    path: "/about",
    title: "项目说明",
    eyebrow: "项目说明",
    description: "查看当前项目结构、路由方案和状态管理约定。",
    accent: "amber",
    index: "03",
  },
];
