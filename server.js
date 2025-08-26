const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Optional: parse JSON for form submissions
app.use(express.json());

// Serve pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/demo.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo.html'));
});

app.get('/survey.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'survey.html'));
});

app.get('/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/accessibility.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'accessibility.html'));
});

app.get('/bias.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'bias.html'));
});

// Example POST route for survey submission
app.post('/submit-feedback', (req, res) => {
  console.log("Feedback received:", req.body);
  res.status(200).send({ message: "Feedback saved" });
});

// Example GET route for dashboard feedback
app.get('/get-feedback', (req, res) => {
  // Return sample data for testing
  res.json([
    { sus1: 4, sus2: 2, trust1: 5, fairness1: 4, access1: 5 },
    { sus1: 3, sus2: 3, trust1: 4, fairness1: 3, access1: 4 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
