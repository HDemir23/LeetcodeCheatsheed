export default {
  id: "hashmap", label: "HashMap", tag: { tr: "O(1) lookup", en: "O(1) lookup" }, icon: "⊞",
  intro: { tr: `HashMap (Map/Set/Object) LeetCode'un gizli silahıdır. "O(n) yapabilir misin?" denen her yerde HashMap devreye girer. Brute force O(n²) olan bir sürü problemi O(n)'e indirir.

<b>Ne zaman kullanılır?</b> Frequency counting, two sum pattern, duplicate bulma, anagram kontrolü, complement arama. "Daha önce gördüğüm bir elemanı hatırlamam lazım" dediğinde → HashMap.

<b>Map vs Object vs Set:</b>
• <b>Map</b>: Any key type, insertion order korunur, .size var. LeetCode'da genelde bu kullan.
• <b>Object</b>: Sadece string/symbol key. Basit frequency counter için yeterli. freq[k] = (freq[k]||0)+1 pattern'i çok hızlı yazılır.
• <b>Set</b>: Sadece unique değerler. Duplicate var mı kontrolü, seen set pattern'i.

<b>Sık hata:</b> Object key'leri her zaman string olur — obj[1] ile obj['1'] aynı şey! Number key lazımsa Map kullan.`, en: `HashMap (Map/Set/Object) is LeetCode's secret weapon. Whenever "can you do O(n)?" is asked, HashMap comes into play. It reduces many brute force O(n²) problems to O(n).

<b>When to use?</b> Frequency counting, two sum pattern, finding duplicates, anagram checks, complement search. When you say "I need to remember an element I've seen before" → HashMap.

<b>Map vs Object vs Set:</b>
• <b>Map</b>: Any key type, insertion order preserved, has .size. Generally use this on LeetCode.
• <b>Object</b>: Only string/symbol keys. Sufficient for simple frequency counters. The freq[k] = (freq[k]||0)+1 pattern is quick to write.
• <b>Set</b>: Only unique values. Duplicate check, seen set pattern.

<b>Common mistake:</b> Object keys are always strings — obj[1] and obj['1'] are the same thing! If you need number keys, use Map.` },
  groups: [
    { label: { tr: "Map metodları", en: "Map methods" }, methods: [
      { name: "new Map()", desc: { tr: "Any key tipinde key-value store", en: "Key-value store with any key type" }, complexity: "", snippet: "const map = new Map();\nmap.set('name', 'hakan');\nmap.set(42, 'cevap');\n// Object'ten farkı: key herhangi bir tip olabilir" },
      { name: "map.set(k, v)", desc: { tr: "Ekle veya güncelle", en: "Add or update" }, complexity: "O(1)" },
      { name: "map.get(k)", desc: { tr: "Değeri al, yoksa undefined", en: "Get value, undefined if not found" }, complexity: "O(1)" },
      { name: "map.has(k)", desc: { tr: "Key var mı bool", en: "Check if key exists (bool)" }, complexity: "O(1)" },
      { name: "map.delete(k)", desc: { tr: "Key-value sil", en: "Delete key-value pair" }, complexity: "O(1)" },
      { name: "map.clear()", desc: { tr: "Tümünü temizle", en: "Clear all entries" }, complexity: "O(n)" },
      { name: "map.size", desc: { tr: "Kaç entry var", en: "Number of entries" }, complexity: "O(1)" },
      { name: "map.keys()", desc: { tr: "Key'leri iterate et", en: "Iterate over keys" }, complexity: "O(n)" },
      { name: "map.values()", desc: { tr: "Value'ları iterate et", en: "Iterate over values" }, complexity: "O(n)" },
      { name: "for (const [k,v] of map)", desc: { tr: "Destructuring ile iterate", en: "Iterate with destructuring" }, complexity: "O(n)" },
      { name: "new Map(Object.entries(obj))", desc: { tr: "Object'ten Map yarat", en: "Create Map from Object" }, complexity: "O(n)" },
      { name: "Object.fromEntries(map)", desc: { tr: "Map'ten Object'e çevir", en: "Convert Map to Object" }, complexity: "O(n)" },
    ]},
    { label: { tr: "Set metodları", en: "Set methods" }, methods: [
      { name: "new Set()", desc: { tr: "Unique değerler kümesi", en: "Collection of unique values" }, complexity: "", snippet: "const set = new Set([1,2,2,3]);\n// Set {1, 2, 3} — duplicate otomatik gider" },
      { name: "set.add(v)", desc: { tr: "Ekle (duplicate yok sayılır)", en: "Add (duplicates ignored)" }, complexity: "O(1)" },
      { name: "set.has(v)", desc: { tr: "Var mı bool", en: "Check if exists (bool)" }, complexity: "O(1)" },
      { name: "set.delete(v)", desc: { tr: "Sil", en: "Delete" }, complexity: "O(1)" },
      { name: "set.size", desc: { tr: "Kaç eleman", en: "Number of elements" }, complexity: "O(1)" },
      { name: "new Set(arr)", desc: { tr: "Array'den unique set", en: "Unique set from array" }, complexity: "O(n)" },
      { name: "[...new Set(arr)]", desc: { tr: "Duplicate'siz array", en: "Array without duplicates" }, complexity: "O(n)", snippet: "[...new Set([1,1,2,3,3])]; // [1,2,3]\n// En hızlı dedupe yöntemi!" },
      { name: "set.clear()", desc: { tr: "Temizle", en: "Clear" }, complexity: "O(n)" },
      { name: "for (const v of set)", desc: { tr: "Iterate et (insertion order)", en: "Iterate (insertion order)" }, complexity: "O(n)" },
    ]},
    { label: { tr: "Object (plain hash)", en: "Object (plain hash)" }, methods: [
      { name: "const freq = {}", desc: { tr: "Basit frequency counter", en: "Simple frequency counter" }, complexity: "", snippet: "// Classic frequency counter pattern\nconst freq = {};\nfor (const c of 'banana') {\n  freq[c] = (freq[c]||0) + 1;\n}\n// {b:1, a:3, n:2}" },
      { name: "freq[k] = (freq[k]||0)+1", desc: { tr: "Sayaç artır (key yoksa 0'dan)", en: "Increment counter (starts from 0 if key missing)" }, complexity: "O(1)" },
      { name: "Object.keys(obj)", desc: { tr: "Key array'i", en: "Array of keys" }, complexity: "O(n)" },
      { name: "Object.values(obj)", desc: { tr: "Value array'i", en: "Array of values" }, complexity: "O(n)" },
      { name: "Object.entries(obj)", desc: { tr: "[k,v] pair array'i", en: "Array of [k,v] pairs" }, complexity: "O(n)" },
      { name: "k in obj", desc: { tr: "Key varlığını kontrol", en: "Check if key exists" }, complexity: "O(1)" },
      { name: "delete obj[k]", desc: { tr: "Key sil", en: "Delete key" }, complexity: "O(1)" },
    ]},
  ],
  code: `// Frequency bucket — Top K Frequent Elements
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, cnt] of freq) buckets[cnt].push(num);
  const res = [];
  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--)
    res.push(...buckets[i]);
  return res.slice(0, k);
}`,
  question: {
    title: "Two Sum",
    difficulty: "easy",
    text: { tr: "Bir integer array ve target verildi. Toplamı target olan iki sayının indexlerini döndür.", en: "Given an integer array and target, return the indices of two numbers that sum to target." },
    example: { tr: `Input:  nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]   // 2 + 7 = 9`, en: `Input:  nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]   // 2 + 7 = 9` },
    hint: "complement = target - nums[i] → map'te ara",
    solution: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) return [seen.get(comp), i];
    seen.set(nums[i], i);
  }
}
// Time: O(n)  Space: O(n)`
  }
};
