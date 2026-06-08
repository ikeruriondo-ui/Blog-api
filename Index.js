const express = require('express');

require('./db/connection');

const autoresRoutes = require('./routes/autores');
const postsRoutes = require('./routes/posts');

const app = express();

app.use(express.json());

app.use('/api/autores', autoresRoutes);
app.use('/api/posts', postsRoutes);

app.get('/', (req, res) => {
    res.send('API funcionando');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});