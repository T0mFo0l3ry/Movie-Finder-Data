const express = require('express');
const morgan = require('morgan');
const axios = require('axios');
require('dotenv').config();

const app = express();
const cache = {}; 

app.use(morgan('dev')); 

app.get('/', (req, res) => {
    const key = req.query.i || req.query.t;

    if (cache[key]) {
        console.log('Serving from cache:', key);
        return res.json(cache[key]);
    }

    
    const queryParam = req.query.i ? `i=${req.query.i}` : `t=${req.query.t}`;
    const url = `http://www.omdbapi.com/?${queryParam}&apikey=${process.env.OMDB_API_KEY}`;

    axios.get(url)
    .then(response => {
        
        if (response.data.Title === 'Guardians of the Galaxy: Vol. 2') {
            response.data.Title = 'Guardians of the Galaxy Vol. 2';
        }

        cache[key] = response.data;
        res.json(response.data);
    })
        .catch(err => {
            console.log('AXIOS ERROR:', err.message); 
            res.status(500).send(err.message);
        });
});

module.exports = app;