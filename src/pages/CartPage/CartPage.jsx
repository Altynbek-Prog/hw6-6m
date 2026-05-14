import "./cart.scss";
import { useCartStore } from "../../store/store";

const CartPage = () => {
  const cart = useCartStore((state) => state.cart);
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const deleteItem = useCartStore((state) => state.deleteItem);

  return (
    <main>
      <section className="cart">
        <div className="container">
          {cart.map((item) => {
            return (
              <div className="cart__item" key={item.id}>
                <div className="cart__item__left">
                  <img
                    src={item.image}
                    alt=""
                    className="cart__item__left-img"
                  />
                  <h3 className="cart__item__left-title">{item.title}</h3>
                </div>
                <div className="cart__item__right">
                  <div className="cart__item__right-count">
                    
                    <button onClick={() => increase(item.id)}>+</button>
                    <span>{item.quantity}</span>

                    <button onClick={() => decrease(item.id)}>-</button>
                  </div>

                  <p>${(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => deleteItem(item.id)}>delete</button>
                </div>
              </div>
            );
          })}

          <p>
            Total: $
            {cart
              .reduce((acc, rec) => {
                return acc + rec.quantity * rec.price;
              }, 0)
              .toFixed(2)}
          </p>
        </div>
      </section>
    </main>
  );
};

export default CartPage;
