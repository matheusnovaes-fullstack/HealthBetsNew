import { ETenantStatus } from '@/enums/tenant'

const ITEMS: Record<
  number,
  Array<{ id: number; name: string; status: ETenantStatus }>
> = {
  1: [
    // Transações
    { id: 1, name: 'Depósito', status: ETenantStatus.GREEN },
    { id: 2, name: 'Saque', status: ETenantStatus.RED },
    { id: 3, name: 'Freespins', status: ETenantStatus.GREEN },
    { id: 4, name: 'Acesso', status: ETenantStatus.ORANGE },
    { id: 9, name: 'Rollback', status: ETenantStatus.ORANGE },
  ],
  2: [
    // Apostas
    { id: 5, name: 'Cassino', status: ETenantStatus.GREEN },
    { id: 6, name: 'Esportiva', status: ETenantStatus.GREEN },
  ],
  3: [
    // KYC
    { id: 7, name: 'Liveness', status: ETenantStatus.ORANGE },
    { id: 8, name: 'Onboarding', status: ETenantStatus.GREEN },
  ],
}

export default defineEventHandler((event) => {
  const category = Number(getRouterParam(event, 'category'))
  if (!ITEMS[category])
    throw createError({ statusCode: 404, statusMessage: 'Category not found' })
  return ITEMS[category]
})
