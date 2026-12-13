import { useState } from "react";

function SafeImage({
  src,
  alt,
  className = "",
  fallback = null,
  loading = "lazy",
}) {
  const [failedSrc, setFailedSrc] = useState("");
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return fallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}

export default SafeImage;

