import { ETenantStatus } from '@/enums/tenant'

export default defineEventHandler((event) => {
  const brand = Number(getRouterParam(event, 'brand'))
  if (!Number.isFinite(brand))
    throw createError({ statusCode: 400, statusMessage: 'Invalid brand' })

  return [
    {
      id: 1,
      name: 'Transações',
      description: 'Depósitos e saques',
      status: ETenantStatus.GREEN,
    },
    {
      id: 2,
      name: 'Apostas',
      description: 'Cassino e esportiva',
      status: ETenantStatus.GREEN,
    },
    {
      id: 3,
      name: 'KYC',
      description: 'Liveness e onboarding',
      status: ETenantStatus.ORANGE,
    },
  ]
})
