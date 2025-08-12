export const now = () => new Date();
export const cents = (n:number) => Math.round(n);
export const uid = (prefix='id') => prefix + '_' + Math.random().toString(36).slice(2,10);
export const daysFromNow = (d:number) => new Date(Date.now()+d*24*3600*1000);