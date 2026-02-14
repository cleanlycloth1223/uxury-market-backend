const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });
const app = express();
app.use(cors());
app.use(express.json());
console.log("ENV:", process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Product = mongoose.model("Product", {
  name: String,
  price: Number,
  image: String,
  description: String
});

app.post("/api/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.listen(5000, () => console.log("Server running on port 5000"));
