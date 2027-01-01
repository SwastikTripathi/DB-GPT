const KB = 1024;
const MB = 1024 * 1024;

/**
 * Format a byte count as B, KB or MB.
 *
 * The unit is picked from the rounded value, so a size that rounds up to
 * 1024 KB is shown as 1.0 MB instead of "1024.0 KB".
 */
export function formatFileSize(bytes: number, digits = 1, separator = ' '): string {
  if (bytes < KB) return `${bytes}${separator}B`;
  const kb = (bytes / KB).toFixed(digits);
  if (Number(kb) < KB) return `${kb}${separator}KB`;
  return `${(bytes / MB).toFixed(digits)}${separator}MB`;
}
