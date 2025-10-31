import { Router } from "express"
import { TablesSessionsController } from "@/controllers/tablesSessionsController.js"

export const tablesSessionsRoutes = Router()
const tablesSessionsController = new TablesSessionsController()

tablesSessionsRoutes.get("/", tablesSessionsController.index)
tablesSessionsRoutes.post("/", tablesSessionsController.create)
tablesSessionsRoutes.put("/:id", tablesSessionsController.update)