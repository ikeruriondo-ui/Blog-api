const router = require('express').Router();

const connection = require('../db/connection');

router.get('/', (req, res) => {

  const sql = `
    SELECT
        posts.id,
        posts.titulo,
        posts.descripcion,
        posts.fecha_creacion,
        posts.categoria,
        autores.nombre,
        autores.email,
        autores.imagen
    FROM posts
    JOIN autores
        ON posts.autor_id = autores.id
`;

    connection.query(sql, (error, result) => {

        if (error) {
            res.status(500).json(error);
        } else {
            res.json(result);
        }

    });

});

router.post('/', (req, res) => {

    const {
        titulo,
        descripcion,
        categoria,
        autor_id
    } = req.body;

    const sql = `
        INSERT INTO posts
        (titulo, descripcion, categoria, autor_id)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [titulo, descripcion, categoria, autor_id],
        (error, result) => {

            if (error) {
                res.status(500).json(error);
            } else {
                res.json(result);
            }

        }
    );

});

router.get('/autor/:autorId', (req, res) => {

    const { autorId } = req.params;

    const sql = `
        SELECT *
        FROM posts
        WHERE autor_id = ?
    `;

    connection.query(
        sql,
        [autorId],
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