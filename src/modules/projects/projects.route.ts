import multer from "multer";
import { Router, Request, Response, NextFunction } from "express";
import auth from "../../middlewares/auth";
import { ProjectController } from "./projects.controller";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files are allowed"));
  },
});

const optionalImageUpload = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const contentType = req.headers["content-type"] || "";
  if (contentType.includes("multipart/form-data")) {
    return upload.single("image")(req, res, (err) => {
      if (err) return next(err);
      return next();
    });
  }
  return next();
};

const router = Router();
const staff = auth("admin", "superadmin");

router.get("/", ProjectController.getAll);
router.get("/:id", ProjectController.getOne);
router.post("/", staff, optionalImageUpload, ProjectController.create);
router.put("/:id", staff, optionalImageUpload, ProjectController.update);
router.patch("/:id", staff, optionalImageUpload, ProjectController.update);
router.delete("/:id", staff, ProjectController.remove);

export const ProjectRoutes = router;
