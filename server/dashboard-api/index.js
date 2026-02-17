const express = require('express');
const app = express();
const port = 3001;

// Dummy dashboard data
const dashboardData = [
  { id: 1, title: 'Sales', value: 1200 },
  { id: 2, title: 'Users', value: 350 },
  { id: 3, title: 'Revenue', value: 7800 }
];

// REST endpoint: GET /api/dashboard
app.get('/api/dashboard', (req, res) => {
  res.json(dashboardData);
});

app.listen(port, () => {
  console.log(`Dashboard API server running at http://localhost:${port}`);
});
