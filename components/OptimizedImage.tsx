import NextImage, { ImageProps } from "next/image";
import React from "react";

/**
 * OptimizedImage – a thin wrapper around Next.js Image that adds sensible
 * defaults without fighting the caller's intent:
 *
 * - Lazy‑loads by default, but NOT when the image is marked as above‑the‑fold
 *   (`preload`, `priority`, `fetchPriority="high"` or `loading="eager"`).
 *   Next.js throws in dev when `priority` and `loading="lazy"` are combined,
 *   and in production it would ship a lazy‑loaded hero image.
 * - Uses a blur placeholder only when one is actually available: a static
 *   import (`import img from "@/public/..."`) or an explicit `blurDataURL`.
 *   `placeholder="blur"` without a `blurDataURL` is a runtime error in dev.
 */
const OptimizedImage: React.FC<ImageProps> = ({
  src,
  loading,
  placeholder,
  blurDataURL,
  preload,
  priority,
  fetchPriority,
  ...rest
}) => {
  const aboveTheFold =
    Boolean(preload) ||
    Boolean(priority) ||
    fetchPriority === "high" ||
    loading === "eager";

  // Static imports are objects and carry an auto-generated blurDataURL.
  const hasBlur = Boolean(blurDataURL) || typeof src === "object";

  return (
    <NextImage
      src={src}
      loading={loading ?? (aboveTheFold ? undefined : "lazy")}
      placeholder={placeholder ?? (hasBlur ? "blur" : "empty")}
      blurDataURL={blurDataURL}
      preload={preload}
      priority={priority}
      fetchPriority={fetchPriority}
      {...rest}
    />
  );
};

export default OptimizedImage;
