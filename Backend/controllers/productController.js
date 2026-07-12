const express = require('express');

const productService=require('../service/productService');

const getAllProducts=async(req,res)=>{
    try{
        const products=await productService.getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const getAllProduct=async(req,res)=>{
    try{
        const prod=await productService.getAllThings();
        res.status(200).json(prod);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
}
const getProductById=async(req,res)=>{
    try{
        const product=await productService.getAllProductById(req.params.id);
        res.status(200).json(product);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}

const getProductsByFilter=async(req,res)=>{
    try{
        const{name,brand,price}=req.query;
        const product=await productService.getAllProductsByFilter(name,brand,price);
        res.status(200).json(product);
    }catch(err){
        res.status(500).json({message:err.message});
    }
    
}

const createProduct=async(req,res)=>{
    try{
        const product=await productService.createnewProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const updateProduct=async(req,res)=>{
    try{
        const updatedProduct=await productService.updateProductById(req.params.id, req.body);
        if(!updatedProduct){
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(updatedProduct);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
}

const deleteProduct=async(req,res)=>{
    try{
        const deletedProduct=await productService.deleteProductById(req.params.id);
        if(!deletedProduct){
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json({ message: "Product deleted successfully" });
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports={getAllProducts,getAllProduct,getProductById,getProductsByFilter,createProduct,updateProduct,deleteProduct};