import { tutorialVideos } from "@/data/siteData";

function getVideoConfig(raw: string): {
  type: "youtube" | "mp4" | "placeholder";
  src: string;
} {
  const value = raw.trim();

  if (!value || value.startsWith("VIDEO_ID_") || value === "MAIN_DEMO_VIDEO_ID") {
    return { type: "placeholder", src: "" };
  }

  if (value.endsWith(".mp4") || value.startsWith("/videos/")) {
    return { type: "mp4", src: value };
  }

  const patterns = [
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (match?.[1]) {
      return {
        type: "youtube",
        src: `https://www.youtube.com/embed/${match[1]}?rel=0`,
      };
    }
  }

  return {
    type: "youtube",
    src: `https://www.youtube.com/embed/${value}?rel=0`,
  };
}

export default function VideoTutorialsSection() {
  return (
    <div id="tutorials" className="mt-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 text-left">
        {tutorialVideos.map((video) => {
          const media = getVideoConfig(video.youtubeId);

          return (
            <div key={video.id} className="flex flex-col">
              <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-slate-900 shadow-sm">
                {media.type === "youtube" && (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={media.src}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}

                {media.type === "mp4" && (
                  <video
                    className="absolute inset-0 w-full h-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                  >
                    <source src={media.src} type="video/mp4" />
                  </video>
                )}

                {media.type === "placeholder" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center text-white/80 text-xs">
                    <span className="font-semibold mb-1">
                      Video {video.id}
                    </span>
                    <span>
                      siteData.ts mein YouTube URL / ID add karein
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-3.5 text-center">
                <h3 className="text-sm font-bold text-[#1E2538] leading-snug">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-xs text-[#6B7280] leading-relaxed">
                  {video.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}