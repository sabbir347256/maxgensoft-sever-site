import { Router } from "express";
import auth from "../../middlewares/auth";
import { GalleryController } from "./gallery.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", GalleryController.getAll);
router.get("/:id", GalleryController.getOne);
router.post("/", staff, GalleryController.create);
router.put("/:id", staff, GalleryController.update);
router.patch("/:id", staff, GalleryController.update);
router.delete("/:id", staff, GalleryController.remove);

export const GalleryRoutes = router;
