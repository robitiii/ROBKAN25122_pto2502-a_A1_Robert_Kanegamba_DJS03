// src/api/fetchPodcasts.js
const API_URL = 'https://podcast-api.netlify.app/';

/**
 * Fetch podcast data from the API.
 * @returns {Promise<Array>} Array of podcast objects.
 */
export async function fetchPodcasts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Unable to fetch podcasts (Status: ${response.status})`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching podcasts:', error);
    throw new Error('⚠️ Failed to load podcasts. Please try again later.');
  }
}
