export function getApiBaseUrl() {
  // En desarrollo, usa la ruta relativa para que Vite pueda hacer proxy al backend local.
  if (import.meta.env.DEV) {
    return import.meta.env.VITE_API_BASE_URL || "/api";
  }

  // En producción, usa la ruta relativa absoluta.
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