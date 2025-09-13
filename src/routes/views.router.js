import { Router } from 'express';
import Product from '../models/products.js';
import Cart from '../models/cart.js';

const router = Router();



// Vista de todos los productos
router.get('/products', async (req, res) => {
    try {
        const productos = await Product.find().lean();

        // Crear o usar un carrito temporal
        let carrito = await Cart.findOne();
        if (!carrito) {
            carrito = await Cart.create({ products: [] });
        }

        res.render('products', { productos, cartId: carrito._id });
    } catch (error) {
        res.status(500).send('Error al cargar productos');
    }
});




// Vista de un producto en detalle
router.get('/products/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const producto = await Product.findById(pid).lean();
        if (!producto) return res.status(404).send('Producto no encontrado');

        let carrito = await Cart.findOne();
        if (!carrito) {
            carrito = await Cart.create({ products: [] });
        }

        res.render('productDetail', { producto, cartId: carrito._id });
    } catch (error) {
        res.status(500).send('Error al cargar producto');
    }
});



// Vista del carrito
router.get('/carts/:cid', async (req, res) => {
    try {
        const { cid } = req.params;
        const carrito = await Cart.findById(cid).populate('products.product').lean();
        if (!carrito) return res.status(404).send('Carrito no encontrado');

        res.render('cart', { carrito });
    } catch (error) {
        res.status(500).send('Error al cargar carrito');
    }
});

export default router;
