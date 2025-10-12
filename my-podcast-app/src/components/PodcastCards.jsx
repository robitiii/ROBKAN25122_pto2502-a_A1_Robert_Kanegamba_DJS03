// src/components/PodcastCard.jsx
import PropTypes from 'prop-types';
import { formatDate } from '../utils/formatDate';

/**
 * PodcastCard component - Displays individual podcast information.
 * @component
 * @param {Object} props
 * @param {Object} props.podcast - Podcast data object.
 */
function PodcastCard({ podcast }) {
  return (
    <div className="podcast-card">
      <img
        src={podcast.image}
        alt={podcast.title}
        className="podcast-image"
      />
      <div className="podcast-info">
        <h3>{podcast.title}</h3>
        <p className="meta">
          {podcast.seasons} season{podcast.seasons > 1 ? 's' : ''}
        </p>
        <p className="genres">
          {podcast.genres && podcast.genres.join(', ')}
        </p>
        <small className="date">Updated {formatDate(podcast.updated)}</small>
      </div>
    </div>
  );
}

PodcastCard.propTypes = {
  podcast: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string,
    seasons: PropTypes.number,
    genres: PropTypes.arrayOf(PropTypes.string),
    updated: PropTypes.string,
  }).isRequired,
};

export default PodcastCard;
