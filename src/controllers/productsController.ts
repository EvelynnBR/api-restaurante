import { Request, Response, NextFunction } from "express"
import { knex } from "@/database/knex.js"
import { z } from "zod"
import { AppError } from "@/utils/AppError.js"

export class ProductController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const { name } = request.query
      const products = await knex<ProductRepository>("products")
        .select()
        .whereLike("name", `%${name ?? ""}%`)
        .orderBy("name")
      return response.json(products)
    } catch (error) {
      next(error)
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().trim().min(10),
        price: z.number().gt(0),
      })
      const { name, price } = bodySchema.parse(request.body)

      await knex<ProductRepository>("products").insert({ name, price })
      return response.status(201).json()
    } catch (error) {
      next(error)
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .parse(request.params.id)
      const bodySchema = z.object({
        name: z.string().trim().min(5),
        price: z.number().gt(0),
      })

      const products = await knex<ProductRepository>("products").select().where({ id }).first()

      if (!products) {
        throw new AppError("Product not found")
      }

      const { name, price } = bodySchema.parse(request.body)

      await knex<ProductRepository>("products")
        .update({ name, price, updated_at: knex.fn.now() })
        .where({ id })

      return response.json()
    } catch (error) {
      next(error)
    }
  }

  async remove(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .parse(request.params.id)

      const products = await knex("products").select().where({ id }).first()

      if (!products) {
        throw new AppError("Product not found")
      }

      await knex<ProductRepository>("products").delete().where({ id })

      return response.json()
    } catch (error) {
      next(error)
    }
  }
}
