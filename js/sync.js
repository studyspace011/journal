// js/sync.js
// Responsible for talking to the Backend. 

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzEh-GMjK2mc4j9V2L-3ab-dqy6keD5hSS_njNLhaxVaqjI6lq7ndKJ-okqZlHKMC7EsA/exec";

/**
 * Sends the journal entry to the Google Sheet.
 * @param {Object} entryData - { date, time, section, text }
 * @returns {Promise}
 */
function saveEntry(entryData) {
    console.log("🔄 sync.js: Initiating save...", entryData);

    return fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        // 'text/plain' use karne se browser 'OPTIONS' pre-check request nahi bhejta.
        // Backend seedha body padh lega.
        headers: {
            "Content-Type": "text/plain;charset=utf-8", 
        },
        body: JSON.stringify(entryData)
    })
    .then(response => {
        // Google script humesha redirect ya text response deta hai.
        return response.text(); 
    })
    .then(result => {
        console.log("✅ Server response:", result);
        // Kabhi kabhi script error bhi text me bhejti hai, toh hum check kar lete hain
        if (result.includes("error")) {
            throw new Error("Server Script Error: " + result);
        }
        return true;
    })
    .catch(error => {
        console.error("❌ sync.js: Network Error", error);
        throw error;
    });
}