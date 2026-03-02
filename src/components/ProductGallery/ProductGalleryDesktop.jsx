import classes from "./ProductGalleryDesktop.module.css";
import clsx from "clsx";
import { useGalleryStore } from "./galleryStore";
import IconPrevious from "../../assets/icon-previous.svg";
import IconNext from "../../assets/icon-next.svg";
import IconClose from "../../assets/icon-close.svg";

import CloseIcon from "../../assets/icon-close.svg?react";

const ProductGalleryDesktop = ({ lightbox }) => {
  const { images, currentImage, handleNextImage, handlePreviousImage, handleImageSelection, setClosed, setOpen } = useGalleryStore();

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
    <div className={classes.productGalleryDesktop} onKeyDown={handleKeyDown} tabIndex={0}>
      <div className={classes.imageWrapper}>
        {lightbox && (
          <>
            <button type="button" className={classes.iconClose} onClick={setClosed}>
              <CloseIcon className={classes.iconCloseIcon} />
            </button>
          </>
        )}

        <img src={images[currentImage].src} className={classes.selectedProductImage} onClick={setOpen}></img>
        {lightbox && (
          <>
            <button type="button" className={classes.iconPrevious} onClick={handlePreviousImage}>
              <img src={IconPrevious} />
            </button>
            <button type="button" className={classes.iconNext} onClick={handleNextImage}>
              <img src={IconNext} />
            </button>
          </>
        )}
      </div>
      <div className={classes.imageThumbnails}>
        {images.map((img, id) => (
          <img
            src={img.src}
            id={id}
            key={id}
            onClick={() => handleImageSelection(id)}
            className={clsx(classes.thumbnail, {
              [classes.thumbnailSelected]: currentImage === id,
            })}
          ></img>
        ))}
      </div>
    </div>
  );
};

export default ProductGalleryDesktop;
