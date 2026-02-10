const axios = require("axios");

async function askAI(question) {
    try {
        const API_KEY = process.env.GEMINI_API_KEY;
        
    
        const MODEL = "gemini-2.5-flash"; 
        
        if (!API_KEY) throw new Error("API Key missing");

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;
        
        const prompt = `Answer in exactly one word: ${question}`;

        const response = await axios.post(url, {
            contents: [{ parts: [{ text: prompt }] }]
        });

        const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) throw new Error("No AI response");

        return text.trim().split(/\s+/)[0].replace(/[^\w]/g, '');
    } catch (error) {
       
        console.error("Gemini Error:", error.response?.data || error.message);
        throw new Error("AI service unavailable");
    }
}

module.exports = { askAI };