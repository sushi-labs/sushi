export class LowercaseMap<K extends string, V> extends Map<Lowercase<K>, V> {
  constructor(entries?: Iterable<readonly [K | Lowercase<K>, V]> | null) {
    // The Map constructor inserts through the overridden `set`, which lowercases the keys
    super(entries as Iterable<readonly [Lowercase<K>, V]> | null | undefined)
  }
  override get(key: K | Lowercase<K>): V | undefined {
    return super.get(key.toLowerCase() as Lowercase<K>)
  }
  override has(key: K | Lowercase<K>) {
    return super.has(key.toLowerCase() as Lowercase<K>)
  }
  override set(key: K | Lowercase<K>, value: V) {
    return super.set(key.toLowerCase() as Lowercase<K>, value)
  }
  override delete(key: K | Lowercase<K>) {
    return super.delete(key.toLowerCase() as Lowercase<K>)
  }
}
