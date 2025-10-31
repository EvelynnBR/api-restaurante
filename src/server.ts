import { errorHandling } from "./middlewares/errorHandling.js"
import { routes } from "@/routes/index.js"
import express from "express"

const app = express()
const PORT = 3333
app.use(express.json())
app.use(routes)

app.get("/", (request, response) => {
  response.send("API")
})

app.use(errorHandling)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
