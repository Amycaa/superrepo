const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'propaganda'
});

app.get('/api/streets', (req, res) => {
    conn.query('SELECT * FROM utcak ORDER  BY varos ASC ', (err, results) => {
        if (err) {
            console.error('Error fetching streets:', err);
            return res.status(500).json({ error: 'Failed to fetch streets' });
        } else {
            return res.json(results);
        }})
})

app.get('/api/plakatok/by-lat/:lat/by-long/:long', (req, res) => {
    const { lat, long } = req.params;
    const sql = `
        SELECT p.* FROM plakatok p 
        INNER JOIN kihelyezesek k ON p.id = k.plakat_id 
        WHERE ABS(k.szelessegi - ?) < 0.1 AND ABS(k.hosszusagi - ?) < 0.1`;

    conn.query(sql, [lat, long], (err, results) => {
        if (err) {
            console.error('Error:', err);
            return res.status(500).json({ error: 'Hiba a lekérdezésben' });
        }
        res.json(results);
    });
});

app.get('/api/by-search/:search_word', (req, res) => {
    const word = `%${req.params.search_word}%`;
    const sql = `
        SELECT u.varos, u.nev, u.jelleg, p.part, p.felirat, p.kep 
        FROM utcak u
        INNER JOIN kihelyezesek k ON u.szelessegi = k.szelessegi AND u.hosszusagi = k.hosszusagi
        INNER JOIN plakatok p ON k.plakat_id = p.id
        WHERE u.nev LIKE ? OR u.varos LIKE ? OR p.part LIKE ?`;

    conn.query(sql, [word, word, word], (err, results) => {
        if (err) {
            console.error('Error:', err);
            return res.status(500).json({ error: 'Hiba a keresésben' });
        }
        res.json(results);
    });
});

app.get('/api/kihelyezesek', (req, res) => {
    const sql = `
        SELECT * FROM utcak 
        INNER JOIN kihelyezesek ON utcak.szelessegi = kihelyezesek.szelessegi AND utcak.hosszusagi = kihelyezesek.hosszusagi
        INNER JOIN plakatok ON kihelyezesek.plakat_id = plakatok.id`;

    conn.query(sql, (err, results) => {
        if (err) {
            console.error('Error:', err);
            return res.status(500).json({ error: 'Hiba a listázásban' });
        }
        res.json(results);
    });
});

app.post('/api/kihelyezes', (req, res) => {
    const { szelessegi, hosszusagi, plakat_id } = req.body;
    const sql = 'INSERT INTO kihelyezesek (szelessegi, hosszusagi, plakat_id) VALUES (?, ?, ?)';
    conn.query(sql, [szelessegi, hosszusagi, plakat_id], (err, results) => {
        if (err) {
            console.error('Error:', err);
            return res.status(500).json({ error: 'Hiba a plakát kihelyezésében' });
        }
        res.json({ message: 'Plakát sikeresen kihelyezve', id: results.insertId });
    });
})

const PORT = 3000;

app.listen(PORT, ()=> {
    console.log('asd')
})