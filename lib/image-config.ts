// Default image config.
export const imageConfig = {
  logo: "/img/logo.png",
  redEyeFlight: "/img/red.png",
  
  artistPhoto: "/img/others/xayah.jpg",
  livePerformance: "/img/others/live-performance.jpg",
  
  placeholder: "/placeholder.svg",
  
  getImageSrc: (src: string, fallback: string = "/placeholder.svg") => {
    return src || fallback;
  }
};

export function optimizeGiphyGifUrl(imageUrl: string) {
  const match = /^(https:\/\/media\d*\.giphy\.com\/.+\/giphy)\.gif([?#].*)?$/i.exec(imageUrl);
  return match ? `${match[1]}.webp${match[2] || ""}` : imageUrl;
}

// List of images.
export const requiredImages = [
  "/img/logo.png",
  "/img/red.png", 
  "/img/others/xayah.jpg",
  "/img/others/live-performance.jpg"
];