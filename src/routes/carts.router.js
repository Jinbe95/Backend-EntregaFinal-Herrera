import { Router } from "express";
import Cart from "../models/cart.js";

const router = Router();




// Crear carrito vacio
router.post('/', async (req, res) => {
    try {
        const newCart = await Cart.create({ products: [] });
        res.redirect(`/carts/${newCart._id}`);
    } catch (error) {
        res.status(500).send('Error al crear carrito');
    }
});



// Agregar producto al carrito
router.post('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await Cart.findById(cid);
        if (!cart) return res.status(404).send('Carrito no encontrado');

        const productIndex = cart.products.findIndex(p => p.product.toString() === pid);
        if (productIndex === -1) cart.products.push({ product: pid, quantity: 1 });
        else cart.products[productIndex].quantity += 1;

        await cart.save();
        res.redirect(`/carts/${cid}`);
    } catch (error) {
        res.status(500).send('Error al agregar producto al carrito');
    }
});




// Ver carrito
router.get('/:cid', async (req, res) => {
    try {
        const { cid } = req.params;
        const cart = await Cart.findById(cid).populate('products.product').lean();
        if (!cart) return res.status(404).send('Carrito no encontrado');
        res.render('cart', { carrito: cart });
    } catch (error) {
        res.status(500).send('Error al obtener carrito');
    }
});



// Eliminar producto del carrito
router.post('/:cid/products/:pid/delete', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await Cart.findById(cid);
        if (!cart) return res.status(404).send('Carrito no encontrado');

        cart.products = cart.products.filter(p => p.product.toString() !== pid);
        await cart.save();
        res.redirect(`/carts/${cid}`);
    } catch (error) {
        res.status(500).send('Error al eliminar producto del carrito');
    }
});




// Vaciar carrito
router.post('/:cid/empty', async (req, res) => {
    try {
        const { cid } = req.params;
        const cart = await Cart.findByIdAndUpdate(cid, { products: [] }, { new: true });
        if (!cart) return res.status(404).send('Carrito no encontrado');
        res.redirect(`/carts/${cid}`);
    } catch (error) {
        res.status(500).send('Error al vaciar carrito');
    }
});

export default router;
