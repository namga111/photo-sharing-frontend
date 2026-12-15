export const API_BASE_URL = "https://photo-sharing-server-iq51.onrender.com";

function fetchModel(url, options = {}) {
  const token = sessionStorage.getItem("photoAppToken");

  const headers = {
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const isFormData =
    typeof FormData !== "undefined" &&
    options.body instanceof FormData;

  if (
    options.body &&
    !isFormData &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] = "application/json";
  }

  return fetch(API_BASE_URL + url, {
    ...options,
    headers,
  }).then(async (response) => {
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const error = new Error(
        data?.error || "HTTP error: " + response.status
      );

      error.status = response.status;
      throw error;
    }

    return data;
  });
}

export default fetchModel;
