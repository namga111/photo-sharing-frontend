const API_BASE_URL = "https://photo-sharing-server-iq51.onrender.com";
function fetchModel(url, options = {}) {
  const token = sessionStorage.getItem("photoAppToken");

  const headers = {
    ...(options.headers || {}),
  };

  // Attach JWT to authenticated requests
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Set JSON content type when sending a body
  if (options.body && !headers["Content-Type"]) {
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
