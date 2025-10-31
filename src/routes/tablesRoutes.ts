import { Router } from "express"
import { TablesControllers } from "@/controllers/tablesControllers.js";

export const tablesRoutes = Router()
const tablesControllers = new TablesControllers()

tablesRoutes.get("/", tablesControllers.index)