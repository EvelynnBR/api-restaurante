import { Router } from "express"
import { tablesSessionsRoutes } from "./tablesSessionsRoutes.js"
import { productsRoutes } from "./productsRoutes.js"
import { tablesRoutes } from "./tablesRoutes.js"
import { ordersRoutes } from "./ordersRoutes.js"

export const routes = Router()

routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)
routes.use("/tables-sessions", tablesSessionsRoutes)
routes.use("/orders", ordersRoutes)