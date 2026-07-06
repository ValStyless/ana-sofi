export function getApiBaseUrl() {
  // 1. Si estás desarrollando en tu computadora (Modo DEV), apunta a tu localhost
  if (import.meta.env.DEV) {
    return "http://localhost:3000/api"; 
  }

  // 2. En producción (IONOS), usa la ruta relativa automática absoluta
  return "/api";
}

export function buildApiUrl(path: string) {
  const baseUrl = getApiBaseUrl().replace(/\/+$/, "");
  const normalizedPath = (path || "").replace(/^\/+/, "");

  if (!normalizedPath) {
    return baseUrl;
  }

  return `${baseUrl}/${normalizedPath}`;
}