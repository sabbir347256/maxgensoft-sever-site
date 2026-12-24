import { Router } from "express";
import multer from "multer";
import auth from "../../middlewares/auth";
import { ServiceController } from "./services.controller";

const router = Router();
const staff = auth("admin", "superadmin");
const upload = multer({ storage: multer.memoryStorage() });

router.get("/", ServiceController.getAll);
router.get("/:id", ServiceController.getOne);
router.post("/", staff, upload.single("image"), ServiceController.create);
router.put("/:id", staff, upload.single("image"), ServiceController.update);
router.patch("/:id", staff, upload.single("image"), ServiceController.update);
router.delete("/:id", staff, ServiceController.remove);

export const ServiceRoutes = router;
