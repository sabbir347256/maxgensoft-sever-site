import { Router } from "express";
import auth from "../../middlewares/auth";
import { UserController } from "./user.controller";

const router = Router();

router.use(auth("superadmin"));

router.get("/", UserController.getAll);
router.get("/:id", UserController.getOne);
router.post("/", UserController.create);
router.put("/:id", UserController.update);
router.patch("/:id", UserController.update);
router.delete("/:id", UserController.remove);

export const UserRoutes = router;
