const express = require('express');
const router = express.Router();
const omdbService = require('../services/omdb.service');

// GET /api/movies/search?q=Title&page=1
router.get('/search', async (req, res, next) => {
    try {
        const { q, page, type, y } = req.query;

        if (!q) {
            return res.status(400).json({ error: 'Query parameter "q" (title) is required' });
        }

        // Map our API query params to OMDB params
        // s: Movie title to search for.
        // page: Page number to return (1-100).
        // type: type of result to return (movie, series, episode).
        // y: Year of release.
        const params = {
            s: q,
            page: page || 1,
            type: type || '',
            y: y || ''
        };

        const data = await omdbService.fetchFromOMDB(params);
        res.json(data);
    } catch (error) {
        next(error);
    }
});

// GET /api/movies/:id
// Get detailed info by IMDB ID
router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        // i: A valid IMDb ID (e.g. tt1285016)
        const params = {
            i: id,
            plot: 'full' // Get full plot
        };

        const data = await omdbService.fetchFromOMDB(params);
        res.json(data);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
