require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const bfhlController = require('./controllers/bfhlController');

const app = express();
const PORT = process.env.PORT || 3000;

// Security Guardrails & Middleware 
app.use(cors());
app.use(express.json());

// Routes 
app.post('/bfhl', bfhlController.processRequest);
app.get('/health', bfhlController.healthCheck);

// Catch-all for invalid JSON 
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ 
            is_success: false, 
            official_email: process.env.OFFICIAL_EMAIL, 
            error: "Invalid JSON structure" 
        });
    }
    next();
});

app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
});