import { Router } from "express";

import { produtosRoutes } from "./produtos-routes";

const routes = Router()

routes.use("/produtos", produtosRoutes)

export { routes }
