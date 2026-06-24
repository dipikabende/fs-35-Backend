const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    require: true,
  },
  description: String,
  price: {
    currency: {
      type: String,
      require: true,
    },
    ammount: {
      type: Number,
      require: true,
    },
  },
  imageUrl: {
    type: String,
    require: true,
  },
  category: {
    type: String,
    require: true,
  },
  //  {
  //   timestamps: true,
  // },
});

const ProductModel = mongoose.model("products", productSchema);

module.exports = ProductModel;
