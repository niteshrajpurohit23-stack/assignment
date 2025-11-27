// const mysql = require('mysql2');

// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'appuser',
//   password: 'your_password_here',
//   database: 'bookstore'
// });

// db.connect((err) => {
//   if (err) throw err;
//   console.log('MySQL Connected...');
// });







// server.js - Node.js Backend with MySQL
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'appuser',
  password: 'your_password_here',
  database: 'bookstore'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Create tables if they don't exist
const createTables = () => {
  const createBooksTable = `
    CREATE TABLE IF NOT EXISTS books (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      category VARCHAR(100),
      image VARCHAR(500),
      stock INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createOrdersTable = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      total_amount DECIMAL(10, 2) NOT NULL,
      status VARCHAR(50) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const createOrderItemsTable = `
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT,
      book_id INT,
      quantity INT NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (book_id) REFERENCES books(id)
    )
  `;

  db.query(createBooksTable, (err) => {
    if (err) console.error('Error creating books table:', err);
  });

  db.query(createOrdersTable, (err) => {
    if (err) console.error('Error creating orders table:', err);
  });

  db.query(createOrderItemsTable, (err) => {
    if (err) console.error('Error creating order_items table:', err);
  });

  // Insert sample books if table is empty
  db.query('SELECT COUNT(*) as count FROM books', (err, results) => {
    if (!err && results[0].count === 0) {
      const sampleBooks = [
        ['The Great Gatsby', 'F. Scott Fitzgerald', 12.99, 'Classic', 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300', 15],
        ['1984', 'George Orwell', 14.99, 'Classic', 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300', 20],
        ['To Kill a Mockingbird', 'Harper Lee', 13.99, 'Classic', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300', 12],
        ['Pride and Prejudice', 'Jane Austen', 11.99, 'Romance', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', 18],
        ['The Hobbit', 'J.R.R. Tolkien', 15.99, 'Fantasy', 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=300', 25],
        ['Harry Potter', 'J.K. Rowling', 16.99, 'Fantasy', 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=300', 30]
      ];

      const insertQuery = 'INSERT INTO books (title, author, price, category, image, stock) VALUES ?';
      db.query(insertQuery, [sampleBooks], (err) => {
        if (err) console.error('Error inserting sample books:', err);
        else console.log('Sample books inserted');
      });
    }
  });
};

createTables();

// API Routes

// Get all books
app.get('/api/books', (req, res) => {
  const query = 'SELECT * FROM books ORDER BY id DESC';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Get single book
app.get('/api/books/:id', (req, res) => {
  const query = 'SELECT * FROM books WHERE id = ?';
  db.query(query, [req.params.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(results[0]);
  });
});

// Add new book
app.post('/api/books', (req, res) => {
  const { title, author, price, category, image, stock } = req.body;
  const query = 'INSERT INTO books (title, author, price, category, image, stock) VALUES (?, ?, ?, ?, ?, ?)';
  
  db.query(query, [title, author, price, category, image, stock], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: result.insertId, message: 'Book added successfully' });
  });
});

// Update book
app.put('/api/books/:id', (req, res) => {
  const { title, author, price, category, image, stock } = req.body;
  const query = 'UPDATE books SET title = ?, author = ?, price = ?, category = ?, image = ?, stock = ? WHERE id = ?';
  
  db.query(query, [title, author, price, category, image, stock, req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ message: 'Book updated successfully' });
  });
});

// Delete book
app.delete('/api/books/:id', (req, res) => {
  const query = 'DELETE FROM books WHERE id = ?';
  db.query(query, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ message: 'Book deleted successfully' });
  });
});

// Create order
app.post('/api/orders', (req, res) => {
  const { customer_name, customer_email, items, total_amount } = req.body;
  
  const orderQuery = 'INSERT INTO orders (customer_name, customer_email, total_amount) VALUES (?, ?, ?)';
  
  db.query(orderQuery, [customer_name, customer_email, total_amount], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    const orderId = result.insertId;
    const orderItems = items.map(item => [orderId, item.book_id, item.quantity, item.price]);
    const itemsQuery = 'INSERT INTO order_items (order_id, book_id, quantity, price) VALUES ?';
    
    db.query(itemsQuery, [orderItems], (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ order_id: orderId, message: 'Order placed successfully' });
    });
  });
});

// Get all orders
app.get('/api/orders', (req, res) => {
  const query = `
    SELECT o.*, 
           JSON_ARRAYAGG(
             JSON_OBJECT(
               'book_id', oi.book_id,
               'title', b.title,
               'quantity', oi.quantity,
               'price', oi.price
             )
           ) as items
    FROM orders o
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN books b ON oi.book_id = b.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Search books
app.get('/api/books/search/:term', (req, res) => {
  const searchTerm = `%${req.params.term}%`;
  const query = 'SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR category LIKE ?';
  
  db.query(query, [searchTerm, searchTerm, searchTerm], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});