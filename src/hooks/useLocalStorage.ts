export function useLocalStorage<T>(key: string, initialValue: T) {
  void key

  return [initialValue, (_value: T) => {}] as const
}
