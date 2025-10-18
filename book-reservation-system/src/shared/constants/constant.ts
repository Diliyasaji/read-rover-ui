export const backupCoverImg = "https://www.huber-online.com/daisy_website_files/product_img/no-image.jpg";
export const blobUrl = "https://bookreservationsystemsa.blob.core.windows.net";
export const googleUrl = "http://books.google.com";

export function getCoverSrc(raw?: string | null) {
  const url = (raw ?? "").trim();
  if (!url) return backupCoverImg;
  if (
    url.startsWith(googleUrl) ||
    url.startsWith(blobUrl) ||
    url.startsWith("https://") ||
    url.startsWith("http://") ||
    url.startsWith("data:image")
  ) {
    return url;
  }
  return backupCoverImg;
}
export const MAX_DESCRIPTION_LENGTH = 255;
export const MIN_TRUNCATE_LENGTH = 100;
