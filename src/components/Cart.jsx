import classes from "./Cart.module.css";
import ProductImageThumbnail from "../assets/image-product-1-thumbnail.jpg";
import IconDelete from "../assets/icon-delete.svg";

const Cart = ({ cartCount, clearCart }) => {
  return (
    <div className={classes.cartWrapper} id="cart">
      <p className={classes.cartText}>Cart</p>
      <hr />
      <div className={classes.cartInformation}>
        {cartCount === 0 ? (
          <p className={classes.cartEmptyMessage}>Your cart is empty</p>
        ) : (
          <div className={classes.cartProduct}>
            <div className={classes.mainProduct}>
              <img src={ProductImageThumbnail} className={classes.productThumbnail} />
              <div className={classes.productTech}>
                <p className={classes.productName}>Fall Limited Edition Sneakers</p>
                <p className={classes.productPrice}>
                  $125.00 x {cartCount}
                  <span className={classes.totalPrice}>${125 * cartCount}.00</span>
                </p>
              </div>
              <button type="button" className={classes.deleteIcon} aria-label="Remove From Cart" onClick={clearCart}>
                <img src={IconDelete} />
              </button>
            </div>
            <button type="button" className={classes.checkoutButton}>
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
