import express from "express";
const app = express();
const port = 8080;

// Simulate some CPU load and metrics
let requestCount = 0;

app.get("/", (req, res) => {
  requestCount++;
  res.send("Hello! Observability demo is running 🚀");
});

// /metrics endpoint — mock metrics for Prometheus to scrape
app.get("/metrics", (req, res) => {
  const cpuUsage = Math.random() * 100; // mock %
  const memoryUsage = Math.random() * 1000; // mock MB
  res.type("text/plain");
  res.send(`# HELP demo_cpu_usage CPU usage percent
# TYPE demo_cpu_usage gauge
demo_cpu_usage ${cpuUsage}

# HELP demo_memory_usage Memory usage MB
# TYPE demo_memory_usage gauge
demo_memory_usage ${memoryUsage}

# HELP demo_request_count Total HTTP requests
# TYPE demo_request_count counter
demo_request_count ${requestCount}
`);
});

app.listen(port, () => console.log(`App running at http://localhost:${port}`));
