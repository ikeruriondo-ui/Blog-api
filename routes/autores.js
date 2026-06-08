const router = require('express').Router();

const connection = require('../db/connection');

router.get('/', (req, res) => {

    const sql = 'SELECT * FROM autores';

    connection.query(sql, (error, result) => {

        if (error) {
            res.status(500).json(error);
        } else {
            res.json(result);
        }

    });

});

router.post('/', (req, res) => {

    const { nombre, email, imagen } = req.body;

    const sql = `
        INSERT INTO autores
        (nombre, email, imagen)
        VALUES (?, ?, ?)
    `;

    connection.query(
        sql,
        [nombre, email, imagen],
        (error, result) => {

            if (error) {
                res.status(500).json(error);
            } else {
                res.json(result);
            }

        }
    );

});

module.exports = router;