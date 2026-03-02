import MenuIcon from "../assets/icon-menu.svg";
import Logo from "../assets/logo.svg";
import CartIcon from "../assets/icon-cart.svg";
import ProfileIcon from "../assets/image-avatar.png";
import classes from "./Header.module.css";
import { useState } from "react";
import MobileNavBar from "./MobileNavBar";
import Cart from "./Cart";

const Header = ({ cartCount, clearCart }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <div className={classes.header}>
        <div className={classes.headerLeft}>
          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={false}
            aria-label="Open Menu"
            className={classes.menuIcon}
            onClick={() => {
              setMenuOpen(true);
            }}
          >
            <img src={MenuIcon}></img>
          </button>

          <img src={Logo} className={classes.logo}></img>

          <nav className={classes.desktopNavLinks} aria-label="Primary" id="desktop-menu">
            <ul>
              <li>
                <button className={classes.desktopMenuButton} type="button">
                  Collections
                </button>
              </li>
              <li>
                <button className={classes.desktopMenuButton} type="button">
                  Men
                </button>
              </li>
              <li>
                <button className={classes.desktopMenuButton} type="button">
                  Women
                </button>
              </li>
              <li>
                <button className={classes.desktopMenuButton} type="button">
                  About
                </button>
              </li>
              <li>
                <button className={classes.desktopMenuButton} type="button">
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>
        <div className={classes.headerRight}>
          <div className={classes.cartIconWrapper}>
            <button type="button" aria-controls="cart" aria-expanded={cartOpen} aria-label={cartOpen ? "Close Cart" : "Open Cart"} onClick={() => setCartOpen(!cartOpen)} className={classes.cartButton}>
              <img src={CartIcon} className={classes.cartIcon}></img>
              {cartCount > 0 && <p className={classes.cartIconCount}>{cartCount}</p>}
            </button>
            {cartOpen && <Cart cartCount={cartCount} clearCart={clearCart}></Cart>}
          </div>
          <img src={ProfileIcon} className={classes.profileIcon}></img>
        </div>
      </div>

      <hr className={classes.horizontalLine} />

      {menuOpen && <MobileNavBar closeMenuHandler={setMenuOpen} />}
    </>
  );
};

export default Header;
