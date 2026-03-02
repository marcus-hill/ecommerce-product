import classes from "./ProductPage.module.css";
import ProductGallery from "../components/ProductGallery";

import ProductImage1 from "../assets/image-product-1.jpg";
import ProductImage2 from "../assets/image-product-2.jpg";
import ProductImage3 from "../assets/image-product-3.jpg";
import ProductImage4 from "../assets/image-product-4.jpg";

import IconMinus from "../assets/icon-minus.svg";
import IconPlus from "../assets/icon-plus.svg";

import IconCart from "../assets/icon-cart.svg";

import LightboxProductGallery from "../components/ProductGallery/LightboxProductGallery";
import { useState, useEffect } from "react";

import { useGalleryStore } from "../components/ProductGallery/galleryStore";

const ProductPage = ({ addToCart }) => {
  const images = [{ src: ProductImage1 }, { src: ProductImage2 }, { src: ProductImage3 }, { src: ProductImage4 }];

  const { setImages, lightboxOpen } = useGalleryStore();

  const [count, setCount] = useState(0);

  useEffect(() => {
    setImages(images);
  }, []);

  function reduceCartCount() {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  function increaseCartCount() {
    setCount(count + 1);
  }

  function submitCart(e) {
    addToCart(count);
    setCount(0);
  }

  return (
    <div className={classes.productWrapper}>
      <ProductGallery />
      <div className={classes.productInformation}>
        <p className={classes.brandText}>Sneaker Company</p>
        <p className={classes.productName}>Fall Limited Edition Sneakers</p>
        <p className={classes.productDescription}>These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.</p>
        <div className={classes.pricingWrapper}>
          <div className={classes.currentPrice}>
            <p className={classes.price}>$125.00</p>
            <p className={classes.discount}>50%</p>
          </div>
          <p className={classes.oldPrice}>$250.00</p>
        </div>

        <div className={classes.addCartSection}>
          <div className={classes.addCartCount}>
            <button type="button" className={classes.changeButton} onClick={reduceCartCount} aria-label="Reduce Cart Count">
              <img src={IconMinus}></img>
            </button>
            <p className={classes.count}>{count}</p>
            <button type="button" className={classes.changeButton} onClick={increaseCartCount} aria-label="Increase Cart Count">
              <img src={IconPlus}></img>
            </button>
          </div>

          <button type="button" aria-label="Add to Cart" className={classes.addToCartButton} onClick={submitCart}>
            <img src={IconCart}></img>
            Add to cart
          </button>
        </div>
      </div>
      {lightboxOpen && <LightboxProductGallery />}
    </div>
  );
};

export default ProductPage;
