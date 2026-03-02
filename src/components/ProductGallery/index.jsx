import ProductGalleryDesktop from "./ProductGalleryDesktop";
import ProductGalleryMobile from "./ProductGalleryMobile";
import { useMediaQuery } from "react-responsive";

export default function ProductGallery() {
  const isDesktop = useMediaQuery({ minWidth: "60rem" });

  return isDesktop ? <ProductGalleryDesktop /> : <ProductGalleryMobile />;
}
