// server/routes/products.js
const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const filePath = path.join(__dirname, "object.json");

/**
 * GET /api/products
 * Returns all products from object.json
 */
router.get("/", (req, res) => {
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      console.error('❌ Error reading object.json:', err);
      return res.status(500).json({ 
        success: false,
        error: "Cannot read products data",
        message: err.message
      });
    }

    try {
      const products = JSON.parse(data);
      
      // Check if products is an array
      if (!Array.isArray(products)) {
        return res.status(500).json({
          success: false,
          error: "Invalid products data format",
          message: "Products data should be an array"
        });
      }

      console.log(`✅ Products loaded: ${products.length} items`);
      
      // Return products directly as array (matching your frontend expectation)
      res.json(products);
      
    } catch (parseError) {
      console.error('❌ Error parsing JSON:', parseError);
      return res.status(500).json({
        success: false,
        error: "Failed to parse products data",
        message: parseError.message
      });
    }
  });
});

/**
 * GET /api/products/:id
 * Returns a specific product by ID
 */
router.get("/:id", (req, res) => {
  const productId = parseInt(req.params.id);

  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      console.error('❌ Error reading object.json:', err);
      return res.status(500).json({
        success: false,
        error: "Cannot read products data"
      });
    }

    try {
      const products = JSON.parse(data);
      const product = products.find(p => p.id === productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          error: "Product not found"
        });
      }

      res.json({
        success: true,
        data: product
      });

    } catch (parseError) {
      console.error('❌ Error parsing JSON:', parseError);
      return res.status(500).json({
        success: false,
        error: "Failed to parse products data"
      });
    }
  });
});

module.exports = router;