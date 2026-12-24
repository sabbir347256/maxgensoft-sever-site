import { Router } from "express";
import auth from "../../middlewares/auth";
import { uploadBlogImage } from "../../middlewares/upload";
import { BlogController } from "./blogs.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", BlogController.getAll);
router.get("/:id", BlogController.getOne);
router.post("/", staff, uploadBlogImage.single("image"), BlogController.create);
router.put("/:id", staff, uploadBlogImage.single("image"), BlogController.update);
router.patch("/:id", staff, uploadBlogImage.single("image"), BlogController.update);
router.delete("/:id", staff, BlogController.remove);

export const BlogRoutes = router;