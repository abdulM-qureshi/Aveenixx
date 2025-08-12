// In-memory DB for demo; replace with your real DB/Drizzle client later.
type Row = Record<string, any>;
const tables: Record<string, Row[]> = {
  orders: [], order_items: [], payments: [], shipments: [], returns: [], notes: [], invoices: []
};

export async function insert(table: string, row: Row) {
  tables[table].push(row);
  return row;
}
export async function all(table: string) {
  return tables[table];
}
export async function find(table: string, where: (r: Row)=>boolean) {
  return tables[table].filter(where);
}
export async function getOne(table: string, where: (r: Row)=>boolean) {
  return tables[table].find(where) || null;
}
export async function update(table: string, where: (r: Row)=>boolean, patch: Row) {
  let count=0;
  for (const r of tables[table]) {
    if (where(r)) { Object.assign(r, patch); count++; }
  }
  return { count };
}
export async function remove(table: string, where: (r: Row)=>boolean) {
  const before = tables[table].length;
  tables[table] = tables[table].filter(r => !where(r));
  return { deleted: before - tables[table].length };
}
