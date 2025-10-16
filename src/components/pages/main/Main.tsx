// Main.jsx
import { useNavigate } from "react-router-dom";
import useReadProduct from "../../../hooks/usereadProduct";
import scss from "./main.module.scss";
import { MdOutlineFolderDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import { useDeleteProduct } from "../../../hooks/useDeleteProduct";
import useOrderProduct from "../../../hooks/useOrderProduct";

const Main = () => {
  const { data: products, error, isError, isLoading } = useReadProduct();
  const { mutate: deleteProduct } = useDeleteProduct();
  const navigate = useNavigate();
  const { addBasket } = useOrderProduct();

  if (isError) {
    return <h1>{error.message}</h1>;
  }

  return (
    <div className={scss.container}>
      <div className={scss.main}>
        <h1>MENU</h1>
      </div>
      {isLoading ? (
        <h1>Loading...</h1>
      ) : (
        <div className={scss.mainContent}>
          {products &&
            products.map((item) => (
              <div className={scss.box} key={item._id}>
                <img src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <div className={scss.price}>
                  <span>{item.price}$</span>
                  <button
                    onClick={() => {
                      addBasket(item), navigate("/basket");
                    }}
                  >
                    to Order
                  </button>
                  <div className={scss.icon}>
                    <MdOutlineFolderDelete
                      onClick={() => deleteProduct(item._id)}
                    />
                    <CiEdit onClick={() => navigate(`/edit/${item._id}`)} />
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default Main;
