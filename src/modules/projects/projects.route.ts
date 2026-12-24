import { Router } from "express";
import auth from "../../middlewares/auth";
import { ProjectController } from "./projects.controller";

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", ProjectController.getAll);
router.get("/:id", ProjectController.getOne);
router.post("/", staff, ProjectController.create);
router.put("/:id", staff, ProjectController.update);
router.patch("/:id", staff, ProjectController.update);
router.delete("/:id", staff, ProjectController.remove);

export const ProjectRoutes = router;
