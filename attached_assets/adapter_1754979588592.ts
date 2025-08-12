// Replace with your Drizzle client when integrating.
type Row = Record<string, any>;
const tables: Record<string, Row[]> = {
  rewards_ledger: [], vouchers: [], redemptions: []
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
export async function update(table: string, where: (r: Row)=>boolean, patch: Row) {
  let count=0;
  for (const r of tables[table]) {
    if (where(r)) { Object.assign(r, patch); count++; }
  }
  return { count };
}
