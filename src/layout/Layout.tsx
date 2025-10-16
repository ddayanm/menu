
import Header from "./header/Header";
import scss from "./layout.module.scss";

type ChildrenProps = {
  children: React.ReactNode;
};

const layout = ({ children }: ChildrenProps) => {
  return (
    <div className={scss.container}>
      <div className={scss.manContainer}>
        <Header />
        <div>{children}</div>
      </div>
    </div>
  );
};

export default layout;
