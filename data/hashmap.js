export default {
  id: "hashmap", label: "HashMap", tag: "O(1) lookup", icon: "⊞",
  intro: `HashMap (Map/Set/Object) LeetCode'un gizli silahıdır. "O(n) yapabilir misin?" denen her yerde HashMap devreye girer. Brute force O(n²) olan bir sürü problemi O(n)'e indirir.

<b>Ne zaman kullanılır?</b> Frequency counting, two sum pattern, duplicate bulma, anagram kontrolü, complement arama. "Daha önce gördüğüm bir elemanı hatırlamam lazım" dediğinde → HashMap.

<b>Map vs Object vs Set:</b>
• <b>Map</b>: Any key type, insertion order korunur, .size var. LeetCode'da genelde bu kullan.
• <b>Object</b>: Sadece string/symbol key. Basit frequency counter için yeterli. freq[k] = (freq[k]||0)+1 pattern'i çok hızlı yazılır.
• <b>Set</b>: Sadece unique değerler. Duplicate var mı kontrolü, seen set pattern'i.

<b>Sık hata:</b> Object key'leri her zaman string olur — obj[1] ile obj['1'] aynı şey! Number key lazımsa Map kullan.`,
  groups: [
    { label: "Map metodları", methods: [
      { name: "new Map()", desc: "Any key tipinde key-value store", complexity: "", snippet: "const map = new Map();\nmap.set('name', 'hakan');\nmap.set(42, 'cevap');\n// Object'ten farkı: key herhangi bir tip olabilir" },
      { name: "map.set(k, v)", desc: "Ekle veya güncelle", complexity: "O(1)" },
      { name: "map.get(k)", desc: "Değeri al, yoksa undefined", complexity: "O(1)" },
      { name: "map.has(k)", desc: "Key var mı bool", complexity: "O(1)" },
      { name: "map.delete(k)", desc: "Key-value sil", complexity: "O(1)" },
      { name: "map.clear()", desc: "Tümünü temizle", complexity: "O(n)" },
      { name: "map.size", desc: "Kaç entry var", complexity: "O(1)" },
      { name: "map.keys()", desc: "Key'leri iterate et", complexity: "O(n)" },
      { name: "map.values()", desc: "Value'ları iterate et", complexity: "O(n)" },
      { name: "for (const [k,v] of map)", desc: "Destructuring ile iterate", complexity: "O(n)" },
      { name: "new Map(Object.entries(obj))", desc: "Object'ten Map yarat", complexity: "O(n)" },
      { name: "Object.fromEntries(map)", desc: "Map'ten Object'e çevir", complexity: "O(n)" },
    ]},
    { label: "Set metodları", methods: [
      { name: "new Set()", desc: "Unique değerler kümesi", complexity: "", snippet: "const set = new Set([1,2,2,3]);\n// Set {1, 2, 3} — duplicate otomatik gider" },
      { name: "set.add(v)", desc: "Ekle (duplicate yok sayılır)", complexity: "O(1)" },
      { name: "set.has(v)", desc: "Var mı bool", complexity: "O(1)" },
      { name: "set.delete(v)", desc: "Sil", complexity: "O(1)" },
      { name: "set.size", desc: "Kaç eleman", complexity: "O(1)" },
      { name: "new Set(arr)", desc: "Array'den unique set", complexity: "O(n)" },
      { name: "[...new Set(arr)]", desc: "Duplicate'siz array", complexity: "O(n)", snippet: "[...new Set([1,1,2,3,3])]; // [1,2,3]\n// En hızlı dedupe yöntemi!" },
      { name: "set.clear()", desc: "Temizle", complexity: "O(n)" },
      { name: "for (const v of set)", desc: "Iterate et (insertion order)", complexity: "O(n)" },
    ]},
    { label: "Object (plain hash)", methods: [
      { name: "const freq = {}", desc: "Basit frequency counter", complexity: "", snippet: "// Classic frequency counter pattern\nconst freq = {};\nfor (const c of 'banana') {\n  freq[c] = (freq[c]||0) + 1;\n}\n// {b:1, a:3, n:2}" },
      { name: "freq[k] = (freq[k]||0)+1", desc: "Sayaç artır (key yoksa 0'dan)", complexity: "O(1)" },
      { name: "Object.keys(obj)", desc: "Key array'i", complexity: "O(n)" },
      { name: "Object.values(obj)", desc: "Value array'i", complexity: "O(n)" },
      { name: "Object.entries(obj)", desc: "[k,v] pair array'i", complexity: "O(n)" },
      { name: "k in obj", desc: "Key varlığını kontrol", complexity: "O(1)" },
      { name: "delete obj[k]", desc: "Key sil", complexity: "O(1)" },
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
    text: "Bir integer array ve target verildi. Toplamı target olan iki sayının indexlerini döndür.",
    example: `Input:  nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]   // 2 + 7 = 9`,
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
