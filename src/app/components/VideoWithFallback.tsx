import { useState, useEffect } from 'react';

interface VideoWithFallbackProps {
  videoSrc?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
}

export function VideoWithFallback({ 
  videoSrc, 
  fallbackSrc, 
  alt, 
  className,
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true
}: VideoWithFallbackProps) {
  const [useVideo, setUseVideo] = useState(!!videoSrc);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
  }, [videoSrc]);

  const handleVideoError = () => {
    setVideoError(true);
  };

  if (!videoSrc || videoError) {
    return <img src={fallbackSrc} alt={alt} className={className} />;
  }

  return (
    <video
      src={videoSrc}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline={playsInline}
      className={className}
      onError={handleVideoError}
    />
  );
}
