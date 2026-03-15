const TOPICS = [
  {
    id: "array", label: "Array", tag: "en çok çıkan", icon: "☰",
    intro: `Array, LeetCode'un ekmeği tereyağıdır — soruların yarısından fazlası bir şekilde array manipülasyonu gerektirir. JS'te array'ler aslında obje tabanlıdır ve native metodları çok güçlüdür.

<b>Ne zaman kullanılır?</b> Sıralı veri tutma, index bazlı erişim, iterasyon. Neredeyse her problem bir noktada array'e dokunur.

<b>Temel düşünce:</b> "Bu problemi iki pointer ile çözebilir miyim?" sorusu array problemlerinin %40'ını halleder. Sorted array görürsen → two pointer veya binary search düşün. Unsorted + O(n) isteniyorsa → hashmap combo düşün.

<b>Complexity tuzakları:</b> .unshift() ve .splice() O(n) — döngü içinde kullanırsan O(n²) olur. .push() ve .pop() O(1) — her zaman tercih et. Spread operator (...arr) shallow copy yapar, nested array/objeleri klonlamaz.`,
    groups: [
      { label: "ekleme / silme", methods: [
        { name: ".push(x)", desc: "Sona ekle", complexity: "O(1)", snippet: "const arr = [1,2,3];\narr.push(4); // [1,2,3,4]" },
        { name: ".pop()", desc: "Sondan sil ve döndür", complexity: "O(1)", snippet: "const arr = [1,2,3];\nconst last = arr.pop(); // 3, arr=[1,2]" },
        { name: ".unshift(x)", desc: "Başa ekle", complexity: "O(n)", snippet: "const arr = [1,2,3];\narr.unshift(0); // [0,1,2,3]\n// ⚠️ O(n) — döngüde kullanma!" },
        { name: ".shift()", desc: "Baştan sil ve döndür", complexity: "O(n)", snippet: "const arr = [1,2,3];\nconst first = arr.shift(); // 1, arr=[2,3]" },
        { name: ".splice(i, n, ...items)", desc: "i'den n eleman sil, yerine items ekle", complexity: "O(n)", snippet: "const arr = [1,2,3,4,5];\narr.splice(1, 2, 'a','b'); // [1,'a','b',4,5]\n// index 1'den 2 eleman sildi, yerine 'a','b' koydu" },
        { name: ".splice(i, 0, x)", desc: "i konumuna insert", complexity: "O(n)", snippet: "const arr = [1,2,3];\narr.splice(1, 0, 'x'); // [1,'x',2,3]" },
      ]},
      { label: "kopyalama / dilimleme", methods: [
        { name: ".slice(s, e)", desc: "s..e-1 arası kopyala (orijinal değişmez)", complexity: "O(n)", snippet: "const arr = [1,2,3,4,5];\narr.slice(1,3); // [2,3] — orijinal aynı kalır" },
        { name: ".concat(arr2)", desc: "İki arrayi birleştir, yeni döndür", complexity: "O(n)", snippet: "[1,2].concat([3,4]); // [1,2,3,4]" },
        { name: "[...arr]", desc: "Shallow copy (spread)", complexity: "O(n)", snippet: "const copy = [...arr];\n// ⚠️ Nested obj'ler hala referans!" },
        { name: "Array.from(arr)", desc: "Array-like'tan gerçek array", complexity: "O(n)", snippet: "Array.from('abc'); // ['a','b','c']\nArray.from(document.querySelectorAll('div'));" },
        { name: "Array.from({length:n}, (_,i)=>i)", desc: "0..n-1 array üret", complexity: "O(n)", snippet: "Array.from({length:5}, (_,i)=>i);\n// [0, 1, 2, 3, 4]" },
        { name: "Array.from({length:n}, ()=>[])", desc: "n tane boş array (2D init)", complexity: "O(n)", snippet: "// 2D array başlatma\nconst grid = Array.from({length:3}, ()=>[]);\n// [[], [], []] — her biri farklı referans!" },
      ]},
      { label: "arama / kontrol", methods: [
        { name: ".indexOf(x)", desc: "İlk index, yoksa -1", complexity: "O(n)", snippet: "[10,20,30].indexOf(20); // 1\n[10,20,30].indexOf(99); // -1" },
        { name: ".lastIndexOf(x)", desc: "Son index, yoksa -1", complexity: "O(n)" },
        { name: ".includes(x)", desc: "Var mı bool döner", complexity: "O(n)", snippet: "[1,2,3].includes(2); // true\n// NaN bile bulur: [NaN].includes(NaN) → true" },
        { name: ".find(fn)", desc: "Koşulu sağlayan ilk eleman", complexity: "O(n)", snippet: "[{id:1},{id:2}].find(x => x.id===2);\n// {id:2}" },
        { name: ".findIndex(fn)", desc: "Koşulu sağlayan ilk index", complexity: "O(n)" },
        { name: ".some(fn)", desc: "En az biri sağlıyor mu?", complexity: "O(n)", snippet: "[1,3,5].some(x => x%2===0); // false\n[1,2,5].some(x => x%2===0); // true" },
        { name: ".every(fn)", desc: "Hepsi sağlıyor mu?", complexity: "O(n)" },
      ]},
      { label: "dönüşüm / azaltma", methods: [
        { name: ".map(fn)", desc: "Her elemanı dönüştür, yeni array", complexity: "O(n)", snippet: "[1,2,3].map(x => x*2); // [2,4,6]" },
        { name: ".filter(fn)", desc: "Koşulu sağlayanları al", complexity: "O(n)", snippet: "[1,2,3,4].filter(x => x>2); // [3,4]" },
        { name: ".reduce(fn, init)", desc: "Tek değere indir (sum, max, map...)", complexity: "O(n)", snippet: "// Toplam\n[1,2,3].reduce((sum,x) => sum+x, 0); // 6\n\n// Frequency map\n[1,1,2].reduce((m,x) => {\n  m[x] = (m[x]||0)+1; return m;\n}, {}); // {1:2, 2:1}" },
        { name: ".flatMap(fn)", desc: "map + 1 seviye flat", complexity: "O(n)", snippet: "[[1,2],[3]].flatMap(x => x); // [1,2,3]" },
        { name: ".flat(depth)", desc: "İç içe arrayi düzleştir", complexity: "O(n)" },
        { name: ".forEach(fn)", desc: "Yan etki için döngü, değer dönmez", complexity: "O(n)" },
      ]},
      { label: "sıralama / düzenleme", methods: [
        { name: ".sort((a,b)=>a-b)", desc: "Artan sayısal sıra", complexity: "O(n log n)", snippet: "[3,1,2].sort((a,b)=>a-b); // [1,2,3]\n// ⚠️ .sort() tek başına string sıralar!\n// [10,2,1].sort() → [1,10,2] — YANLIŞ!" },
        { name: ".sort((a,b)=>b-a)", desc: "Azalan sayısal sıra", complexity: "O(n log n)" },
        { name: ".sort((a,b)=>a.localeCompare(b))", desc: "String sıralama", complexity: "O(n log n)" },
        { name: ".reverse()", desc: "Yerinde ters çevir", complexity: "O(n)" },
        { name: ".fill(v, s, e)", desc: "s..e-1 aralığını v ile doldur", complexity: "O(n)" },
        { name: ".copyWithin(t, s, e)", desc: "İçinde kopyala (yerinde)", complexity: "O(n)" },
      ]},
      { label: "yardımcılar", methods: [
        { name: "Math.max(...arr)", desc: "Max değer (küçük arr için)", complexity: "O(n)", snippet: "Math.max(...[3,1,7,2]); // 7\n// ⚠️ Büyük array'de stack overflow!\n// Yerine: arr.reduce((a,b)=>Math.max(a,b))" },
        { name: "Math.min(...arr)", desc: "Min değer", complexity: "O(n)" },
        { name: "arr.length = 0", desc: "Array'i hızlıca temizle", complexity: "O(1)" },
        { name: "[a, b] = [b, a]", desc: "Destructuring ile swap", complexity: "O(1)", snippet: "let a=1, b=2;\n[a, b] = [b, a]; // a=2, b=1\n// temp variable'a gerek yok!" },
        { name: "new Array(n).fill(0)", desc: "n elemanlı sıfır array", complexity: "O(n)" },
        { name: "Array.isArray(x)", desc: "Array mi kontrol", complexity: "O(1)" },
      ]},
    ],
    code: `// Two Pointer — sorted array'de pair bul
function twoSum(numbers, target) {
  let l = 0, r = numbers.length - 1;
  while (l < r) {
    const sum = numbers[l] + numbers[r];
    if (sum === target) return [l + 1, r + 1];
    else if (sum < target) l++;
    else r--;
  }
}`,
    question: {
      title: "Best Time to Buy and Sell Stock",
      difficulty: "easy",
      text: "Bir array verildi, nums[i] i. günün fiyatı. Tek alım-satım yapabilirsin. Maksimum karı bul. Kâr yoksa 0 döndür.",
      example: `Input:  prices = [7, 1, 5, 3, 6, 4]\nOutput: 5   // 1'de al, 6'da sat`,
      hint: "min price tracker + max profit güncelle",
      solution: `function maxProfit(prices) {
  let minPrice = Infinity, maxProfit = 0;
  for (const price of prices) {
    if (price < minPrice) minPrice = price;
    else maxProfit = Math.max(maxProfit, price - minPrice);
  }
  return maxProfit;
}
// Time: O(n)  Space: O(1)`
    }
  },
  {
    id: "string", label: "String", tag: "immutable", icon: "❝",
    intro: `String'ler JS'te immutable'dır — hiçbir metod orijinal string'i değiştirmez, hep yeni string döner. Bu LeetCode'da kritik bir performans noktasıdır.

<b>Ne zaman kullanılır?</b> Palindrome, anagram, substring arama, pattern matching. String soruları genellikle array metodlarıyla birlikte gelir.

<b>Temel düşünce:</b> String manipülasyonu gerekiyorsa önce .split('') ile array'e çevir, işle, sonra .join('') ile geri string yap. Döngü içinde string += yapmak O(n²) — array kullan sonra join'le.

<b>Sık karşılaşılan patternler:</b> Two pointer (palindrome), sliding window (substring), hashmap (anagram, frequency), ASCII math (char aritmetiği).`,
    groups: [
      { label: "parçalama / birleştirme", methods: [
        { name: ".split(sep)", desc: "String → array (''=>her karakter)", complexity: "O(n)", snippet: "'hello'.split(''); // ['h','e','l','l','o']\n'a-b-c'.split('-'); // ['a','b','c']" },
        { name: ".join(sep)", desc: "Array → string", complexity: "O(n)", snippet: "['a','b','c'].join('-'); // 'a-b-c'\n['h','i'].join(''); // 'hi'" },
        { name: "str + str2", desc: "Concatenation (döngüde arr+join kullan)", complexity: "O(n)", snippet: "// ❌ Döngüde concat → O(n²)\nlet s = '';\nfor(let i=0;i<1000;i++) s += 'x';\n\n// ✅ Array + join → O(n)\nconst arr = [];\nfor(let i=0;i<1000;i++) arr.push('x');\nconst s2 = arr.join('');" },
        { name: "`.${x}`", desc: "Template literal ile birleştir", complexity: "O(n)" },
        { name: ".concat(s2)", desc: "String birleştir, yeni döner", complexity: "O(n)" },
        { name: ".repeat(n)", desc: "n kez tekrarla", complexity: "O(n)", snippet: "'ab'.repeat(3); // 'ababab'" },
      ]},
      { label: "arama / kontrol", methods: [
        { name: ".includes(s)", desc: "Alt string var mı bool", complexity: "O(n)" },
        { name: ".startsWith(s)", desc: "Prefix kontrolü", complexity: "O(k)" },
        { name: ".endsWith(s)", desc: "Suffix kontrolü", complexity: "O(k)" },
        { name: ".indexOf(s)", desc: "İlk konum, yoksa -1", complexity: "O(n)" },
        { name: ".lastIndexOf(s)", desc: "Son konum, yoksa -1", complexity: "O(n)" },
        { name: ".search(regex)", desc: "Regex ile ilk eşleşme indexi", complexity: "O(n)" },
        { name: ".match(regex)", desc: "Eşleşen kısımları array döner", complexity: "O(n)" },
        { name: ".matchAll(regex)", desc: "Tüm eşleşmeler iterator", complexity: "O(n)" },
      ]},
      { label: "dönüşüm", methods: [
        { name: ".toLowerCase()", desc: "Küçük harfe çevir", complexity: "O(n)" },
        { name: ".toUpperCase()", desc: "Büyük harfe çevir", complexity: "O(n)" },
        { name: ".trim()", desc: "Baş-son boşluk sil", complexity: "O(n)" },
        { name: ".trimStart() / .trimEnd()", desc: "Tek taraf boşluk sil", complexity: "O(n)" },
        { name: ".replace(p, r)", desc: "İlk eşleşmeyi değiştir", complexity: "O(n)" },
        { name: ".replaceAll(p, r)", desc: "Tüm eşleşmeleri değiştir", complexity: "O(n)" },
        { name: ".normalize()", desc: "Unicode normalizasyonu", complexity: "O(n)" },
      ]},
      { label: "erişim / dilim", methods: [
        { name: ".charAt(i)", desc: "i. karakteri al", complexity: "O(1)" },
        { name: "str[i]", desc: "Bracket notation ile erişim", complexity: "O(1)" },
        { name: ".slice(s, e)", desc: "Alt string kopyala (negatif index ok)", complexity: "O(n)", snippet: "'hello'.slice(1,3); // 'el'\n'hello'.slice(-2);  // 'lo'" },
        { name: ".substring(s, e)", desc: ".slice gibi ama negatif → 0", complexity: "O(n)" },
        { name: ".at(i)", desc: "Negatif indexle de çalışır (.at(-1))", complexity: "O(1)", snippet: "'hello'.at(-1); // 'o'\n'hello'.at(0);  // 'h'" },
        { name: ".padStart(n, c)", desc: "Başa c ekle, toplam n uzunluğa", complexity: "O(n)", snippet: "'5'.padStart(3,'0'); // '005'" },
        { name: ".padEnd(n, c)", desc: "Sona c ekle", complexity: "O(n)" },
      ]},
      { label: "ascii / char dönüşüm", methods: [
        { name: ".charCodeAt(i)", desc: "i. karakterin ASCII/Unicode kodu", complexity: "O(1)", snippet: "'a'.charCodeAt(0); // 97\n'A'.charCodeAt(0); // 65\n'0'.charCodeAt(0); // 48" },
        { name: ".codePointAt(i)", desc: "Full Unicode code point", complexity: "O(1)" },
        { name: "String.fromCharCode(n)", desc: "ASCII kodu → karakter", complexity: "O(1)", snippet: "String.fromCharCode(97); // 'a'\n// Harf sırası: charCode - 97 → 0='a', 1='b'..." },
        { name: "String.fromCodePoint(n)", desc: "Code point → karakter", complexity: "O(1)" },
        { name: "c >= 'a' && c <= 'z'", desc: "Lowercase harf kontrolü", complexity: "O(1)" },
        { name: "/[a-z0-9]/i.test(c)", desc: "Alphanumeric regex kontrolü", complexity: "O(1)" },
      ]},
    ],
    code: `// Sliding window — longest substring without repeat
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0, max = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l)
      l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}`,
    question: {
      title: "Valid Palindrome",
      difficulty: "easy",
      text: "Sadece alfanumerik karakterleri dikkate al, büyük-küçük harf duyarsız. Palindrome mu?",
      example: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`,
      hint: "temizle → two pointer baş + sondan",
      solution: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l] !== clean[r]) return false;
    l++; r--;
  }
  return true;
}
// Time: O(n)  Space: O(n)`
    }
  },
  {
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
  },
  {
    id: "stack", label: "Stack / Queue", tag: "LIFO / FIFO", icon: "☷",
    intro: `Stack (LIFO) ve Queue (FIFO) basit ama güçlü veri yapılarıdır. Stack "son giren ilk çıkar", Queue "ilk giren ilk çıkar" prensibinde çalışır.

<b>Ne zaman kullanılır?</b>
• <b>Stack:</b> Parantez matching, undo/redo, DFS iterative, expression evaluation, monotonic stack (next greater/smaller element).
• <b>Queue:</b> BFS, level order traversal, task scheduling.
• <b>Deque:</b> Sliding window max/min.

<b>JS'te dikkat:</b> queue.shift() O(n) — büyük input'ta performans sorunu. Alternatif olarak head pointer pattern kullan: let head = 0; queue[head++].

<b>Monotonic stack ipucu:</b> "Bir sonraki büyük/küçük elemanı bul" diyorsa → monotonic stack. Stack'te index tut, değer değil.`,
    groups: [
      { label: "stack (LIFO)", methods: [
        { name: "const stack = []", desc: "JS array'i stack gibi kullan", complexity: "" },
        { name: "stack.push(x)", desc: "Top'a ekle", complexity: "O(1)" },
        { name: "stack.pop()", desc: "Top'tan al ve döndür", complexity: "O(1)" },
        { name: "stack.at(-1)", desc: "Top'u silmeden gör (peek)", complexity: "O(1)", snippet: "const stack = [1,2,3];\nstack.at(-1); // 3 — stack bozmadan peek\n// ES2022 öncesi: stack[stack.length-1]" },
        { name: "stack[stack.length-1]", desc: "Peek (alternatif)", complexity: "O(1)" },
        { name: "stack.length === 0", desc: "Boş mu kontrol", complexity: "O(1)" },
      ]},
      { label: "queue (FIFO)", methods: [
        { name: "const queue = []", desc: "Basit queue (küçük input için)", complexity: "" },
        { name: "queue.push(x)", desc: "Rear'a ekle (enqueue)", complexity: "O(1)" },
        { name: "queue.shift()", desc: "Front'tan al (dequeue) — dikkat O(n)!", complexity: "O(n)", snippet: "// ⚠️ shift() O(n) — büyük array'de yavaş\nconst q = [1,2,3];\nq.shift(); // 1\n\n// ✅ Head pointer pattern — O(1)\nlet head = 0;\nconst val = q[head++];" },
        { name: "queue[0]", desc: "Front'u peek et", complexity: "O(1)" },
        { name: "let head = 0; arr[head++]", desc: "Array + head pointer pattern", complexity: "O(1)" },
      ]},
      { label: "deque (double-ended)", methods: [
        { name: "push/pop + unshift/shift", desc: "Her iki uçtan işlem", complexity: "O(1)/O(n)" },
        { name: "monotonic deque", desc: "Sliding window max/min için", complexity: "O(n) toplam" },
        { name: "deque[0] (front peek)", desc: "Önden bakış", complexity: "O(1)" },
        { name: "deque.at(-1) (back peek)", desc: "Arkadan bakış", complexity: "O(1)" },
      ]},
      { label: "klasik stack pattern'leri", methods: [
        { name: "monotonic stack (inc)", desc: "Next smaller element için", complexity: "O(n)" },
        { name: "monotonic stack (dec)", desc: "Next greater element için", complexity: "O(n)", snippet: "// Next Greater Element pattern\nconst res = new Array(n).fill(-1);\nconst stack = [];\nfor (let i = 0; i < n; i++) {\n  while (stack.length && nums[i] > nums[stack.at(-1)])\n    res[stack.pop()] = nums[i];\n  stack.push(i);\n}" },
        { name: "min stack", desc: "Extra stack ile O(1) min", complexity: "O(1)" },
        { name: "parantez matching", desc: "Open → push, close → pop+check", complexity: "O(n)" },
        { name: "DFS iterative", desc: "Recursion yerine stack ile DFS", complexity: "O(n)" },
        { name: "expression eval", desc: "Operand+operator stack çifti", complexity: "O(n)" },
        { name: "BFS ile level order", desc: "Queue + size snapshot pattern", complexity: "O(n)" },
      ]},
    ],
    code: `// Monotonic decreasing stack — Next Greater Element
function nextGreaterElement(nums) {
  const res = new Array(nums.length).fill(-1);
  const stack = []; // index'leri tutar
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack.at(-1)]) {
      res[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return res;
}`,
    question: {
      title: "Valid Parentheses",
      difficulty: "easy",
      text: "'(', ')', '{', '}', '[', ']' içeren string geçerli mi? Her açılan parantez doğru sırada kapanmalı.",
      example: `Input:  "()[]{}"  → true\nInput:  "([)]"   → false\nInput:  "{[]}"   → true`,
      hint: "açılışta push, kapanışta pop + eşleşme kontrol",
      solution: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const c of s) {
    if (!map[c]) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}
// Time: O(n)  Space: O(n)`
    }
  },
  {
    id: "binarysearch", label: "Binary Search", tag: "O(log n)", icon: "◔",
    intro: `Binary Search sadece sorted array'de arama değil — "answer space üstünde arama" olarak düşün. Cevabın bir aralıkta olduğunu biliyorsan ve bir koşulun monotonic olduğunu gösterirsen, binary search uygulayabilirsin.

<b>Ne zaman kullanılır?</b> Sorted array, rotated array, "minimum/maximum X değerini bul" tipi optimizasyon soruları, sqrt hesaplama.

<b>Template seçimi:</b>
• <b>while (lo <= hi)</b>: Exact match arama. Her iterasyonda lo veya hi mutlaka kayar. Bulamazsan döngüden çıkarsın.
• <b>while (lo < hi)</b>: Boundary arama (leftmost/rightmost). hi = mid yapılır (mid'i sağ sınır olarak bırakır). Lo == hi olunca cevap bulunur.

<b>Kritik hata:</b> mid = (lo + hi) / 2 integer overflow yapabilir. Güvenli: mid = lo + ((hi - lo) >> 1).

<b>"Search on answer" ipucu:</b> "Minimum hızı/kapasiteyi bul ki X koşulu sağlansın" → answer space binary search.`,
    groups: [
      { label: "temel template", methods: [
        { name: "lo=0, hi=n-1", desc: "Klasik başlangıç sınırları", complexity: "" },
        { name: "mid = lo+(hi-lo>>1)", desc: "Overflow-safe mid hesabı", complexity: "O(1)", snippet: "// ⚠️ (lo+hi)/2 büyük sayılarda taşar\n// ✅ Güvenli yol:\nconst mid = lo + ((hi - lo) >> 1);" },
        { name: "while (lo <= hi)", desc: "Exact match arama", complexity: "O(log n)" },
        { name: "while (lo < hi)", desc: "Boundary / leftmost arama", complexity: "O(log n)" },
        { name: "lo = mid + 1", desc: "Sağ yarıya geç", complexity: "" },
        { name: "hi = mid - 1", desc: "Sol yarıya geç", complexity: "" },
        { name: "hi = mid", desc: "Boundary search'te sol sınırı daralt", complexity: "" },
        { name: "return lo", desc: "Boundary search sonucu", complexity: "" },
      ]},
      { label: "varyantlar", methods: [
        { name: "lower bound", desc: "x'in ilk geçtiği yer (leftmost)", complexity: "O(log n)" },
        { name: "upper bound", desc: "x'den büyük ilk yer (rightmost+1)", complexity: "O(log n)" },
        { name: "rotated array", desc: "Döndürülmüş sorted array'de search", complexity: "O(log n)" },
        { name: "2D matrix search", desc: "Satır+sütun binary search", complexity: "O(log mn)" },
        { name: "search on answer", desc: "Değer değil koşul üstünde ara", complexity: "O(log n * f)" },
        { name: "peak element", desc: "nums[i]>neighbours olan i bul", complexity: "O(log n)" },
        { name: "first/last position", desc: "Tekrarlı arrayde sınır bul", complexity: "O(log n)" },
        { name: "floating point BS", desc: "Sayısal cevap için epsilon kullan", complexity: "O(log(1/ε))" },
      ]},
      { label: "uygulama alanları", methods: [
        { name: "koko eating speed", desc: "Minimum hız bul (answer space)", complexity: "O(n log m)" },
        { name: "capacity to ship", desc: "Minimum kapasite (answer space)", complexity: "O(n log m)" },
        { name: "split array largest sum", desc: "Max minimize et", complexity: "O(n log m)" },
        { name: "sqrt(x)", desc: "Integer square root", complexity: "O(log n)" },
        { name: "guess number higher/lower", desc: "Classic binary search game", complexity: "O(log n)" },
      ]},
    ],
    code: `// Binary search on answer space — Koko Eating Bananas
function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    const hours = piles.reduce((s, p) => s + Math.ceil(p / mid), 0);
    if (hours <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}`,
    question: {
      title: "Search in Rotated Sorted Array",
      difficulty: "medium",
      text: "Sıralı array bir pivot noktasından döndürüldü. Hedef elemanın indexini bul, yoksa -1. O(log n) çözüm gerekli.",
      example: `Input:  [4,5,6,7,0,1,2], target=0\nOutput: 4\n\nInput:  [4,5,6,7,0,1,2], target=3\nOutput: -1`,
      hint: "hangi yarının sorted olduğunu belirle → target o yarıda mı?",
      solution: `function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}
// Time: O(log n)  Space: O(1)`
    }
  },
  {
    id: "slidingwindow", label: "Sliding Window", tag: "subarray / substring", icon: "◫",
    intro: `Sliding Window, subarray veya substring problemlerinin %80'ini çözen bir tekniktir. İki pointer (left, right) bir "pencere" oluşturur ve bu pencere koşula göre genişler veya daralır.

<b>Ne zaman kullanılır?</b> "En uzun/kısa subarray/substring bul ki X koşulunu sağlasın" şeklindeki tüm sorular.

<b>Fixed vs Variable:</b>
• <b>Fixed window:</b> Pencere boyutu sabit (k). Kayarken sağdan ekle, soldan çıkar. "K elemanlı alt dizinin max toplamı" gibi sorular.
• <b>Variable window:</b> Pencere boyutu değişken. Right her zaman ilerler, koşul bozulunca left ilerler. "Tekrar olmadan en uzun substring" gibi sorular.

<b>Template (variable window):</b>
1. right pointer'ı bir ilerlet, pencereye ekle
2. while (pencere geçersiz) → left'i ilerlet, pencereden çıkar
3. Geçerli pencerede cevabı güncelle

<b>Ölümcül tuzak:</b> "Exactly K" sorusu gelirse → atMost(k) - atMost(k-1) trick'i kullan.`,
    groups: [
      { label: "sabit pencere (fixed)", methods: [
        { name: "window = sum of first k", desc: "İlk k elemanı hesapla", complexity: "O(k)", snippet: "// Fixed window sum\nlet sum = 0;\nfor (let i = 0; i < k; i++) sum += arr[i];\nlet max = sum;\nfor (let i = k; i < arr.length; i++) {\n  sum += arr[i] - arr[i-k];\n  max = Math.max(max, sum);\n}" },
        { name: "window += arr[r] - arr[r-k]", desc: "Kaydırırken ekle-çıkar", complexity: "O(1)" },
        { name: "r - l + 1 === k", desc: "Pencere boyutu kontrolü", complexity: "O(1)" },
        { name: "max/min of window", desc: "Her pozisyonda güncelle", complexity: "O(1)" },
      ]},
      { label: "değişken pencere (variable)", methods: [
        { name: "l=0, r=0", desc: "İki pointer başlat", complexity: "" },
        { name: "r++ (expand)", desc: "Sağ ucu genişlet — her iterasyon", complexity: "O(1)" },
        { name: "while(invalid) l++", desc: "Koşul bozulunca sol daralt", complexity: "O(1) amortized" },
        { name: "r - l + 1", desc: "Mevcut pencere boyutu", complexity: "O(1)" },
        { name: "max = Math.max(max, r-l+1)", desc: "Maksimum pencere güncelle", complexity: "O(1)" },
        { name: "freq map + have/need", desc: "Karakter sayacı ile geçerlilik", complexity: "O(1)" },
        { name: "distinct count", desc: "Set veya counter ile unique sayısı", complexity: "O(1)" },
      ]},
      { label: "pattern ipuçları", methods: [
        { name: "\"en uzun/büyük\"", desc: "Genellikle max window size", complexity: "" },
        { name: "\"en kısa/küçük\"", desc: "Min window — koşul sağlanınca küçült", complexity: "" },
        { name: "\"k farklı eleman\"", desc: "Distinct count ile window kontrolü", complexity: "" },
        { name: "\"tüm karakterleri içeren\"", desc: "have === need pattern", complexity: "" },
        { name: "\"subarray sum = k\"", desc: "prefix sum + hashmap combo", complexity: "O(n)" },
        { name: "\"at most k\"", desc: "at_most(k) - at_most(k-1) trick", complexity: "O(n)" },
      ]},
    ],
    code: `// Variable window — Minimum Window Substring (hard)
function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let have = 0, required = need.size;
  const win = new Map();
  let res = '', resLen = Infinity, l = 0;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    win.set(c, (win.get(c) || 0) + 1);
    if (need.has(c) && win.get(c) === need.get(c)) have++;
    while (have === required) {
      if (r - l + 1 < resLen) { resLen = r - l + 1; res = s.slice(l, r + 1); }
      win.set(s[l], win.get(s[l]) - 1);
      if (need.has(s[l]) && win.get(s[l]) < need.get(s[l])) have--;
      l++;
    }
  }
  return res;
}`,
    question: {
      title: "Longest Substring Without Repeating Characters",
      difficulty: "medium",
      text: "Tekrar eden karakter olmayan en uzun substring'in uzunluğunu bul.",
      example: `Input:  "abcabcbb"\nOutput: 3   // "abc"\n\nInput:  "pwwkew"\nOutput: 3   // "wke"`,
      hint: "Map ile son görülen index tut, l'yi güncelle",
      solution: `function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0, max = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l)
      l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}
// Time: O(n)  Space: O(min(n,m))`
    }
  },
  {
    id: "tree", label: "Tree / Graph", tag: "DFS / BFS", icon: "⌥",
    intro: `Tree ve Graph soruları, LeetCode'un "orta-zor" segmentinin büyük kısmını oluşturur. Temelinde hep aynı soru var: "Bir node'dan başlayıp diğer node'lara nasıl ulaşırım?"

<b>DFS vs BFS:</b>
• <b>DFS (Depth-First):</b> Derine git, sonra geri dön. Recursive veya stack ile yapılır. Path bulma, tree height, validate BST gibi sorular.
• <b>BFS (Breadth-First):</b> Seviye seviye git. Queue ile yapılır. Shortest path (unweighted), level order traversal.

<b>Tree vs Graph farkı:</b> Tree'de cycle yoktur, her node'un tek parent'ı var. Graph'ta cycle olabilir → visited set ŞART.

<b>BST (Binary Search Tree) altın kuralı:</b> Inorder traversal her zaman sorted çıkar. "BST'de k. en küçük eleman" diyorsa → inorder yap, k. elemanı al.

<b>Graph temsili:</b> Adjacency list (Map veya array of arrays) kullan. Matrix olarak da gelebilir — 4 yön komşuluğu ile DFS/BFS.`,
    groups: [
      { label: "tree traversal", methods: [
        { name: "inorder (LNR)", desc: "Sol → Kök → Sağ | BST'de sorted", complexity: "O(n)", snippet: "function inorder(node) {\n  if (!node) return;\n  inorder(node.left);\n  console.log(node.val); // process\n  inorder(node.right);\n}" },
        { name: "preorder (NLR)", desc: "Kök → Sol → Sağ | tree kopyala", complexity: "O(n)" },
        { name: "postorder (LRN)", desc: "Sol → Sağ → Kök | bottom-up", complexity: "O(n)" },
        { name: "level order (BFS)", desc: "Queue ile satır satır", complexity: "O(n)" },
        { name: "zigzag level order", desc: "Her seviyede yön değiştir", complexity: "O(n)" },
        { name: "Morris traversal", desc: "O(1) space inorder (thread tree)", complexity: "O(n)" },
      ]},
      { label: "DFS pattern'leri", methods: [
        { name: "dfs(node) recursive", desc: "Call stack, kod sade", complexity: "O(n)" },
        { name: "stack + while loop", desc: "Iterative DFS, büyük tree safe", complexity: "O(n)" },
        { name: "return val up", desc: "Alt sonucu üste taşı (postorder)", complexity: "" },
        { name: "pass val down", desc: "Üsten alta bilgi ilet (preorder)", complexity: "" },
        { name: "global max/min", desc: "Closure'da tutulan global state", complexity: "" },
        { name: "path sum", desc: "Root'tan leaf'e toplam takip et", complexity: "O(n)" },
        { name: "LCA pattern", desc: "Lowest Common Ancestor DFS", complexity: "O(n)" },
      ]},
      { label: "BST özel metodlar", methods: [
        { name: "search BST", desc: "Sol < root < sağ kullan", complexity: "O(h)" },
        { name: "insert BST", desc: "Recursive veya iterative", complexity: "O(h)" },
        { name: "delete BST", desc: "3 case: leaf, 1child, 2child", complexity: "O(h)" },
        { name: "inorder → sorted", desc: "BST inorder daima sıralı", complexity: "O(n)" },
        { name: "validate BST", desc: "min/max bound ile doğrula", complexity: "O(n)" },
        { name: "kth smallest", desc: "Inorder + sayaç", complexity: "O(h+k)" },
      ]},
      { label: "graph traversal", methods: [
        { name: "adjacency list", desc: "Map veya array of arrays", complexity: "O(V+E)", snippet: "// Graph oluşturma\nconst graph = new Map();\nfor (const [u, v] of edges) {\n  if (!graph.has(u)) graph.set(u, []);\n  if (!graph.has(v)) graph.set(v, []);\n  graph.get(u).push(v);\n  graph.get(v).push(u); // undirected\n}" },
        { name: "visited Set/array", desc: "Cycle önle, tekrar ziyareti engelle", complexity: "O(V)" },
        { name: "BFS shortest path", desc: "Unweighted graph'ta en kısa yol", complexity: "O(V+E)" },
        { name: "DFS cycle detection", desc: "Directed: 3-color, undirected: parent track", complexity: "O(V+E)" },
        { name: "topological sort", desc: "Kahn's (BFS) veya DFS+stack", complexity: "O(V+E)" },
        { name: "union find (DSU)", desc: "Connected components, cycle", complexity: "O(α(n))" },
        { name: "island counting", desc: "Grid DFS/BFS + visited", complexity: "O(mn)" },
        { name: "Dijkstra", desc: "Weighted shortest path (min-heap)", complexity: "O(E log V)" },
      ]},
    ],
    code: `// BFS — Level Order with size snapshot
function levelOrder(root) {
  if (!root) return [];
  const res = [], queue = [root];
  while (queue.length) {
    const level = [], size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
    question: {
      title: "Number of Islands",
      difficulty: "medium",
      text: "'1' (kara) ve '0' (su) içeren 2D grid verildi. Ada sayısını döndür.",
      example: `Input:\n  [["1","1","0"],\n   ["1","1","0"],\n   ["0","0","1"]]\nOutput: 2`,
      hint: "her '1' gördüğünde DFS ile tüm adayı '0' yap, sayacı artır",
      solution: `function numIslands(grid) {
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length
        || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++)
      if (grid[r][c] === '1') { dfs(r, c); count++; }
  return count;
}
// Time: O(mn)  Space: O(mn)`
    }
  },
  {
    id: "dp", label: "Dynamic Prog.", tag: "optimal substructure", icon: "◧",
    intro: `Dynamic Programming (DP), LeetCode'un "boss fight"ıdır. Korkulan ama aslında sistematik olan bir tekniktir. Temelinde: "Büyük problemi küçük parçalara böl, her parçayı bir kez çöz, sonucu sakla."

<b>DP mi değil mi? 2 koşul:</b>
1. <b>Optimal substructure:</b> Büyük problemin optimal çözümü, alt problemlerin optimal çözümlerinden oluşur.
2. <b>Overlapping subproblems:</b> Aynı alt problemler tekrar tekrar çözülür (fibonacci gibi).

<b>5 adımlık DP tarifi:</b>
1. dp[i]'nin ne anlama geldiğini kesin tanımla (en zor adım!)
2. Transition: dp[i]'yi öncekilerden nasıl hesaplarsın?
3. Base case: dp[0], dp[1] gibi başlangıçları belirle
4. Hangi yönde dolduracağını seç (soldan sağa, sağdan sola, çapraz)
5. Space optimize: Sadece son 1-2 değer yetiyorsa O(1) space'e indir

<b>Top-down (memoization) vs Bottom-up (tabulation):</b>
• Top-down: Recursive + cache. Düşünmesi kolay, stack overflow riski.
• Bottom-up: Iterative loop + table. Daha hızlı, space optimize edilebilir.

<b>İpucu:</b> "Maximum/minimum X bul", "kaç farklı yol var", "mümkün mü?" soruları DP sinyalidir.`,
    groups: [
      { label: "düşünce süreci", methods: [
        { name: "1. state tanımla", desc: "dp[i] tam olarak ne anlama gelir?", complexity: "" },
        { name: "2. transition yaz", desc: "dp[i]'yi öncekilerden nasıl türetirim?", complexity: "" },
        { name: "3. base case belirle", desc: "dp[0], dp[1] gibi başlangıçlar", complexity: "" },
        { name: "4. sıra/yön seç", desc: "Hangi yönde dolduracağım?", complexity: "" },
        { name: "5. space optimize et", desc: "Sadece son 1-2 row/col yetiyorsa", complexity: "" },
      ]},
      { label: "1D DP pattern'leri", methods: [
        { name: "fibonacci / climbing stairs", desc: "dp[i] = dp[i-1] + dp[i-2]", complexity: "O(n)", snippet: "function climbStairs(n) {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++)\n    [a, b] = [b, a + b];\n  return b;\n}\n// O(n) time, O(1) space!" },
        { name: "house robber", desc: "dp[i] = max(dp[i-1], dp[i-2]+nums[i])", complexity: "O(n)" },
        { name: "max subarray (Kadane)", desc: "dp[i] = max(nums[i], dp[i-1]+nums[i])", complexity: "O(n)", snippet: "function maxSubArray(nums) {\n  let cur = nums[0], max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    max = Math.max(max, cur);\n  }\n  return max;\n}" },
        { name: "coin change", desc: "dp[i] = min(dp[i-c]+1) for each coin c", complexity: "O(n*m)" },
        { name: "word break", desc: "dp[i] = any dp[j] && word(j,i)", complexity: "O(n²)" },
        { name: "decode ways", desc: "dp[i] = dp[i-1] + dp[i-2] (koşullu)", complexity: "O(n)" },
        { name: "jump game", desc: "i <= maxReach'i track et", complexity: "O(n)" },
      ]},
      { label: "2D DP pattern'leri", methods: [
        { name: "longest common subsequence", desc: "dp[i][j] = LCS(s1[:i], s2[:j])", complexity: "O(mn)" },
        { name: "edit distance", desc: "dp[i][j] = min edits to transform", complexity: "O(mn)" },
        { name: "0/1 knapsack", desc: "dp[i][w] = max val, weight<=w, i items", complexity: "O(nW)" },
        { name: "unique paths", desc: "dp[i][j] = dp[i-1][j] + dp[i][j-1]", complexity: "O(mn)" },
        { name: "min path sum", desc: "dp[i][j] = grid[i][j] + min(up, left)", complexity: "O(mn)" },
        { name: "longest increasing subsequence", desc: "dp[i] = max(dp[j]+1) for j<i", complexity: "O(n²)" },
        { name: "palindromic substrings", desc: "dp[i][j] = s[i]==s[j] && dp[i+1][j-1]", complexity: "O(n²)" },
      ]},
      { label: "optimizasyon teknikleri", methods: [
        { name: "memoization (top-down)", desc: "Map/array ile recursive cache", complexity: "O(states)" },
        { name: "tabulation (bottom-up)", desc: "Loop ile tablo doldur", complexity: "O(states)" },
        { name: "rolling array", desc: "2D'yi 2 row'a indir", complexity: "O(n) space" },
        { name: "1D reduction", desc: "Knapsack'i 1D array ile yap", complexity: "O(W) space" },
        { name: "binary search + DP", desc: "LIS'i O(n log n)'e indir", complexity: "O(n log n)" },
      ]},
    ],
    code: `// 2D DP — Longest Common Subsequence
function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i-1] === text2[j-1]) dp[i][j] = dp[i-1][j-1] + 1;
      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}`,
    question: {
      title: "House Robber",
      difficulty: "medium",
      text: "Bitişik iki evi soyamazsın. Çalabileceğin maksimum parayı döndür.",
      example: `Input:  [2, 7, 9, 3, 1]\nOutput: 12   // 2 + 9 + 1\n\nInput:  [1, 2, 3, 1]\nOutput: 4    // 1 + 3`,
      hint: "dp[i] = max(dp[i-1], dp[i-2] + nums[i])",
      solution: `function rob(nums) {
  if (nums.length === 1) return nums[0];
  let prev2 = nums[0];
  let prev1 = Math.max(nums[0], nums[1]);
  for (let i = 2; i < nums.length; i++) {
    const curr = Math.max(prev1, prev2 + nums[i]);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}
// Time: O(n)  Space: O(1)`
    }
  }
];

// Export for use in main app
if (typeof module !== 'undefined') module.exports = TOPICS;
