const express=require('express');

const productController=require('../controllers/productController');

const router=express.Router();


router.get('/',productController.getAllProducts);
router.get('/gettAll',productController.getAllProduct);
router.get('/search',productController.getProductsByFilter);

router.post("/", productController.createProduct);
router.get('/:id',productController.getProductById);
router.put('/:id',productController.updateProduct);
router.delete('/:id',productController.deleteProduct);

module.exports=router