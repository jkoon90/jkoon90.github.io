export function createShuffleBag<T>(
  items: readonly T[],
  random: () => number = Math.random,
): { next(): T } {
  let bag: T[] = [];
  let last: T | undefined;
  let hasLast = false;

  function refill() {
    bag = [...items];
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [bag[i], bag[j]] = [bag[j], bag[i]];
    }
    // bag.pop()이 먼저 꺼내므로 마지막 칸이 이번 바퀴의 첫 값이다.
    const lastIndex = bag.length - 1;
    if (hasLast && bag.length > 1 && bag[lastIndex] === last) {
      [bag[0], bag[lastIndex]] = [bag[lastIndex], bag[0]];
    }
  }

  return {
    next() {
      if (bag.length === 0) refill();
      const value = bag.pop() as T;
      last = value;
      hasLast = true;
      return value;
    },
  };
}
