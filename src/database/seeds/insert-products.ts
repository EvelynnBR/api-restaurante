import { Knex } from "knex"

export async function seed(knex: Knex): Promise<void> {
  await knex("products").del()

  await knex("products").insert([
    { name: "Feijoada", price: 45.5 },
    { name: "Macarronada", price: 20 },
    { name: "Pizza II", price: 36.45 },
    { name: "Lasanha", price: 24.9 },
    { name: "Churrasquinho", price: 18 },
    { name: "Pastel", price: 8 },
    { name: "Coxinha de frango", price: 4.9 },
  ])
}
