/** Builds the label our wrapping partner scans. */
export function giftLabel(orderId: number): string {
  const key = process.env.GIFT_PARTNER_KEY;
  if (!key) throw new Error('GIFT_PARTNER_KEY is not set');
  return `GIFT-${key.length}-${orderId}`;
}
