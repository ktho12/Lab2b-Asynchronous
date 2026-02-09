// Katelyn Thomas - N01102409 - Lab 2b

const express = require('express');
const fs = require('fs').promises;

const app = express();
const port = 3000;

function fetchDataCallback(callback) {
    setTimeout(() => {
        callback(null, { id: 1, name: "Katelyn" });
    }, 1000)
}

app.get("/callback", (req, res) => {
    fetchDataCallback((err, data) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(data);
    });
});

// promises
function fetchPromise() {
    return new Promise((resolve, reject) => {
        fetchDataCallback((err, data) => {
            if (err) reject(err);
            else resolve(data)
        });
    });
}

app.get("/promise", (req, res) => {
    fetchPromise()
        .then(data => res.json(data))
        .catch(err => res.status(500).json({ error: "Promise failed" }));
});

// async, await
app.get("/async", async (req, res) => {
    try {
        const data = await fetchPromise();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Async failed" });
    }
});

// fs.promises
app.get("/file", async (req, res) => {
    try {
        const content = await fs.readFile('example.txt', 'utf8');
        res.json({ fileContent: content });
    } catch (err) {
        res.status(500).json({ error: "File read failed" });
    }
});

// delay

function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function login() {
    await simulateDelay(500);
    return "User logged in";
}

async function fetchUserData() {
    await simulateDelay(500);
    return "User details fetched";
}

async function renderPage() {
    await simulateDelay(500);
    return "Page rendered";
}

app.get("/chain", async (req, res) => {
    try {
        const step1 = await login();
        const step2 = await fetchUserData();
        const step3 = await renderPage();
        res.json({ steps: [step1, step2, step3] });
    } catch (err) {
        res.status(500).json({ error: "Chain delay failed" });

    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});