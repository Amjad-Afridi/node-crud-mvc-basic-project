const { v4: uuidv4 } = require("uuid");

class Product {
  constructor({ id, name, description, price, category, inStock, createdAt }) {
    this.id = id;
    this.name = name;
    this.description = description || "";
    this.price = price;
    this.category = category || "Uncategorized";
    this.inStock = inStock !== undefined ? inStock : true;
    this.createdAt = createdAt || new Date().toISOString();
  }

  static create(data) {
    const { name, price } = data;

    if (!name || typeof name !== "string" || name.trim() === "") {
      throw new Error("Product name is required and must be a non-empty string.");
    }

    if (price === undefined || price === null) {
      throw new Error("Product price is required.");
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      throw new Error("Product price must be a valid non-negative number.");
    }

    return new Product({
      id: uuidv4(),
      name: name.trim(),
      description: data.description || "",
      price: parsedPrice,
      category: data.category || "Uncategorized",
      inStock: data.inStock !== undefined ? Boolean(data.inStock) : true,
      createdAt: new Date().toISOString(),
    });
  }

  static update(existing, data) {
    const { name, price } = data;

    if (!name || typeof name !== "string" || name.trim() === "") {
      throw new Error("Product name is required and must be a non-empty string.");
    }

    if (price === undefined || price === null) {
      throw new Error("Product price is required.");
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      throw new Error("Product price must be a valid non-negative number.");
    }

    return new Product({
      id: existing.id,           
      createdAt: existing.createdAt, 
      name: name.trim(),
      description: data.description || "",
      price: parsedPrice,
      category: data.category || "Uncategorized",
      inStock: data.inStock !== undefined ? Boolean(data.inStock) : true,
    });
  }
}

module.exports = Product;
