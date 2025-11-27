-- Create the database
CREATE DATABASE IF NOT EXISTS bookstore;

-- Use the database
USE bookstore;

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100),
  image VARCHAR(500),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(255) NOT NULL,
  customer_email VARCHAR(255) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  book_id INT,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);

-- Insert sample books data
INSERT INTO books (title, author, price, category, image, stock) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', 12.99, 'Classic', 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300', 15),
('1984', 'George Orwell', 14.99, 'Classic', 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=300', 20),
('To Kill a Mockingbird', 'Harper Lee', 13.99, 'Classic', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300', 12),
('Pride and Prejudice', 'Jane Austen', 11.99, 'Romance', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', 18),
('The Hobbit', 'J.R.R. Tolkien', 15.99, 'Fantasy', 'https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=300', 25),
('Harry Potter', 'J.K. Rowling', 16.99, 'Fantasy', 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?w=300', 30),
('The Catcher in the Rye', 'J.D. Salinger', 13.49, 'Classic', 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300', 14),
('Lord of the Rings', 'J.R.R. Tolkien', 24.99, 'Fantasy', 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=300', 22),
('The Da Vinci Code', 'Dan Brown', 15.99, 'Mystery', 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300', 17),
('Gone Girl', 'Gillian Flynn', 14.49, 'Mystery', 'https://images.unsplash.com/photo-1526243741027-444d633d7365?w=300', 19),
('The Alchemist', 'Paulo Coelho', 12.99, 'Fiction', 'https://images.unsplash.com/photo-1515869424537-7451fc30d9ed?w=300', 28),
('Brave New World', 'Aldous Huxley', 13.99, 'Science Fiction', 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=300', 16),
('The Hunger Games', 'Suzanne Collins', 14.99, 'Science Fiction', 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300', 24),
('Dune', 'Frank Herbert', 18.99, 'Science Fiction', 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=300', 21),
('Jane Eyre', 'Charlotte Brontë', 12.49, 'Romance', 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300', 13),
('Wuthering Heights', 'Emily Brontë', 11.99, 'Romance', 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300', 15),
('The Shining', 'Stephen King', 15.49, 'Horror', 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=300', 20),
('It', 'Stephen King', 16.99, 'Horror', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300', 18),
('Animal Farm', 'George Orwell', 10.99, 'Classic', 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300', 26),
('Fahrenheit 451', 'Ray Bradbury', 13.99, 'Science Fiction', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', 19);

-- Verify the data
SELECT 'Books table created and populated' as Status;
SELECT COUNT(*) as 'Total Books' FROM books;