import NextImage, { ImageProps } from "next/image";
import React from "react";

/**
 * OptimizedImage – a thin wrapper around Next.js Image component that adds
 * sensible defaults for lazy‑loading and blur placeholders across the site.
 *
 * Props are passed straight through to NextImage. If you need the image to be
 * above‑the‑fold, set `priority` explicitly when using this component.
 */
const OptimizedImage: React.FC<ImageProps> = (props) => {
  return (
    <NextImage
      loading="lazy"
      placeholder="blur"
      {...props}
    />
  );
};

export default OptimizedImage;
