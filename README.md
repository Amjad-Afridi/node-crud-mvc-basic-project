# Node Express MVC — Products CRUD API

A RESTful API built with **Node.js** and **Express** following the **MVC pattern**. Uses an **in-memory array** as the data store — no external database required. No view layer (JSON responses only).

---

## Project Structure

```
node-crud-mvc-basic-project/
├── data/
│   └── productStore.js       # In-memory array (the "database")
├── models/
│   └── Product.js            # Product class with validation
├── controllers/
│   └── productController.js  # Business logic for each route
├── routes/
│   └── productRoutes.js      # Route → Controller mapping
├── middleware/
│   ├── errorHandler.js       # Global JSON error handler
│   └── notFound.js           # 404 catch-all
├── thunder-client/
│   └── Products.tc.json      # Thunder Client test collection
├── app.js                    # Express app configuration
├── server.js                 # HTTP server entry point
└── package.json
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start with auto-reload (development)
npm run dev

# Start without auto-reload
npm start
```

Server runs on **http://localhost:3000** by default.

---

## API Endpoints

| Method   | URL                                  | Description                     |
| -------- | ------------------------------------ | ------------------------------- |
| `GET`    | `/api/products`                      | Get all products                |
| `GET`    | `/api/products?category=Electronics` | Filter by category              |
| `GET`    | `/api/products/:id`                  | Get product by ID               |
| `POST`   | `/api/products`                      | Create a new product            |
| `PUT`    | `/api/products/:id`                  | Update a product (full replace) |
| `DELETE` | `/api/products/:id`                  | Delete a product                |

---

## Request Body (POST / PUT)

```json
{
  "name": "Mechanical Keyboard",
  "description": "TKL mechanical keyboard with blue switches",
  "price": 89.99,
  "category": "Electronics",
  "inStock": true
}
```

**Required fields:** `name`, `price`  
**Optional fields:** `description`, `category` (default: `"Uncategorized"`), `inStock` (default: `true`)

---

## Response Format

All responses follow this consistent structure:

```json
{
  "success": true | false,
  "count": 3,         // (GET all only)
  "message": "...",   // (mutations & errors)
  "data": { ... }     // product or array
}
```

---

## Thunder Client Testing

1. Install the [Thunder Client](https://marketplace.visualstudio.com/items?itemName=rangav.vscode-thunder-client) VS Code extension.
2. Open Thunder Client → **Collections** tab → **Import**.
3. Select `thunder-client/Products.tc.json`.
4. Make sure the server is running (`npm run dev`).
5. Run requests in the order listed (1–10).

### Seeded Product IDs (ready to use)

| Product           | ID                                     |
| ----------------- | -------------------------------------- |
| Wireless Keyboard | `a1b2c3d4-e5f6-7890-abcd-ef1234567890` |
| Standing Desk     | `b2c3d4e5-f6a7-8901-bcde-f12345678901` |
| USB-C Hub         | `c3d4e5f6-a7b8-9012-cdef-123456789012` |

> **Note:** Data resets every time the server restarts (in-memory store).
