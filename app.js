const express = require('express');
const app = express();
const conexion = require('./conexion');

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
    conexion.query('SELECT * FROM productos', (error, resultados) => {
        if (error) {
            console.log(error);
        } else {
            res.render('index', { productos: resultados });
        }
    });
});

app.get('/crear', (req, res) => {
    res.render('crear');
});

app.post('/guardar', (req, res) => {
    const nombre = req.body.nombre;
    const categoria = req.body.categoria;
    const precio = req.body.precio;
    const stock = req.body.stock;

    conexion.query(
        'INSERT INTO productos(nombre, categoria, precio, stock) VALUES (?, ?, ?, ?)',
        [nombre, categoria, precio, stock],
        (error) => {
            if (error) {
                console.log(error);
            } else {
                res.redirect('/');
            }
        }
    );
});
// Mostrar formulario de edición
app.get('/editar/:id', (req, res) => {
    const id = req.params.id;

    conexion.query('SELECT * FROM productos WHERE id = ?', [id], (error, resultados) => {
        if (error) {
            console.log(error);
        } else {
            res.render('editar', { producto: resultados[0] });
        }
    });
});

// Actualizar producto
app.post('/actualizar', (req, res) => {
    const id = req.body.id;
    const nombre = req.body.nombre;
    const categoria = req.body.categoria;
    const precio = req.body.precio;
    const stock = req.body.stock;

    conexion.query(
        'UPDATE productos SET nombre = ?, categoria = ?, precio = ?, stock = ? WHERE id = ?',
        [nombre, categoria, precio, stock, id],
        (error) => {
            if (error) {
                console.log(error);
            } else {
                res.redirect('/');
            }
        }
    );
});
// Eliminar producto
app.get('/eliminar/:id', (req, res) => {
    const id = req.params.id;
    console.log('Intentando eliminar ID:', id);

    conexion.query('DELETE FROM productos WHERE id = ?', [id], (error, resultado) => {
        if (error) {
            console.log('Error al eliminar:', error);
            res.send('Error al eliminar');
        } else {
            console.log('Resultado delete:', resultado);
            res.redirect('/');
        }
    });
});
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});

/**
 * MODIFICACION
 * RODY ESTUVO AQUI
 * 
 * Pato patito UTIMO RODY RAFAEL
 */