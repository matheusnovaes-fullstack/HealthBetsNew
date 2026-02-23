import { ETenantStatus } from '@/enums/tenant'

export default defineEventHandler(() => {
  return [
    {
      id: 1,
      name: '7k.bet.br',
      url: 'https://7k.bet.br',
      status: ETenantStatus.GREEN,
    },
    {
      id: 2,
      name: 'cassino.bet.br',
      url: 'https://cassino.bet.br',
      status: ETenantStatus.ORANGE,
    },
    {
      id: 3,
      name: 'vera.bet.br',
      url: 'https://vera.bet.br',
      status: ETenantStatus.RED,
    },
  ]
})
