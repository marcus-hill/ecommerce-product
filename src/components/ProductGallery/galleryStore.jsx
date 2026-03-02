import { create } from "zustand";

export const useGalleryStore = create((set, get) => ({
  images: [],
  currentImage: 0,
  lightboxOpen: false,

  setImages: (images) => set({ images, currentIndex: 0 }),

  handleNextImage: () => {
    const { currentImage, images } = get();
    if (!images.length) return;

    const isLast = currentImage === images.length - 1;

    set({
      currentImage: isLast ? 0 : currentImage + 1,
    });
  },

  handlePreviousImage: () => {
    const { currentImage, images } = get();
    if (!images.length) return;

    const isFirst = currentImage === 0;

    set({
      currentImage: isFirst ? images.length - 1 : currentImage - 1,
    });
  },

  handleImageSelection: (id) => {
    set({
      currentImage: id,
    });
  },

  setClosed: () => set({ lightboxOpen: false }),
  setOpen: () => set({ lightboxOpen: true }),
}));
