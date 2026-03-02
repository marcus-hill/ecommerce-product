import classes from "./LightboxProductGallery.module.css";
import ProductGalleryDesktop from "./ProductGalleryDesktop";
import { useGalleryStore } from "./galleryStore";

const LightboxProductGallery = () => {
  const { images, currentImage, handleNextImage, handlePreviousImage, handleImageSelection } = useGalleryStore();

  function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
      handleNextImage();
    }

    if (event.key === "ArrowLeft") {
      handlePreviousImage();
    }

    // if (event.key ===)
  }

  if (!images || images.length === 0) {
    return null; // or a loading spinner
  }

  return <div className={classes.lightboxWrapper}>{<ProductGalleryDesktop lightbox={true} />}</div>;
};

export default LightboxProductGallery;
