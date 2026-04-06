export function nanoid(size: number = 21): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const values = new Uint8Array(size);
  crypto.getRandomValues(values);
  for (let i = 0; i < size; i++) {
    result += chars[values[i] % chars.length];
  }
  return result;
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString()}`;
}
