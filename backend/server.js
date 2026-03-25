process.on('uncaughtException', err => {
  console.error('UNCAUGHT ERROR:', err);
});

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();


// Middleware
app.use(cors());
app.use(express.json()); // allows JSON body parsing


// Create MySQL connection POOL (recommended for scalability)
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'crud_db2',
  waitForConnections: true,
  connectionLimit: 10, // number of concurrent connections
  queueLimit: 0
});

console.log('MySQL Pool created..');


// CREATE (Insert new user)
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
  db.query(sql, [name, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'User created', id: result.insertId });
  });
});





//Read
app.get('/users', (req, res) =>{
    const sql = 'SELECT * FROM users';
    db.query(sql, (err, result) =>{
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.get('/users/:id', (req, res) =>{
const {id} = req.params;
const sql = 'SELECT * FROM users WHERE id = ?';

db.query(sql, [id], (err, result) =>{
      if (err) return res.status(500).json(err);
      res.json(result[0]);
});

});


app.put('/users/:id', (req, res) =>{
const {id} = req.params;
const { name, email } = req.body;

const sql = 'UPDATE users SET name = ?, email =? WHERE id = ?';

db.query(sql, [name, email, id], (err, result) =>{
      if (err) return res.status(500).json(err);
      res.json({message: "User updated"});
});

});


app.delete('/users/:id', (req, res) =>{
const {id} = req.params;

const sql = 'DELETE FROM users WHERE id = ?';

db.query(sql, [id], (err, result) =>{
      if (err) return res.status(500).json(err);
      res.json({message: "User deleted"});
});

});



console.log('Before listen...');

app.listen(5001, () => {
  console.log('Server running on http://localhost:5001');
});

console.log('After listen...');