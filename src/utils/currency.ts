export const formatMoney = (value?: number) =>
  (value || 0)
    .toLocaleString('pt-BR', {
      currency: 'BRL',
      style: 'currency',
    })
    .replace(' ', ' ')
