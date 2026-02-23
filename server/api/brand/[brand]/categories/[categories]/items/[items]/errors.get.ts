import { promises as fsp } from 'node:fs'
import path from 'node:path'

const BRAND_SLUG: Record<number, string> = {
  1: 'jetbet',
  2: 'cassino',
  3: 'vera',
}

export default defineEventHandler(async (event) => {
  const brand = Number(getRouterParam(event, 'brand'))
  const category = Number(getRouterParam(event, 'category'))
  const item = Number(getRouterParam(event, 'item'))

  const slug = BRAND_SLUG[brand] ?? String(brand)

  // Tenta ler o mock JSON — quando a API real existir, troca aqui
  const filePath = path.resolve(
    process.cwd(),
    'public',
    'mock',
    'brands',
    slug,
    'categories',
    String(category),
    'items',
    `${item}.json`
  )

  try {
    const raw = await fsp.readFile(filePath, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return [] // sem mock = lista vazia (front já trata isso)
  }
})
