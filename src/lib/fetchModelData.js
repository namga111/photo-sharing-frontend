const API_BASE_URL = "https://photo-sharing-server-iq51.onrender.com";

function fetchModel(url) {
  return fetch(API_BASE_URL + url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("HTTP error: " + response.status);
      }
      return response.json();
    });
}

export default fetchModel;