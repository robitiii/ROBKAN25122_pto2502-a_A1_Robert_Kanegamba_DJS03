// src/components/PodcastGrid.jsx
import { useEffect, useState } from 'react';
import { fetchPodcasts } from '../api/fetchPodcasts';
import PodcastCard from './PodcastCard';

/**
 * PodcastGrid component - Fetches and renders a grid of podcasts.
 * @component
 */
function PodcastGrid() {
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchPodcasts();
        if (data.length === 0) {
          setError('No podcasts found.');
        } else {
          setPodcasts(data);
        }
      } catch (err) {
        setError('Failed to fetch podcasts. Please try again later.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p className="status-message">Loading podcasts...</p>;
  if (error) return <p className="status-message error">{error}</p>;

  return (
    <div className="podcast-grid">
      {podcasts.map((podcast) => (
        <PodcastCard key={podcast.id} podcast={podcast} />
      ))}
    </div>
  );
}
export default PodcastGrid;