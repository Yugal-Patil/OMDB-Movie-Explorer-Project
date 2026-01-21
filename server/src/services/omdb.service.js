const axios = require('axios');
const NodeCache = require('node-cache');

// Cache setup: stdTTL = 3600 seconds (1 hour), checkperiod = 600 seconds
const cache = new NodeCache({ stdTTL: 3600, checkperiod: 600, maxKeys: 100 });

const OMDB_API_URL = 'http://www.omdbapi.com/';
const API_KEY = process.env.OMDB_API_KEY;

/**
 * Fetch data from OMDB with Caching strategies
 * @param {Object} params - Query parameters for OMDB
 * @returns {Promise<Object>} - API Response data
 */
const fetchFromOMDB = async (params) => {
    if (!API_KEY) {
        throw new Error('OMDB_API_KEY is not configured in environment variables');
    }

    // Create a unique cache key based on params
    // Sort keys to ensure {t: 'batman', y: 2000} == {y: 2000, t: 'batman'}
    const cacheKey = JSON.stringify(params, Object.keys(params).sort());

    const cachedResponse = cache.get(cacheKey);
    if (cachedResponse) {
        console.log(`[CACHE HIT] Key: ${cacheKey}`);
        return cachedResponse;
    }

    console.log(`[CACHE MISS] Fetching from API: ${cacheKey}`);
    try {
        const response = await axios.get(OMDB_API_URL, {
            params: {
                apikey: API_KEY,
                ...params
            }
        });

        const data = response.data;

        // OMDB returns 200 even for errors (like "Movie not found!"), checks 'Response' field
        if (data.Response === 'False') {
            // We might choose NOT to cache errors, or cache them for a shorter time.
            // For now, let's just return it.
            return data;
        }

        // Store in cache
        cache.set(cacheKey, data);
        return data;
    } catch (error) {
        console.error('Error contacting OMDB API:', error.message);
        throw new Error('Failed to fetch data from OMDB service');
    }
};

module.exports = {
    fetchFromOMDB
};
