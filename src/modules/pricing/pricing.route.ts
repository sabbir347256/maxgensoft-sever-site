import { Router } from "express";
import auth from "../../middlewares/auth";
import { PricingController } from "./pricing.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", PricingController.getAll);
router.get("/:id", PricingController.getOne);
router.post("/", staff, PricingController.create);
router.put("/:id", staff, PricingController.update);
router.patch("/:id", staff, PricingController.update);
router.delete("/:id", staff, PricingController.remove);

export const PricingRoutes = router;
