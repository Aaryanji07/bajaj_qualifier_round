const math = require('../services/mathService');
const { askAI } = require('../services/aiService');

const EMAIL = process.env.OFFICIAL_EMAIL;

exports.processRequest = async (req, res) => {
    try {
        const body = req.body;
        const keys = Object.keys(body);


        if (keys.length !== 1) {
            return res.status(400).json({ 
                is_success: false, 
                official_email: EMAIL, 
                error: "Exactly one key (fibonacci, prime, lcm, hcf, AI) is required." 
            });
        }

        const key = keys[0];
        const val = body[key];
        let data;

   
        switch (key) {
            case 'fibonacci':
                if (!Number.isInteger(val)) throw new Error("Input must be an integer");
                data = math.getFibonacci(val);
                break;
            case 'prime':
                if (!Array.isArray(val)) throw new Error("Input must be an array");
                data = val.filter(n => math.isPrime(n));
                break;
            case 'lcm':
                if (!Array.isArray(val)) throw new Error("Input must be an array");
                data = val.reduce((a, b) => math.lcm(a, b));
                break;
            case 'hcf':
                if (!Array.isArray(val)) throw new Error("Input must be an array");
                data = val.reduce((a, b) => math.gcd(a, b));
                break;
            case 'AI':
                if (typeof val !== 'string') throw new Error("Input must be a string");
                data = await askAI(val);
                break;
            default:
                return res.status(400).json({ 
                    is_success: false, 
                    official_email: EMAIL, 
                    error: "Invalid functional key" 
                });
        }

      
        res.status(200).json({
            is_success: true,
            official_email: EMAIL,
            data: data
        });

    } catch (err) {
    
        res.status(400).json({
            is_success: false,
            official_email: EMAIL,
            error: err.message
        });
    }
};

exports.healthCheck = (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL
    });
};