import { cents } from './util.js';
import { Settings } from './settings.js';

export function calculateCartTotals(lines: Array<{qty:number, priceCents:number, type?:string}>, voucherCents=0) {
  const dropshipSubtotal = lines.filter(l => (l.type||'dropship')==='dropship')
    .reduce((a,l)=>a + l.qty * l.priceCents, 0);
  const otherSubtotal = lines.filter(l => (l.type||'dropship')!=='dropship')
    .reduce((a,l)=>a + l.qty * l.priceCents, 0);
  const subtotal = dropshipSubtotal + otherSubtotal;

  // Apply voucher to dropship lines only
  const discountCents = Math.min(voucherCents||0, dropshipSubtotal);

  const shipping = Settings.shipping.rates[0]?.cents || 0;
  const taxable = subtotal - discountCents + shipping;
  const tax = Settings.tax.mode === 'flat' ? Math.floor(taxable * Settings.tax.rate) : 0;
  const total = taxable + tax;

  return {
    dropshipSubtotalCents: dropshipSubtotal,
    otherSubtotalCents: otherSubtotal,
    subtotalCents: subtotal,
    discountCents,
    shippingCents: shipping,
    taxCents: tax,
    totalCents: total
  };
}
