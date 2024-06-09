export const getLastElement: <T>(array: T[]) => T = array => array && array[array.length - 1]

export function removeDuplicates<T, K extends keyof T>(array: T[], property: K): T[] {
  const unique = new Map<T[K], T>()

  array.forEach(item => {
    const key = item[property]
    if (!unique.has(key)) {
      unique.set(key, item)
    }
  })

  return Array.from(unique.values())
}

export const mergeArrays = <T>(arrayA: Array<T>, arrayB: Array<T>) => {
  return [...arrayA, ...arrayB]
}
