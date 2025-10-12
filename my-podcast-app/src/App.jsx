// src/App.jsx
import Header from './components/Header';
import PodcastGrid from './components/PodcastGrid';

/**
 * Main App component - Renders header and podcast grid.
 * @component
 */
function App() {
  return (
    <div className="App">
      <Header />
      <PodcastGrid />
    </div>
  );
}

export default App;