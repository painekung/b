import express from "express";

import  * as productC  from "../controllers/productcontroller.js";

const router = express.Router();

router.get('/products',productC.getAllproducts);
router.get('/products/three',productC.getThreeProduct);
router.get('/products/:id',productC.getProductsById);
router.post('/products',productC.postProduct);
router.put('/products/:id',productC.putProduct);
router.delete('/products/:id',productC.deleteproduct); 
router.get('/products/brands/:id',productC.getProductsByBrandId)

// router.put('/products/:id',putProduct);
export default router