export default {
  id: "lrucache",
  label: "LRU Cache",
  tag: { tr: "O(1) get & put", en: "O(1) get & put" },
  icon: "⟳",
  intro: {
    tr: `LRU (Least Recently Used) Cache, kapasite dolunca en uzun süredir kullanılmayan elemanı atar. LeetCode'un en önemli tasarım sorusudur (146).

<b>Neden Map + Doubly Linked List?</b>
• <b>Map</b>: O(1) key lookup — hangi node nerede bilgisi
• <b>DLL</b>: O(1) ekleme/silme herhangi yerden — MRU (head) ve LRU (tail) takibi

<b>Sadece Map yetseydi?</b> Map insertion order'ı korur ama ortadan O(1) silme yapamaz. JS Map'te "en eski" eleman <code>map.keys().next().value</code> ile O(1) alınabilir → basit ama gerçek O(1) değil büyük input'ta.

<b>JS Map hack:</b> <code>map.delete(key); map.set(key, val)</code> — silip tekrar eklemek en sona taşır. <code>map.keys().next().value</code> en eskiyi verir. Bu yaklaşım LeetCode'da geçer ama teknik olarak O(n) iterator.

<b>Gerçek O(1):</b> Doubly Linked List + Map. Her node hem DLL'de hem Map'te.`,
    en: `LRU (Least Recently Used) Cache evicts the least recently used item when capacity is full. LeetCode's most important design question (146).

<b>Why Map + Doubly Linked List?</b>
• <b>Map</b>: O(1) key lookup — tracks which node is where
• <b>DLL</b>: O(1) insert/delete from anywhere — MRU (head) and LRU (tail) tracking

<b>What if just Map?</b> Map preserves insertion order but can't delete from middle in O(1). In JS Map, "oldest" element can be retrieved via <code>map.keys().next().value</code> in O(1) → simple but not true O(1) for large inputs.

<b>JS Map hack:</b> <code>map.delete(key); map.set(key, val)</code> — delete and re-add moves it to the end. <code>map.keys().next().value</code> gives the oldest. This approach works on LeetCode but technically O(n) iterator.

<b>True O(1):</b> Doubly Linked List + Map. Each node exists in both DLL and Map.`
  },
  groups: [
    { label: { tr: "JS Map ile basit LRU", en: "Simple LRU with JS Map" }, methods: [
      { name: "map.delete + map.set = taşı sona", desc: { tr: "Erişileni en son ekle → MRU sona gider", en: "Add accessed item last → MRU goes to end" }, complexity: "O(1) amortized", snippet: "// JS Map insertion order korunur\nif (this.map.has(key)) {\n  const val = this.map.get(key);\n  this.map.delete(key);\n  this.map.set(key, val); // en sona taşı\n  return val;\n}" },
      { name: "map.keys().next().value = en eski", desc: { tr: "İlk girilen key = LRU", en: "First inserted key = LRU" }, complexity: "O(1)", snippet: "if (this.map.size > this.cap) {\n  const lruKey = this.map.keys().next().value;\n  this.map.delete(lruKey);\n}" },
      { name: "full LRU with Map only", desc: { tr: "LeetCode kabul eder — gerçek O(1) değil", en: "LeetCode accepts it — not true O(1)" }, complexity: "O(1) amortized", snippet: "class LRUCache {\n  constructor(capacity) {\n    this.cap = capacity;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const val = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, val);\n    return val;\n  }\n  put(key, value) {\n    this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.cap)\n      this.map.delete(this.map.keys().next().value);\n  }\n}" },
    ]},
    { label: { tr: "DLL + Map implementasyon", en: "DLL + Map implementation" }, methods: [
      { name: "class DLLNode (key+val+prev+next)", desc: { tr: "Her node key de tutar (silme için lazım)", en: "Each node also holds key (needed for deletion)" }, complexity: "", snippet: "class Node {\n  constructor(key, val) {\n    this.key  = key;\n    this.val  = val;\n    this.prev = null;\n    this.next = null;\n  }\n}" },
      { name: "dummy head + dummy tail", desc: { tr: "Edge case yok — her zaman araya ekle", en: "No edge cases — always insert in between" }, complexity: "", snippet: "this.head = new Node(0, 0); // MRU tarafı\nthis.tail = new Node(0, 0); // LRU tarafı\nthis.head.next = this.tail;\nthis.tail.prev = this.head;" },
      { name: "_remove(node)", desc: { tr: "DLL'den çıkar", en: "Remove from DLL" }, complexity: "O(1)", snippet: "_remove(node) {\n  node.prev.next = node.next;\n  node.next.prev = node.prev;\n}" },
      { name: "_insertFront(node)", desc: { tr: "MRU'ya (head'in hemen arkasına) ekle", en: "Add to MRU (right after head)" }, complexity: "O(1)", snippet: "_insertFront(node) {\n  node.next = this.head.next;\n  node.prev = this.head;\n  this.head.next.prev = node;\n  this.head.next = node;\n}" },
      { name: "get(key) → taşı front'a", desc: { tr: "Bul + remove + insertFront", en: "Find + remove + insertFront" }, complexity: "O(1)", snippet: "get(key) {\n  if (!this.map.has(key)) return -1;\n  const node = this.map.get(key);\n  this._remove(node);\n  this._insertFront(node);\n  return node.val;\n}" },
      { name: "put(key, val) → evict LRU", desc: { tr: "Kapasitedeyse tail.prev'i sil", en: "If at capacity, delete tail.prev" }, complexity: "O(1)", snippet: "put(key, val) {\n  if (this.map.has(key)) this._remove(this.map.get(key));\n  const node = new Node(key, val);\n  this._insertFront(node);\n  this.map.set(key, node);\n  if (this.map.size > this.cap) {\n    const lru = this.tail.prev; // en eski\n    this._remove(lru);\n    this.map.delete(lru.key);\n  }\n}" },
    ]},
    { label: { tr: "varyantlar", en: "variants" }, methods: [
      { name: "LFU Cache (LeetCode 460)", desc: { tr: "En az kullanılan atılır — min freq bucket", en: "Least frequently used evicted — min freq bucket" }, complexity: "O(1)", snippet: "// Min frequency heap veya\n// freq → DLL Map yapısı:\n// map[key] → {val, freq}\n// freqMap[freq] → LinkedHashSet of keys" },
      { name: "TTL Cache", desc: { tr: "Expire time ile LRU kombine et", en: "Combine expire time with LRU" }, complexity: "" },
      { name: "2Q Cache", desc: { tr: "Hot/cold partition ile LRU geliştirilmiş", en: "LRU improved with hot/cold partition" }, complexity: "" },
    ]},
  ],
  code: `// LRU Cache — Map only (JS Map insertion order trick)
class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    // Erişileni en sona taşı (MRU)
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  put(key, value) {
    // Varsa önce sil (sıra güncellemesi için)
    this.map.delete(key);
    this.map.set(key, value);
    // Kapasite doldu — en eski (LRU) at
    if (this.map.size > this.cap) {
      const lruKey = this.map.keys().next().value;
      this.map.delete(lruKey);
    }
  }
}
// Time: O(1) get & put  Space: O(capacity)`,
  question: {
    title: "LRU Cache (LeetCode 146)",
    difficulty: "medium",
    text: {
      tr: "Kapasitesi olan LRU Cache tasarla. get(key) ve put(key, value) O(1) olmalı. Kapasite dolunca en uzun süredir kullanılmayanı at.",
      en: "Design an LRU Cache with capacity. get(key) and put(key, value) must be O(1). When capacity is full, evict the least recently used item."
    },
    example: {
      tr: `LRUCache(2)\nput(1,1) → cache: {1:1}\nput(2,2) → cache: {1:1, 2:2}\nget(1)   → 1, cache: {2:2, 1:1}\nput(3,3) → evict 2, cache: {1:1, 3:3}\nget(2)   → -1 (evicted)`,
      en: `LRUCache(2)\nput(1,1) → cache: {1:1}\nput(2,2) → cache: {1:1, 2:2}\nget(1)   → 1, cache: {2:2, 1:1}\nput(3,3) → evict 2, cache: {1:1, 3:3}\nget(2)   → -1 (evicted)`
    },
    hint: "JS Map insertion order'ı korur. delete+set ile en sona taşı. keys().next().value ile LRU'yu bul.",
    solution: `class LRUCache {
  constructor(capacity) {
    this.cap = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.cap)
      this.map.delete(this.map.keys().next().value);
  }
}
// Time: O(1)  Space: O(capacity)`
  }
};
