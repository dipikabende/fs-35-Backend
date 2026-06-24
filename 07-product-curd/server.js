const express = require("express");
const mongoose = require("mongoose");
const connectdb = require("./src/config/db");
const productModel = require("./src/models/product.schema");
const app = express();

app.use(express.json());

connectdb();

app.post("/api/product/create", async (req, res) => {
  try {
    const { productName, currency, ammount, imageUrl, category, description } =
      req.body;

    if (!productName || !imageUrl || !category || !currency || !ammount) {
      return res.status(400).json({
        success: false,
        message: "All field are required",
      });
    }
    const NewProduct = await productModel.create({
      productName,
      imageUrl,
      description,
      category,
      price: {
        currency,
        ammount,
      },
    });
    res.status(201).json({
      success: true,
      message: "product cerated",
      data: NewProduct,
    });
  } catch (error) {
    console.log("error in create api", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.get("/api/product", async (req, res) => {
  try {
    let allProduct = await productModel.find();
    return res.status(200).json({
      success: true,
      message: "All product fetched",
      data: allProduct,
    });
  } catch (error) {
    console.log("error in create api", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.patch("/api/product/update/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const { productName, description, category, ammount, currency, imageUrl } =
      req.body;

    const produtUpdate = await productModel.findByIdAndUpdate(
      productId,
      {
        productName,
        description,
        imageUrl,
        price: {
          currency,
          ammount,
        },
        category,
      },
      {
        new: true,
      },
    );
    return res.status(200).json({
      success: true,
      message: "product updated",
      data: produtUpdate,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
});

app.delete("/api/product/delete/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const deleteproduct = await productModel.findByIdAndDelete(productId);
    res.status(200).json({
      success: true,
      message: " product deleted",
      data: deleteproduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
});

app.get("/api/product/:productId", async (req, res) => {
  try {
    const { productId } = req.params;
    const findsingleProduct = await productModel.findById(productId);
    res.status(200).json({
      success: true,
      message: "single product fetched",
      data: findsingleProduct,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "internal server error",
    });
  }
});

app.listen(3000, () => {
  console.log("server is running in port 3000");
});
