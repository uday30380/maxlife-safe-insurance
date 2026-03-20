import axios from 'axios';

// --- API Keys (Note: Read from .env in Vite frontend) ---
const KEYS = {
    OPEN_WEATHER: import.meta.env.VITE_OPENWEATHER_API_KEY,
    IQAIR: import.meta.env.VITE_IQAIR_API_KEY,
    GOOGLE_MAPS: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    // Note: Secret keys like Razorpay Secret, Twilio Token, OpenAI Key 
    // should ideally live on a backend (like Firebase Cloud Functions).
    // For this frontend prototype, we will structure the API requests here 
    // to simulate backend behavior so it works for the hackathon presentation.
    RAZORPAY_KEY: import.meta.env.VITE_RAZORPAY_KEY_ID,
    OPENAI: import.meta.env.VITE_OPENAI_API_KEY,
};

/**
 * 1. OpenWeatherMap API - Check weather conditions and thresholds
 */
export const fetchWeatherRisk = async (city) => {
    try {
        if (!KEYS.OPEN_WEATHER || KEYS.OPEN_WEATHER === 'your_openweathermap_key_here') {
            // Return mock data if key not provided
            return { temp: 24, condition: 'Rain', description: 'Heavy Rain', riskLevel: 'High', payoutTriggered: true };
        }
        const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${KEYS.OPEN_WEATHER}&units=metric`);
        const data = res.data;

        // Define Threshold (e.g., Heavy Rain ID 502, or Temp > 40C)
        const isSevereWeather = data.weather[0].id >= 200 && data.weather[0].id <= 531;

        return {
            temp: data.main.temp,
            condition: data.weather[0].main,
            description: data.weather[0].description,
            riskLevel: isSevereWeather ? 'High' : 'Low',
            payoutTriggered: isSevereWeather
        };
    } catch (error) {
        console.error("OpenWeather API Error:", error);
        return { error: true, message: error.message };
    }
};

/**
 * 2. IQAir API - Air pollution detection
 */
export const fetchAQIRisk = async (city, state, country = 'India') => {
    try {
        if (!KEYS.IQAIR || KEYS.IQAIR === 'your_iqair_key_here') {
            return { aqi: 210, riskLevel: 'Poor', payoutTriggered: true }; // Mock response
        }
        // IQAir requires city, state, country hierarchy
        const res = await axios.get(`https://api.airvisual.com/v2/city?city=${city}&state=${state}&country=${country}&key=${KEYS.IQAIR}`);
        const aqi = res.data.data.current.pollution.aqius;

        // Threshold (e.g., AQI > 200 is hazardous)
        const isHazardous = aqi > 200;

        return {
            aqi,
            riskLevel: aqi <= 50 ? 'Good' : aqi <= 150 ? 'Moderate' : 'Poor',
            payoutTriggered: isHazardous
        };
    } catch (error) {
        console.error("IQAir API Error:", error);
        return { error: true, message: error.message };
    }
};

/**
 * 3. AI/Machine Learning (OpenAI API) - Premium calc, fraud, predictive risk
 */
export const analyzeRiskWithAI = async (driverProfile, contextualData) => {
    try {
        if (!KEYS.OPENAI || KEYS.OPENAI === 'your_openai_api_key_here') {
            // Mock simulation
            return { recommendedPremium: 50, fraudRisk: 5, riskPrediction: "High chance of rain delays tomorrow." };
        }

        const prompt = `Analyze this gig worker's profile and current context:
        Profile: ${JSON.stringify(driverProfile)}
        Context: ${JSON.stringify(contextualData)}
        Return a JSON object containing: { recommendedPremium (number in INR), fraudRisk (number 1-100), riskPrediction (short string) }.`;

        const res = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-4o-mini',
                messages: [{ role: 'user', content: prompt }],
                response_format: { type: 'json_object' }
            },
            { headers: { Authorization: `Bearer ${KEYS.OPENAI}` } }
        );

        return JSON.parse(res.data.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI API Error:", error);
        return { error: true, message: error.message };
    }
};

/**
 * 4. Razorpay API - Simulated Payout
 * Note: Payouts require a valid backend auth. For frontend prototypes, we simulate standard order/payment initialization response.
 */
export const simulateRazorpayPayout = async (amountInINR, receiptId) => {
    // In a real scenario, this hits your backend which calls Razorpay's Payouts API
    console.log(`[RAZORPAY SIMULATED] Initiated payout of ₹${amountInINR} for receipt: ${receiptId}`);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ success: true, transactionId: `pay_${Math.random().toString(36).substr(2, 9)}`, amount: amountInINR, status: 'processed' });
        }, 1500);
    });
};

/**
 * 5. Twilio API - SMS Notification
 * Note: Browser-based CORS prevents direct Twilio REST calls without a backend proxy.
 */
export const sendSMSAlert = async (phone, message) => {
    console.log(`[TWILIO SIMULATED] Sending SMS to ${phone}: ${message}`);
    return new Promise((resolve) => {
        setTimeout(() => resolve({ success: true, messageSid: `SM${Math.random().toString(36).substr(2, 9)}` }), 1000);
    });
};

/**
 * 6. Mapbox API - Traffic and Routing Failures
 */
export const fetchTrafficDisruption = async (coordinates) => {
    // Example: fetch Mapbox Directions logic
    console.log(`[MAPBOX SIMULATED] Checking traffic at ${coordinates}`);
    return { hasDisruption: false, delayMinutes: 5 };
};
