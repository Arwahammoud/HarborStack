# ⚓ HarborStack API — Twin CRUD (Express)

A simple backend prototype built with Express for managing **crews** and **shifts** using in-memory data.

---

## 📦 Project Setup

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000
```

---

## 🚀 Run the Project

### Development (with nodemon)

```bash
npm run dev
```

### Production

```bash
npm start
```

Server will run on:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 👷 Crews

| Method | Endpoint            | Description     |
| ------ | ------------------- | --------------- |
| GET    | `/api/v1/crews`     | Get all crews   |
| GET    | `/api/v1/crews/:id` | Get crew by ID  |
| POST   | `/api/v1/crews`     | Create new crew |
| PUT    | `/api/v1/crews/:id` | Update crew     |
| DELETE | `/api/v1/crews/:id` | Delete crew     |

---

### ⛴️ Shifts

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| GET    | `/api/v1/shifts`     | Get all shifts   |
| GET    | `/api/v1/shifts/:id` | Get shift by ID  |
| POST   | `/api/v1/shifts`     | Create new shift |
| PUT    | `/api/v1/shifts/:id` | Update shift     |
| DELETE | `/api/v1/shifts/:id` | Delete shift     |

---

## 🧠 Notes

- Data is stored **in-memory** (no database)
- IDs are generated using:

  ```
  new Date().getTime()
  ```

- Server uses **dotenv** for configuration
- Includes a **custom logger middleware** for tracking requests

---

## 📁 Project Structure

```
harborstack-api/
├── app.js
├── data.js
├── .env
├── .env.example
├── .gitignore
└── package.json
```

---

## 🛠️ Technologies Used

- Node.js
- Express
- dotenv
- nodemon

---
