import { Router } from "express"
import { OrdersController } from "@/controllers/ordersController.js"

export const ordersRoutes = Router()
const ordersController = new OrdersController()

ordersRoutes.get("/table-session/:table_session_id", ordersController.index)
ordersRoutes.post("/", ordersController.create)
ordersRoutes.get("/table-session/:table_session_id/total", ordersController.show)