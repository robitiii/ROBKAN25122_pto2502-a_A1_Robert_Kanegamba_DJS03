// src/api/fetchPodcasts.js

const API_URL = 'https://podcast-api.netlify.app/';

/**
 * Fetch podcast data from the public API.
 * @returns {Promise<Array>} Array of podcast objects.
 */
export async function fetchPodcasts() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch podcasts:', error);
    return [];
  }
}
