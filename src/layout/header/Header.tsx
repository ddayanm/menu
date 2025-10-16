import { useState } from "react";
import { Link } from "react-router-dom";
import scss from "./header.module.scss";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.header}>
          <img src="/src/assets/image 2.svg" alt="logo" />

          <div className={`${scss.nav} ${isOpen ? scss.open : ""}`}>
            <Link to="/"><p>Menu</p></Link>
            <Link to="/order/:id"><p>Orders</p></Link>
            <Link to="/admin"><p>Admin</p></Link>
          </div>

          <div
            className={scss.burger}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
