import { Router } from "express";
import multer from "multer";
import auth from "../../middlewares/auth";
import { TeamController } from "./team.controller";

const router = Router();
const staff = auth("admin", "superadmin");
const upload = multer({ storage: multer.memoryStorage() });

router.get("/", TeamController.getAll);
router.get("/:id", TeamController.getOne);
router.post("/", staff, upload.single("image"), TeamController.create);
router.put("/:id", staff, upload.single("image"), TeamController.update);
router.patch("/:id", staff, upload.single("image"), TeamController.update);
router.delete("/:id", staff, TeamController.remove);

export const TeamRoutes = router;
