import { Router } from "express";
import { fileURLToPath } from "url";
import path from "path";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basePath = path.join(__dirname, "../views");
const router = Router();
router.get("/all", (req, res) => {
    res.sendFile(`${basePath}/users.html`);
});
export default router;
//# sourceMappingURL=userRoute.js.map