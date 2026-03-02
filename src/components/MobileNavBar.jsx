import classes from "./MobileNavBar.module.css";
import CloseMenuIcon from "../assets/icon-close.svg";

const MobileNavBar = ({ closeMenuHandler }) => {
  return (
    <div className={classes.mobileMenuWrapper}>
      <div className={classes.backdrop}></div>
      <div className={classes.mobileNavBar}>
        <button className={classes.closeMenuIcon} type="button" aria-controls="mobile-menu" aria-expanded={true} aria-label="Close Menu" onClick={() => closeMenuHandler(false)}>
          <img src={CloseMenuIcon} />
        </button>

        <nav className={classes.mobileNavLinks} aria-label="Primary" id="mobile-menu">
          <ul>
            <li>
              <button className={classes.menuButton} type="button">
                Collections
              </button>
            </li>
            <li>
              <button className={classes.menuButton} type="button">
                Men
              </button>
            </li>
            <li>
              <button className={classes.menuButton} type="button">
                Women
              </button>
            </li>
            <li>
              <button className={classes.menuButton} type="button">
                About
              </button>
            </li>
            <li>
              <button className={classes.menuButton} type="button">
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default MobileNavBar;
