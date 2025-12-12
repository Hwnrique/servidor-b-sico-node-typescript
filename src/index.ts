import express, { type Request, type Response } from "express";
import ck from "chalk";
import { fileURLToPath } from "url";
import path from "path";
import routes from "./router/userRoute.js";

const __filename: string = fileURLToPath(import.meta.url);
const __dirname: string = path.dirname(__filename);
const basePath: string = path.join(__dirname, "views");

const port: number = 3000;

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/users", routes);

app.get("/", (req: Request, res: Response) => {
  res.sendFile(`${basePath}/index.html`);
});

try {
  app.listen(port, () => {
    console.log(ck.green("Servidor rodando!"));
  });
} catch (err) {
  console.log(ck.red(`Algo deu errado! ${err}`));
};