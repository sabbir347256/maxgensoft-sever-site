import { Router } from "express";
import auth from "../../middlewares/auth";
import { ProductController } from "./products.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", ProductController.getAll);
router.get("/:id", ProductController.getOne);
router.post("/", staff, ProductController.create);
router.put("/:id", staff, ProductController.update);
router.patch("/:id", staff, ProductController.update);
router.delete("/:id", staff, ProductController.remove);

export const ProductRoutes = router;
