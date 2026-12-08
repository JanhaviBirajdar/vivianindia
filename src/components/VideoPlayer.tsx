import React from "react";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  autoplay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  className?: string;
  isYouTube?: boolean;
  title?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  poster = "/placeholder.svg",
  autoplay = true,
  muted = true,
  loop = false,
  controls = true,
  className = "w-full rounded-lg",
  isYouTube = false,
  title = "Video",
}) => {
  const getYouTubeId = (url: string) => {
    const regex =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regex);
    return match && match[2].length === 11 ? match[2] : null;
  };

  if (isYouTube || src.includes("youtube.com") || src.includes("youtu.be")) {
    const id = getYouTubeId(src);
    if (!id) {
      return (
        <div
          className={`${className} bg-gray-800 flex items-center justify-center text-gray-400`}
        >
          <p>Invalid YouTube URL</p>
        </div>
      );
    }

    const embedUrl = `https://www.youtube.com/embed/${id}?autoplay=${
      autoplay ? "1" : "0"
    }&mute=${muted ? "1" : "0"}&loop=${loop ? "1" : "0"}&controls=${
      controls ? "1" : "0"
    }&rel=0&modestbranding=1&playsinline=1`;

    return (
      <div className={className}>
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
          style={{ aspectRatio: "16/9" }}
        />
      </div>
    );
  }

  return (
    <video
      src={src}
      poster={poster}
      autoPlay={autoplay}
      muted={muted}
      loop={loop}
      controls={controls}
      className={className}
      playsInline
    >
      Your browser does not support the video tag.
    </video>
  );
};
