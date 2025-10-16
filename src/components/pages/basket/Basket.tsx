import useOrderProduct from "../../../hooks/useOrderProduct";
import scss from "./basket.module.scss";

const Basket = () => {
  const { carts, deleteCart, deleteAll, increment, decrement } = useOrderProduct();

  const totalPrice = carts.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.basket}>
          <h1>MY ORDERS</h1>
        </div>

        <div className={scss.order}>
          {carts.length === 0 && <h1>Page is empty</h1>}

          {carts.map((item) => (
            <div key={item._id} className={scss.cardWrapper}>
              <div className={scss.card}>
                <div className={scss.Imgcard}>
                  <img src={item.image} alt="" />
                  <h4>
                    {item.name} <br />
                    <span>${item.price * item.count}</span>
                  </h4>
                </div>
                <div className={scss.button}>
                  <button onClick={() => deleteCart(item._id)}>delete</button>
                  <div className={scss.count}>
                    <p onClick={() => decrement(item._id)}>-</p>
                    <span>{item.count}</span>
                    <p onClick={() => increment(item._id)}>+</p>
                  </div>
                </div>
              </div>

              <div className={scss.btn}>
                <button onClick={()=>{
                  alert("Заказ оформлен, дождитесь своего заказа!");
                  deleteAll()
                }}>to order</button>
              </div>
            </div>
          ))}

        </div>
          {carts.length > 0 && <h3>Total: ${totalPrice}</h3>}
      </div>
    </div>
  );
};

export default Basket;