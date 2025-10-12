// src/components/PodcastGrid.jsx
import { useEffect, useState } from 'react';
import { fetchPodcasts } from '../api/fetchPodcasts';
import PodcastCard from './PodcastCard';

/**
 * PodcastGrid component - Fetches and renders a grid of podcasts.
 * @component
 */