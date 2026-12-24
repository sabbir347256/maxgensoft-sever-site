import { Router } from "express";
import auth from "../../middlewares/auth";
import { FaqController } from "./faqs.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", FaqController.getAll);
router.get("/:id", FaqController.getOne);
router.post("/", staff, FaqController.create);
router.put("/:id", staff, FaqController.update);
router.patch("/:id", staff, FaqController.update);
router.delete("/:id", staff, FaqController.remove);

export const FaqRoutes = router;
