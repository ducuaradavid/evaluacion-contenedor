// src/utils/cloudEngine.js

const SUPABASE_URL = 'https://mfrxwhvruefolnbywcaa.supabase.co'; 
const SUPABASE_ANON_KEY = 'sb_publishable_FrdWy7Ad3P-hYm2AkTirBQ_lG1L23T-'; // Tus credenciales reales de la captura

const syncData = async (customKey = null) => {
    const url = `${SUPABASE_URL}/rest/v1/telemetry_logs`;
    const apiKey = customKey !== null ? customKey : SUPABASE_ANON_KEY;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'apikey': apiKey,       
                'Authorization': `Bearer ${apiKey}`,
                'Prefer': 'return=representation'
            },
            body: JSON.stringify({
                device_os: 'Android/iOS (React Native)',
                status_code: 201,
                payload: {
                    bateria: 80,
                    red: '4G'
                }
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        return data; 
    } catch (error) {
        console.error("Error en syncData:", error);
        return []; 
    }
};

// Cambiamos a exportación clásica compatible con Jest por defecto
module.exports = { syncData };