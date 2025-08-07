import express from "express";

import { getAllproducts, getProductsById,postProduct,putProduct } from "../controllers/productcontroller.js";

const router = express.Router();

router.get('/products',getAllproducts);
router.get('/products/:id',getProductsById);
router.post('/products',postProduct);
router.put('/products/:id',putProduct);
// router.put('/products/:id',putProduct);
export default router