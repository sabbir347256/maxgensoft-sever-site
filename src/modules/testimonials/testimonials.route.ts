import { Router } from "express";
import auth from "../../middlewares/auth";
import { TestimonialController } from "./testimonials.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", TestimonialController.getAll);
router.get("/:id", TestimonialController.getOne);
router.post("/", staff, TestimonialController.create);
router.put("/:id", staff, TestimonialController.update);
router.patch("/:id", staff, TestimonialController.update);
router.delete("/:id", staff, TestimonialController.remove);

export const TestimonialRoutes = router;
