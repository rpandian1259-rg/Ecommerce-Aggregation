# Simple Store Manager

A small web app for saving products, customers, and orders to MongoDB.

## Start the app

1. Install dependencies with `npm install`.
2. Add a `.env` file in the project folder with your MongoDB connection and port:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_aggregation
   PORT=5000
   ```

3. Start the server with `npm start`.
4. Open `http://localhost:5000` in a browser.

The server connects to MongoDB before the page is served. Fill in a form and click its Save button. The app sends the information to the API, and the API writes it to MongoDB. A confirmation appears after the save succeeds.

## What you can save

- **Products:** name, category, price, and stock quantity.
- **Customers:** name, email, and city. Each email must be unique.
- **Orders:** customer, product, quantity, and status. The total is calculated for you.

The order form loads saved customers and products so you can select them when creating an order.

## API routes

| Method | Route | Action |
| --- | --- | --- |
| GET / POST | `/api/products` | List or save products |
| GET / POST | `/api/customer` | List or save customers |
| POST | `/api/order` | Save an order |
| GET | `/api/aggregation/*` | Read store reports |
