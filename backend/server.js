const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const connection = require('./mysql');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create users table if not exists
connection.query(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
  )
`, (err) => {
  if (err) console.error('Error creating table:', err);
  else console.log('Users table ready');
});

app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!' });
});

// Register route
app.post('/register', async (req, res) => {
  const { user_name, email, password } = req.body;

  console.log('Received registration data:', req.body);

  if (!user_name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    connection.query(
      'INSERT INTO users (user_name, email, password) VALUES (?, ?, ?)',
      [user_name, email, hashedPassword],
      (err, result) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ message: 'Email already exists' });
          }
          return res.status(500).json({ message: 'Database error' });
        }
        res.status(201).json({ message: 'User registered successfully' });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login route
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  connection.query(
    'SELECT * FROM users WHERE email = ?',
    [email],
    async (err, results) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }

      if (results.length === 0) {
        return res.status(400).json({ message: 'Invalid email or password' });
      }

      const user = results[0];
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid email or password' });
      }

      res.json({ message: 'Login successful', user: { id: user.id, user_name: user.user_name, email: user.email } });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});