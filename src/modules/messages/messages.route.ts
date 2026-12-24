import { Router } from "express";
import auth from "../../middlewares/auth";
import { publicPostLimiter } from "../../middlewares/rateLimiter";
import { MessageController } from "./messages.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", staff, MessageController.getAll);
router.get("/:id", staff, MessageController.getOne);
router.post("/", publicPostLimiter, MessageController.create);
router.put("/:id", staff, MessageController.update);
router.patch("/:id", staff, MessageController.update);
router.delete("/:id", staff, MessageController.remove);

export const MessageRoutes = router;
