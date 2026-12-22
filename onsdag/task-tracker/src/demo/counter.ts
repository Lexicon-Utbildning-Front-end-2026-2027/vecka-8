let count = 0;

export function increment(): void {
  count++;
}

export function decrement(): void {
  if (count > 0) {
    count--;
  }
}

export function getCount(): number {
  return count;
}