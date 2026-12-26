const REMOTE_UK = ['HS', 'KW', 'ZE', 'IV'];

export function shippingFor(country: string, subtotal: number, postcode?: string): number {
  if (country === 'US') return subtotal >= 10000 ? 0 : 700;
  if (country === 'GB' && REMOTE_UK.includes((postcode ?? '').slice(0, 2).toUpperCase())) return 3400;
  return 1900;
}
