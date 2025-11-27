# 📚 BookStore - Full Stack Application

A modern full-stack bookstore application with React frontend, Node.js/Express backend, and MySQL database.

![BookStore App](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MySQL](https://img.shields.io/badge/Database-MySQL-orange)

## ✨ Features

- 📖 Browse books by multiple categories
- 🔍 Real-time search by title or author
- 🛒 Dynamic shopping cart with quantity management
- 💰 Price calculation and checkout
- 📊 Inventory management with stock tracking
- 🎨 Responsive design for all devices

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Lucide React** - Modern icon library
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL2** - Database driver
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request parsing

### Database
- **MySQL** - Relational database

## 📋 Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL](https://dev.mysql.com/downloads/) (v8.0 or higher)
- npm (comes with Node.js)

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/bookstore-app.git
cd bookstore-app
```

### 2️⃣ Database Setup

**Option A: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open `database/setup.sql`
4. Execute the script

**Option B: Using Command Line**
```bash
mysql -u root -p < database/setup.sql
```

This will:
- Create the `bookstore` database
- Create all required tables (books, orders, order_items)
- Insert 20 sample books

### 3️⃣ Backend Setup
```bash
# Navigate to server folder
cd server

# Install dependencies
npm install

# IMPORTANT: Update MySQL credentials
# Open server.js and change line 14-18:
```

Edit `server/server.js`:
```javascript
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'YOUR_MYSQL_PASSWORD',  // ⬅️ CHANGE THIS!
  database: 'bookstore'
});
```
```bash
# Start the server
npm start
```

✅ Server will run on: `http://localhost:5000`

### 4️⃣ Frontend Setup

Open a **NEW terminal window**:
```bash
# Navigate to client folder
cd client

# Install dependencies
npm install

# Start the React app
npm start
```

✅ Frontend will automatically open at: `http://localhost:3000`

## 🎯 Usage

1. **Browse Books** - View all available books on the homepage
2. **Filter by Category** - Click category buttons to filter books
3. **Search** - Use the search bar to find books by title or author
4. **Add to Cart** - Click "Add to Cart" on any book
5. **Manage Cart** - Click the cart icon to view/edit your cart
6. **Adjust Quantities** - Use +/- buttons to change quantities
7. **Checkout** - Click "Checkout" to place your order

## 📁 Project Structure