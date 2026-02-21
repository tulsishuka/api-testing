import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller";
import { isAdmin } from "../middleware/admin.middleware";

const router = Router();

router.get("/", getProducts); // Public
router.get("/:id", getProductById); // Public

router.post("/", isAdmin, createProduct); // Admin only
router.put("/:id", isAdmin, updateProduct); // Admin only
router.delete("/:id", isAdmin, deleteProduct); // Admin only

export default router;