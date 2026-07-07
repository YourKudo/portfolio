import { useState } from "react";

// Renders a real image, but falls back to `fallback` (any React node) if the
// image is missing or fails to load. Lets us keep the existing CSS placeholder
// art on screen until real photos are dropped into /public/images/, so missing
// files never show a broken-image icon.
function SmartPhoto({ src, alt, className = "", fallback = null }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return fallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}

export default SmartPhoto;
