import { Router } from "express";
// Joi schemas
import { createProductSchema, updateProductSchema } from "../validation/productValidation";

// Middleware
import { validateRequest } from "../middleware/validateRequest";

// Controllers
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController";

const router = Router();

// Routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", validateRequest(createProductSchema), createProduct); 
router.put("/:id", validateRequest(updateProductSchema), updateProduct); 
router.delete("/:id", deleteProduct);

export default router;