# 📊 Monitoring Demo with Node.js, Prometheus & Grafana

This project is a **monitoring demo** that shows how to expose metrics from a Node.js application, collect them with **Prometheus**, and visualize them with **Grafana**.

---

## 🚀 Stack

- **Node.js (Express + prom-client)** → Web app running on `localhost:4000`
    
- **Prometheus** → Scrapes metrics from the Node.js app on `/metrics`
    
- **Grafana** → Visualizes metrics in dashboards
    

---

## 📂 Project Structure

monitoring-demo/
 ├── docker-compose.yml
 ├── prometheus.yml
 └── node-app/
      ├── package.json
      ├── server.js
      └── Dockerfile

---

## 🛠 How it Works

1. The **Node.js app** exposes default system metrics (CPU, memory, event loop lag) and a custom counter `http_requests_total`.
    
    - Endpoint: `http://localhost:4000/metrics`
        
    - Every visit to `/` increases the counter.
        
2. **Prometheus** scrapes metrics from the Node.js app (`node-app:4000`).
    
    - Config in `prometheus.yml`
        
3. **Grafana** connects to Prometheus and visualizes metrics.
    
    - Data source URL: `http://prometheus:9090`
        

---

## ▶️ Run the Project

Make sure you have **Docker** & **Docker Compose** installed.

`docker-compose up --build`

Services will be available at:

- Node.js app → [http://localhost:4000](http://localhost:4000)
    
- Metrics endpoint → [http://localhost:4000/metrics](http://localhost:4000/metrics)
    
- Prometheus → [http://localhost:9090](http://localhost:9090)
    
- Grafana → [http://localhost:3000](http://localhost:3000) (login: `admin/admin`)
    

---

## 📊 Grafana Setup

1. Go to Grafana → **Connections → Data Sources → Add data source → Prometheus**
    
2. Set URL to:
    
    `http://prometheus:9090`
    
3. Save & Test → should return _Data source is working_.
    

---

## 🔍 Example Queries

- Requests per second:
    
    `rate(http_requests_total[1m])`
    
- Total requests in the last 5 minutes:
    
    `increase(http_requests_total[5m])`
    
- Memory usage:
    
    `process_resident_memory_bytes`
    
- CPU usage:
    
    `rate(process_cpu_seconds_total[1m])`
    

---

## 📈 Example Dashboard

- **Panel 1:** Requests/sec (`rate(http_requests_total[1m])`)
    
- **Panel 2:** Memory usage (`process_resident_memory_bytes`)
    
- **Panel 3:** CPU usage (`rate(process_cpu_seconds_total[1m])`)
    

👉 Refresh `http://localhost:4000/` a few times and you’ll see the counters increase in Grafana.

---

## ✅ What We Learned

- How to **expose custom metrics** in Node.js using `prom-client`.
    
- How to **scrape metrics with Prometheus**.
    
- How to **create dashboards in Grafana**.
    
- The standard DevOps observability flow: **App → Prometheus → Grafana**.