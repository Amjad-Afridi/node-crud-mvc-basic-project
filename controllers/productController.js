const Product = require("../models/Product");
const products = require("../data/productStore");

const createError = (message, statusCode) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const getAllProducts = (req, res) => {
  const { category } = req.query;

  let result = products;

  if (category) {
    result = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
};


const getProductById = (req, res, next) => {
  const product = products.find((p) => p.id === req.params.id);

  if (!product) {
    return next(createError(`Product with id "${req.params.id}" not found.`, 404));
  }

  res.status(200).json({
    success: true,
    data: product,
  });
};


const createProduct = (req, res, next) => {
  try {
    const newProduct = Product.create(req.body);
    products.push(newProduct);

    res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: newProduct,
    });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
};


const updateProduct = (req, res, next) => {
  const index = products.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return next(createError(`Product with id "${req.params.id}" not found.`, 404));
  }

  try {
    const updatedProduct = Product.update(products[index], req.body);
    products[index] = updatedProduct;

    res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: updatedProduct,
    });
  } catch (err) {
    err.statusCode = 400;
    next(err);
  }
};


const deleteProduct = (req, res, next) => {
  const index = products.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return next(createError(`Product with id "${req.params.id}" not found.`, 404));
  }

  const deleted = products.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: "Product deleted successfully.",
    data: deleted,
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
