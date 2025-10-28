export function formatToLocalTime(utcDateString: string): string {
  if (!utcDateString) return "";

  const utcString = utcDateString.endsWith("Z")
    ? utcDateString
    : utcDateString + "Z";

  const date = new Date(utcString);

  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  return date.toLocaleString("en-IN", options);
}
