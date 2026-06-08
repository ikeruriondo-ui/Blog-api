const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'camopapo32',
    database: 'blog_api'
});

connection.connect((error) => {

    if (error) {
        console.log(error);
    } else {
        console.log('Conectado a MySQL');
    }

});

module.exports = connection;