import classes from "./ProductGalleryMobile.module.css";
import IconPrevious from "../../assets/icon-previous.svg";
import IconNext from "../../assets/icon-next.svg";
import { useGalleryStore } from "./galleryStore";

const ProductGalleryMobile = () => {
  const { images, currentImage, handleNextImage, handlePreviousImage } = useGalleryStore();

  function handleKeyDown(event) {
    console.log("Handling Key Down");
    if (event.key === "ArrowRight") {
      handleNextImage();
    }

    if (event.key === "ArrowLeft") {
      handlePreviousImage();
    }
  }

  if (!images || images.length === 0) {
    return null; // or a loading spinner
  }

  return (
    <div className={classes.productGalleryMobile}>
      <div className={classes.imageWrapper} tabIndex={0} onKeyDown={handleKeyDown} aria-label="Product Image Gallery">
        <img src={images[currentImage].src} className={classes.productImage}></img>
        <button type="button" className={classes.iconPrevious} onClick={handlePreviousImage}>
          <img src={IconPrevious} />
        </button>
        <button type="button" className={classes.iconNext} onClick={handleNextImage}>
          <img src={IconNext} />
        </button>
      </div>
    </div>
  );
};

export default ProductGalleryMobile;
