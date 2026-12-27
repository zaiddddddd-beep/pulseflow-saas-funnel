import "@testing-library/jest-dom/vitest";

function createMemoryStorage(): Storage {
  let store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store = new Map<string, string>();
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) ?? null) : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

if (
  typeof window !== "undefined" &&
  (!window.localStorage || typeof window.localStorage.clear !== "function")
) {
  Object.defineProperty(window, "localStorage", {
    value: createMemoryStorage(),
    writable: true,
  });
}

if (
  typeof window !== "undefined" &&
  (!window.sessionStorage || typeof window.sessionStorage.clear !== "function")
) {
  Object.defineProperty(window, "sessionStorage", {
    value: createMemoryStorage(),
    writable: true,
  });
}
