import { Router } from "express";

import ProductController from "../controllers/ProductController.js";
import auth from "../middleware/auth.js";

const router = Router();


router.get("/", ProductController.GetAll)
router.post ("/create", auth.authUser, ProductController.Create)
router.get("/ads/:id", ProductController.GetById)
router.patch("/ads/:id", ProductController.Update)
router.delete("/ads/:id", ProductController.Delete)



export default router;
