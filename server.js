const express = require('express');
const Gun = require('gun');

const app = express();
const port = process.env.PORT || 8765;

// Basic route to check if server is running
app.get('/', (req, res) => {
    res.status(200).send('<h1>GunDB Relay Running...</h1>');
});

// Start the server
const server = app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

// Initialize Gun and attach to server
// localStorage: false ensures we run in memory (RAM) only, which is perfect for 
// ephemeral game state and keeps us within Render's free tier disk limits.
Gun({ 
    web: server,
    file: false, 
    localStorage: false,
    radisk: false
});

console.log('GunDB started on /gun');
