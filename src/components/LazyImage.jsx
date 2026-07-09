import React, { memo } from 'react';

const LazyImage = memo(({ src, alt, width, height, className, style, aboveFold = false, ...props }) => {
  return (
    <img
      src={src}
      alt={alt || ""}
      width={width}
      height={height}
      className={className}
      style={style}
      loading={aboveFold ? "eager" : "lazy"}
      decoding={aboveFold ? "sync" : "async"}
      {...props}
    />
  );
});

LazyImage.displayName = 'LazyImage';

export default LazyImage;
