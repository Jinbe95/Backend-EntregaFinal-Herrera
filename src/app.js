import express from 'express';
import mongoose from 'mongoose';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

// Rutas
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';



// __dirname en ESModules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const app = express();
const PORT = 8080;



// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));




// Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));




// Conexión a MongoDB
mongoose.connect("mongodb+srv://agus:qweasd4415@cluster0.8wik7ou.mongodb.net/Gamecon?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log('Conectado al servidor'))
    .catch(error => console.error('Error de conexion', error));



// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);




// Servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
