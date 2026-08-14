import { Router } from "express";
import { createProduct, listAllProducts, removeProduct, updateProducts } from "../controllers/ProductController";
import { requireRole, verifyToken } from "../middlewares/auth";

const router = Router();

router.get('/', listAllProducts);

router.post('/add', verifyToken, requireRole(['ADMIN']), createProduct)
router.put('/update/:id', verifyToken, requireRole(['ADMIN']), updateProducts)
router.delete('/delete/:id', verifyToken, requireRole(['ADMIN']), removeProduct)

export default router;