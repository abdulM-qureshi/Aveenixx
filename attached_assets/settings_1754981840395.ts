// Centralized defaults; replace with env/DB later.
export const Settings = {
  currency: 'USD',
  tax: { mode: 'flat', rate: 0.07 }, // 7% flat tax (swap with Stripe Tax later)
  shipping: { mode: 'flat', rates: [{name:'Standard', cents: 799}] },
  payments: { providers: ['stripe','paypal'] },
  returns: { windowDays: 30 },
};
