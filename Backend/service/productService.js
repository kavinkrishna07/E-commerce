const Product = require("../model/product");

const getAllProducts = async () => {
    const products = await Product.find();

    return products;
};


const getAllThings=async()=>{
    return await  Product.find();
}

const getAllProductById=async(id)=>{
    return await Product.findById(id);
}

const getAllProductsByFilter=async(name,brand,price)=>{
    const filter={};    
    if(name){
        filter.name=name;
    }
    if(brand){
        filter.brand=brand;
    }
    if(price){
        filter.price=price;
    }
    return await Product.find(filter);
}

const createnewProduct=async(productData)=>{
    return await Product.create(productData);
}

const updateProductById=async(id,productData)=>{
    return await Product.findByIdAndUpdate(id, productData, { new: true, runValidators: true });
}

const deleteProductById=async(id)=>{
    return await Product.findByIdAndDelete(id);
}

module.exports = {
    getAllProducts,
    getAllThings,
    getAllProductById,
    getAllProductsByFilter,
    createnewProduct,
    updateProductById,
    deleteProductById
};
