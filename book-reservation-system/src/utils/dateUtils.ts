export function formatUTCToLocalTime(
  utcDateString: string,
  options?: Intl.DateTimeFormatOptions
): string {
  if (!utcDateString) return "";

  const utcString = utcDateString.endsWith("Z")
    ? utcDateString
    : utcDateString + "Z";

  const date = new Date(utcString);

  const defaultOptions: Intl.DateTimeFormatOptions = {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, 
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  return date.toLocaleString("en-IN", { ...defaultOptions, ...options });
}
