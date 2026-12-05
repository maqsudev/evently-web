const RAW_API_URL =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_URL) ||
  "http://127.0.0.1:8000";

export const API_URL = RAW_API_URL.replace(/\/+$/, "");

const ACCESS_TOKEN_KEY = "access";
const REFRESH_TOKEN_KEY = "refresh";

let refreshPromise = null;

/**
 * API xatolarini HTTP status, biznes kodi va javob ma'lumotlari bilan saqlovchi xato klassi.
 */
export class ApiError extends Error {
  constructor(message, status, code = null, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.data = data;
  }
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function setTokens({ access, refresh }) {
  if (access) {
    localStorage.setItem(ACCESS_TOKEN_KEY, access);
  }
  if (refresh) {
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  }
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("auth:cleared"));
  }
}

/**
 * Backendning 3 xil xato formatini (detail, maydon xatolari, HTTP status) o'qiladigan matnga aylantiradi.
 */
export function formatErrorMessage(status, data) {
  if (Array.isArray(data) && data.length > 0) {
    return data.map(String).join(" | ");
  }

  if (data && typeof data === "object") {
    if (typeof data.detail === "string" && data.detail.trim()) {
      return data.detail;
    }

    const fieldMessages = Object.entries(data)
      .map(([field, value]) => {
        let text;
        if (Array.isArray(value)) {
          text = value.join(", ");
        } else if (value && typeof value === "object") {
          text = JSON.stringify(value);
        } else {
          text = String(value);
        }
        if (!text) return "";
        return field === "non_field_errors" ? text : `${field}: ${text}`;
      })
      .filter(Boolean);

    if (fieldMessages.length > 0) {
      return fieldMessages.join(" | ");
    }
  }

  if (status === 401) return "Avtorizatsiya talab qilinadi yoki sessiya muddati tugagan.";
  if (status === 403) return "Bu amal uchun sizda ruxsat yo‘q.";
  if (status === 404) return "So‘ralgan ma’lumot topilmadi.";

  return `Server xatosi: ${status}`;
}

async function parseResponseBody(response) {
  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return { detail: text };
  }
}

async function refreshAccessToken() {
  if (refreshPromise) {
    return refreshPromise;
  }

  const refresh = getRefreshToken();
  if (!refresh) {
    clearTokens();
    return null;
  }

  refreshPromise = (async () => {
    try {
      const response = await fetch(`${API_URL}/api/v1/auth/token/refresh/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      });

      if (!response.ok) {
        clearTokens();
        return null;
      }

      const data = await parseResponseBody(response);
      if (!data?.access) {
        clearTokens();
        return null;
      }

      setTokens({ access: data.access, refresh: data.refresh });
      return data.access;
    } catch {
      return null;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

/**
 * Backend API ga so'rov yuboruvchi umumiy yordamchi funksiya.
 * Tokenni avtomatik qo'shadi, 401 da refresh qiladi va xatolarni ApiError ko'rinishida qaytaradi.
 */
export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    headers = {},
    skipAuth = false,
    _retry = false,
    ...rest
  } = options;

  const url = path.startsWith("http")
    ? path
    : `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const requestHeaders = { ...headers };
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  if (body !== undefined && !isFormData && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (!skipAuth && !requestHeaders.Authorization) {
    const access = getAccessToken();
    if (access) {
      requestHeaders.Authorization = `Bearer ${access}`;
    }
  }

  const serializedBody =
    body !== undefined && typeof body === "object" && !isFormData
      ? JSON.stringify(body)
      : body;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers: requestHeaders,
      body: serializedBody,
      ...rest,
    });
  } catch (err) {
    throw new ApiError(
      `Backendga ulanib bo‘lmadi (${err.message}). Server ${API_URL} da ishlab turganini tekshiring.`,
      0
    );
  }

  if (response.status === 401 && !skipAuth && !_retry && getRefreshToken()) {
    const newAccessToken = await refreshAccessToken();
    if (newAccessToken) {
      return apiRequest(path, { ...options, _retry: true });
    }
    clearTokens();
  }

  const data = await parseResponseBody(response);

  if (!response.ok) {
    const message = formatErrorMessage(response.status, data);
    throw new ApiError(message, response.status, data?.code ?? null, data);
  }

  return data;
}
