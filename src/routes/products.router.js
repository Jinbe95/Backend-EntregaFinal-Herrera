import { Router } from 'express';
import Product from '../models/products.js';

const router = Router();




// GET products con filtros y paginacion
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        let filter = {};
        if (query) {
            filter = {
                $or: [
                    { category: query },
                    { status: query === 'true' }
                ]
            };
        }

        let sortOptions = {};
        if (sort === 'asc') sortOptions = { price: 1 };
        if (sort === 'desc') sortOptions = { price: -1 };

        const options = { page: parseInt(page), limit: parseInt(limit), sort: sortOptions, lean: true };
        const result = await Product.paginate(filter, options);

        res.json({
            status: 'success',
            products: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
            nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
        });
    } catch (error) {
        res.status(500).json({ status: 'error', error: 'Error al obtener products' });
    }
});




// GET producto por id
router.get('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const product = await Product.findById(pid);
        if (!product) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
        res.json({ status: 'success', products: product });
    } catch (error) {
        res.status(500).json({ status: 'error', error: 'Error al obtener producto' });
    }
});




// POST crear producto
router.post('/', async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json({ status: 'success', products: newProduct });
    } catch (error) {
        res.status(500).json({ status: 'error', error: 'Error al crear producto' });
    }
});




// PUT actualizar producto
router.put('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const updatedProduct = await Product.findByIdAndUpdate(pid, req.body, { new: true });
        if (!updatedProduct) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
        res.json({ status: 'success', products: updatedProduct });
    } catch (error) {
        res.status(500).json({ status: 'error', error: 'Error al actualizar producto' });
    }
});

// DELETE eliminar producto
router.delete('/:pid', async (req, res) => {
    try {
        const { pid } = req.params;
        const deletedProduct = await Product.findByIdAndDelete(pid);
        if (!deletedProduct) return res.status(404).json({ status: 'error', error: 'Producto no encontrado' });
        res.json({ status: 'success', message: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ status: 'error', error: 'Error al eliminar producto' });
    }
});

export default router;
