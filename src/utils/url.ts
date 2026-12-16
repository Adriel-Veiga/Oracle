const HTTP_URL_PATTERN = /^https?:\/\//i;

export function isHttpUrl(value: string): boolean {
  return HTTP_URL_PATTERN.test(value);
}

export function decodeUrlParam(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
