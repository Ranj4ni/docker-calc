const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'calculator.html'));
});

// API
app.get('/calculate', (req, res) => {
    try {
        let result = eval(req.query.exp);
        res.json({ result });
    } catch {
        res.json({ result: "Error" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
