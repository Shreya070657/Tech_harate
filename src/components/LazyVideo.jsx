import React, { useEffect, useRef, forwardRef } from 'react';

const LazyVideo = forwardRef(({ src, children, ...props }, forwardedRef) => {
  const internalRef = useRef(null);

  // Combine internal ref with forwarded ref
  const setRefs = (node) => {
    internalRef.current = node;
    if (typeof forwardedRef === 'function') {
      forwardedRef(node);
    } else if (forwardedRef) {
      forwardedRef.current = node;
    }
  };

  useEffect(() => {
    const videoElement = internalRef.current;
    if (!videoElement) return;

    let isLoaded = false;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isLoaded) {
            isLoaded = true;

            // Set source for the video tag
            if (src) {
              videoElement.src = src;
            }

            // Set sources for any child <source> tags
            const sourceTags = videoElement.querySelectorAll('source');
            sourceTags.forEach((source) => {
              if (source.dataset.src) {
                source.src = source.dataset.src;
              }
            });

            videoElement.load();
            obs.unobserve(videoElement);
            obs.disconnect();
          }
        });
      },
      {
        rootMargin: '200px',
        threshold: 0,
      }
    );

    observer.observe(videoElement);

    return () => {
      observer.disconnect();
    };
  }, [src]); // Re-run if src prop changes

  // Set default preload to none unless provided
  const { preload = 'none', ...rest } = props;

  return (
    <video
      ref={setRefs}
      data-src={src}
      preload={preload}
      {...rest}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child) && child.type === 'source') {
          return React.cloneElement(child, {
            'data-src': child.props.src || child.props['data-src'],
            src: undefined, // Remove src until loaded
          });
        }
        return child;
      })}
    </video>
  );
});

LazyVideo.displayName = 'LazyVideo';

export default LazyVideo;
