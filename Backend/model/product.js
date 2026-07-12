const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    description:{
        type:String
    },
    image:{
        type:String
    },

    brand: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    quantity: {
        type: Number,
        default: 0
    },

    inStock: {
        type: Boolean,
        default: true
    },

    category: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        default: 0
    },

    launchDate: {
        type: Date,
        default: Date.now
    },

    colors: [{
        type: String
    }],

    specifications: {
        ram: {
            type: String
        },
        storage: {
            type: String
        },
        processor: {
            type: String
        }
    },

    seller: {
        name: {
            type: String
        },
        city: {
            type: String
        },
        verified: {
            type: Boolean,
            default: false
        }
    }

});

module.exports = mongoose.model("Product", productSchema);