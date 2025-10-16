import { Route, Routes } from "react-router-dom";
import Main from "../components/pages/main/Main";
import Basket from './../components/pages/basket/Basket';
import Admin from "../components/pages/admin/Admin";
import Edit from "../components/pages/edit/Edit";

const MainRoutes = () => {
  const routes = [
    { link: "/", element: <Main/> },
    { link: "/skeleton-test", element: "" },
    { link: "/basket", element: <Basket/> },
    { link: "/edit/:id", element: <Edit/> },
    { link: "/admin", element: <Admin/> },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item, idx) => (
          <Route path={item.link} element={item.element} key={idx} />
        ))}
      </Routes>
    </div>
  );
};

export default MainRoutes;
