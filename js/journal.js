// js/journal.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Theme (Reuse logic to ensure consistency)
    initTheme();

    // 2. Parse URL Parameters
    const urlParams = new URLSearchParams(window.location.search);
    const section = urlParams.get('section');

    if (!section) {
        window.location.href = 'index.html'; // Redirect if no section
        return;
    }

    // 3. Set Read-Only Fields
    const now = new Date();
    
    // Format Date: YYYY-MM-DD
    const isoDate = now.toISOString().split('T')[0];
    // Format Time: HH:MM
    const timeString = now.toTimeString().split(' ')[0].substring(0, 5);

    document.getElementById('displayDate').textContent = isoDate;
    document.getElementById('displayTime').textContent = timeString;
    document.getElementById('displaySection').textContent = section;

    // 4. Handle Save
    const form = document.getElementById('journalForm');
    const saveBtn = document.getElementById('saveBtn');
    const statusMsg = document.getElementById('statusMessage');
    const textArea = document.getElementById('entryText');

    // Focus text area automatically for writing-first exp.
    textArea.focus();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const textContent = textArea.value.trim();
        if (!textContent) {
            statusMsg.textContent = "Please write something before saving.";
            statusMsg.className = "error";
            return;
        }

        // Lock UI
        saveBtn.disabled = true;
        saveBtn.textContent = "Saving...";
        statusMsg.textContent = "";

        // Prepare Payload
        const payload = {
            date: isoDate,
            time: timeString,
            section: section,
            text: textContent
        };

        // Call sync.js function
        if (typeof saveEntry !== 'function') {
            console.error("CRITICAL: saveEntry function missing.");
            statusMsg.textContent = "System Error: Sync module missing.";
            statusMsg.className = "error";
            saveBtn.disabled = false;
            return;
        }

        saveEntry(payload)
            .then(() => {
                // Success
                statusMsg.textContent = "Saved successfully!";
                statusMsg.className = "success";
                saveBtn.textContent = "Saved ✓";
                
                // Clear and Redirect
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            })
            .catch((err) => {
                // Error
                console.error("Save Failed:", err);
                statusMsg.textContent = "Failed to save. Check internet connection.";
                statusMsg.className = "error";
                saveBtn.disabled = false;
                saveBtn.textContent = "Try Save Again";
            });
    });
});

// Theme Logic (Must be present here too)
function initTheme() {
    const toggleBtn = document.getElementById('themeToggle');
    const storedTheme = localStorage.getItem('theme');
    
    // Check local storage only (system pref handled on index or first load)
    if (storedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
}