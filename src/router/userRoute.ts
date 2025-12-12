import { Router, type Request, type Response } from "express";
import { fileURLToPath } from "url";
import path from "path";

const __filename:string = fileURLToPath(import.meta.url)
const __dirname:string = path.dirname(__filename)
const basePath:string = path.join(__dirname, "../views")

const router = Router()

router.get("/all", (req: Request, res: Response) => {
    res.sendFile(`${basePath}/users.html`)
})

export default router