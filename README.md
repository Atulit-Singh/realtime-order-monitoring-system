# Realtime Order Monitoring System

A realtime backend system built using Node.js, MySQL, and WebSockets that automatically pushes database updates to connected clients whenever changes occur in the `orders` table.

## Features

- Realtime updates without client polling
- MySQL database triggers for event generation
- WebSocket-based event broadcasting
- Event-driven backend architecture
- REST APIs for order management
- Live monitoring dashboard
- Modular backend structure

---

# Tech Stack

- Node.js
- Express.js
- MySQL
- WebSockets (`ws`)
- HTML/CSS/JavaScript

---

# System Architecture

```text
Client Dashboard
       ↓
WebSocket Connection
       ↓
Node.js Backend Server
       ↓
Event Listener
       ↓
order_events Table
       ↓
MySQL Triggers
       ↓
orders Table
```

---

# Database Tables

## orders

Stores active order information.

| Column | Type |
|---|---|
| id | INT |
| customer_name | VARCHAR |
| product_name | VARCHAR |
| status | VARCHAR |
| updated_at | TIMESTAMP |

---

## order_events

Stores database change events.

| Column | Type |
|---|---|
| event_id | INT |
| operation_type | VARCHAR |
| order_id | INT |
| customer_name | VARCHAR |
| product_name | VARCHAR |
| status | VARCHAR |
| created_at | TIMESTAMP |

---

# API Endpoints

## Create Order

POST `/api/orders`

Example Body:

```json
{
  "customer_name": "Atulit",
  "product_name": "Laptop",
  "status": "pending"
}
```

---

## Get All Orders

GET `/api/orders`

---

## Update Order

PUT `/api/orders/:id`

Example Body:

```json
{
  "status": "shipped"
}
```

---

## Delete Order

DELETE `/api/orders/:id`

---

# Realtime Flow

1. An order is inserted/updated/deleted.
2. MySQL trigger creates an event in `order_events`.
3. Backend listener detects new events.
4. WebSocket server broadcasts updates.
5. Connected clients receive updates instantly.

---

# Scalability & Efficiency Considerations

- WebSockets were used instead of frontend polling to reduce unnecessary API requests.
- Only incremental database events are processed using event IDs.
- Event-driven architecture minimizes redundant database reads.
- Modular design allows future migration to distributed event systems like Kafka or RabbitMQ.
- Realtime updates are pushed only when actual database changes occur.

---

# Project Structure

```text
apt-realtime-orders/
│
├── client/
│   └── index.html
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── listener/
│   │   └── eventListener.js
│   │
│   ├── routes/
│   │   └── orderRoutes.js
│   │
│   ├── websocket/
│   │   └── websocket.js
│   │
│   └── server.js
│
├── package.json
└── README.md
```

---

# How To Run

## 1. Clone Repository

```bash
git clone <repository-url>
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure MySQL Database

Create a MySQL database manually using MySQL CLI or MySQL Workbench.

Then create:

- `orders` table
- `order_events` table
- required MySQL triggers

Update database credentials inside:

```text
server/config/db.js
```

---

## 4. Start Backend Server

```bash
npm run dev
```

---

## 5. Open Client Dashboard

Open:

```text
client/index.html
```

in browser.



---

# Future Improvements

- Docker deployment
- Authentication
- Kafka/RabbitMQ integration
- Redis caching
- Cloud deployment (AWS/GCP)
- Role-based dashboards

---

# Author

Atulit Singh Chandrawat


# MySQL Setup Queries

## Create orders Table

```sql
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255),
    product_name VARCHAR(255),
    status VARCHAR(50),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP
);
```

---

## Create order_events Table

```sql
CREATE TABLE order_events (
    event_id INT AUTO_INCREMENT PRIMARY KEY,
    operation_type VARCHAR(20),
    order_id INT,
    customer_name VARCHAR(255),
    product_name VARCHAR(255),
    status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```