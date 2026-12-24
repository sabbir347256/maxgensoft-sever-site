import { Router } from "express";
import auth from "../../middlewares/auth";
import { publicPostLimiter } from "../../middlewares/rateLimiter";
import { SubscriberController } from "./subscribers.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", staff, SubscriberController.getAll);
router.get("/:id", staff, SubscriberController.getOne);
router.post("/", publicPostLimiter, SubscriberController.create);
router.put("/:id", staff, SubscriberController.update);
router.patch("/:id", staff, SubscriberController.update);
router.delete("/:id", staff, SubscriberController.remove);

export const SubscriberRoutes = router;
