import { Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/app-layout";
import { About } from "../pages/about";
import { Lifecycle } from "../pages/lifecycle";
import { Menu } from "../pages/menu";
import { NotFound } from "../pages/not-found";
import { ZustandDemo } from "../pages/zustand-demo";
import "./index.sass";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Menu />} />
        <Route path="zustand" element={<ZustandDemo />} />
        <Route path="lifecycle" element={<Lifecycle />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
