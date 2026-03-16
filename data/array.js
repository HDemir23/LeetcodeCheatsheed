export default {
  id: "array", label: "Array", tag: { tr: "en çok çıkan", en: "most frequent" }, icon: "☰",
  intro: { tr: `Array, LeetCode'un ekmeği tereyağıdır — soruların yarısından fazlası bir şekilde array manipülasyonu gerektirir. JS'te array'ler aslında obje tabanlıdır ve native metodları çok güçlüdür.

<b>Ne zaman kullanılır?</b> Sıralı veri tutma, index bazlı erişim, iterasyon. Neredeyse her problem bir noktada array'e dokunur.

<b>Temel düşünce:</b> "Bu problemi iki pointer ile çözebilir miyim?" sorusu array problemlerinin %40'ını halleder. Sorted array görürsen → two pointer veya binary search düşün. Unsorted + O(n) isteniyorsa → hashmap combo düşün.

<b>Complexity tuzakları:</b> .unshift() ve .splice() O(n) — döngü içinde kullanırsan O(n²) olur. .push() ve .pop() O(1) — her zaman tercih et. Spread operator (...arr) shallow copy yapar, nested array/objeleri klonlamaz.`,
    en: `Arrays are the bread and butter of LeetCode — more than half of the questions require some form of array manipulation. In JS, arrays are actually object-based and have very powerful native methods.

<b>When to use?</b> Storing sequential data, index-based access, iteration. Almost every problem touches arrays at some point.

<b>Key insight:</b> The question "Can I solve this with two pointers?" handles 40% of array problems. If you see a sorted array → think two pointer or binary search. Unsorted + O(n) required → think hashmap combo.

<b>Complexity pitfalls:</b> .unshift() and .splice() are O(n) — using them in a loop makes it O(n²). .push() and .pop() are O(1) — always prefer them. Spread operator (...arr) does shallow copy, doesn't clone nested arrays/objects.`
  },
  groups: [
    { label: { tr: "ekleme / silme", en: "adding / removing" }, methods: [
      { name: ".push(x)", desc: { tr: "Sona ekle", en: "Add to end" }, complexity: "O(1)", snippet: "const arr = [1,2,3];\narr.push(4); // [1,2,3,4]" },
      { name: ".pop()", desc: { tr: "Sondan sil ve döndür", en: "Remove and return from end" }, complexity: "O(1)", snippet: "const arr = [1,2,3];\nconst last = arr.pop(); // 3, arr=[1,2]" },
      { name: ".unshift(x)", desc: { tr: "Başa ekle", en: "Add to beginning" }, complexity: "O(n)", snippet: "const arr = [1,2,3];\narr.unshift(0); // [0,1,2,3]\n// ⚠️ O(n) — döngüde kullanma!" },
      { name: ".shift()", desc: { tr: "Baştan sil ve döndür", en: "Remove and return from beginning" }, complexity: "O(n)", snippet: "const arr = [1,2,3];\nconst first = arr.shift(); // 1, arr=[2,3]" },
      { name: ".splice(i, n, ...items)", desc: { tr: "i'den n eleman sil, yerine items ekle", en: "Delete n items from i, insert items" }, complexity: "O(n)", snippet: "const arr = [1,2,3,4,5];\narr.splice(1, 2, 'a','b'); // [1,'a','b',4,5]\n// index 1'den 2 eleman sildi, yerine 'a','b' koydu" },
      { name: ".splice(i, 0, x)", desc: { tr: "i konumuna insert", en: "Insert at position i" }, complexity: "O(n)", snippet: "const arr = [1,2,3];\narr.splice(1, 0, 'x'); // [1,'x',2,3]" },
    ]},
    { label: { tr: "kopyalama / dilimleme", en: "copying / slicing" }, methods: [
      { name: ".slice(s, e)", desc: { tr: "s..e-1 arası kopyala (orijinal değişmez)", en: "Copy s..e-1 range (original unchanged)" }, complexity: "O(n)", snippet: "const arr = [1,2,3,4,5];\narr.slice(1,3); // [2,3] — orijinal aynı kalır" },
      { name: ".concat(arr2)", desc: { tr: "İki arrayi birleştir, yeni döndür", en: "Merge two arrays, return new one" }, complexity: "O(n)", snippet: "[1,2].concat([3,4]); // [1,2,3,4]" },
      { name: "[...arr]", desc: { tr: "Shallow copy (spread)", en: "Shallow copy (spread)" }, complexity: "O(n)", snippet: "const copy = [...arr];\n// ⚠️ Nested obj'ler hala referans!" },
      { name: "Array.from(arr)", desc: { tr: "Array-like'tan gerçek array", en: "Array-like to real array" }, complexity: "O(n)", snippet: "Array.from('abc'); // ['a','b','c']\nArray.from(document.querySelectorAll('div'));" },
      { name: "Array.from({length:n}, (_,i)=>i)", desc: { tr: "0..n-1 array üret", en: "Generate 0..n-1 array" }, complexity: "O(n)", snippet: "Array.from({length:5}, (_,i)=>i);\n// [0, 1, 2, 3, 4]" },
      { name: "Array.from({length:n}, ()=>[])", desc: { tr: "n tane boş array (2D init)", en: "n empty arrays (2D init)" }, complexity: "O(n)", snippet: "// 2D array başlatma\nconst grid = Array.from({length:3}, ()=>[]);\n// [[], [], []] — her biri farklı referans!" },
    ]},
    { label: { tr: "arama / kontrol", en: "searching / checking" }, methods: [
      { name: ".indexOf(x)", desc: { tr: "İlk index, yoksa -1", en: "First index, or -1 if not found" }, complexity: "O(n)", snippet: "[10,20,30].indexOf(20); // 1\n[10,20,30].indexOf(99); // -1" },
      { name: ".lastIndexOf(x)", desc: { tr: "Son index, yoksa -1", en: "Last index, or -1 if not found" }, complexity: "O(n)" },
      { name: ".includes(x)", desc: { tr: "Var mı bool döner", en: "Returns bool if exists" }, complexity: "O(n)", snippet: "[1,2,3].includes(2); // true\n// NaN bile bulur: [NaN].includes(NaN) → true" },
      { name: ".find(fn)", desc: { tr: "Koşulu sağlayan ilk eleman", en: "First element satisfying condition" }, complexity: "O(n)", snippet: "[{id:1},{id:2}].find(x => x.id===2);\n// {id:2}" },
      { name: ".findIndex(fn)", desc: { tr: "Koşulu sağlayan ilk index", en: "First index satisfying condition" }, complexity: "O(n)" },
      { name: ".some(fn)", desc: { tr: "En az biri sağlıyor mu?", en: "At least one satisfies?" }, complexity: "O(n)", snippet: "[1,3,5].some(x => x%2===0); // false\n[1,2,5].some(x => x%2===0); // true" },
      { name: ".every(fn)", desc: { tr: "Hepsi sağlıyor mu?", en: "All satisfy?" }, complexity: "O(n)" },
    ]},
    { label: { tr: "dönüşüm / azaltma", en: "transformation / reduction" }, methods: [
      { name: ".map(fn)", desc: { tr: "Her elemanı dönüştür, yeni array", en: "Transform each element, new array" }, complexity: "O(n)", snippet: "[1,2,3].map(x => x*2); // [2,4,6]" },
      { name: ".filter(fn)", desc: { tr: "Koşulu sağlayanları al", en: "Filter elements satisfying condition" }, complexity: "O(n)", snippet: "[1,2,3,4].filter(x => x>2); // [3,4]" },
      { name: ".reduce(fn, init)", desc: { tr: "Tek değere indir (sum, max, map...)", en: "Reduce to single value (sum, max, map...)" }, complexity: "O(n)", snippet: "// Toplam\n[1,2,3].reduce((sum,x) => sum+x, 0); // 6\n\n// Frequency map\n[1,1,2].reduce((m,x) => {\n  m[x] = (m[x]||0)+1; return m;\n}, {}); // {1:2, 2:1}" },
      { name: ".flatMap(fn)", desc: { tr: "map + 1 seviye flat", en: "map + 1 level flat" }, complexity: "O(n)", snippet: "[[1,2],[3]].flatMap(x => x); // [1,2,3]" },
      { name: ".flat(depth)", desc: { tr: "İç içe arrayi düzleştir", en: "Flatten nested array" }, complexity: "O(n)" },
      { name: ".forEach(fn)", desc: { tr: "Yan etki için döngü, değer dönmez", en: "Loop for side effects, no return value" }, complexity: "O(n)" },
    ]},
    { label: { tr: "sıralama / düzenleme", en: "sorting / arranging" }, methods: [
      { name: ".sort((a,b)=>a-b)", desc: { tr: "Artan sayısal sıra", en: "Ascending numeric order" }, complexity: "O(n log n)", snippet: "[3,1,2].sort((a,b)=>a-b); // [1,2,3]\n// ⚠️ .sort() tek başına string sıralar!\n// [10,2,1].sort() → [1,10,2] — YANLIŞ!" },
      { name: ".sort((a,b)=>b-a)", desc: { tr: "Azalan sayısal sıra", en: "Descending numeric order" }, complexity: "O(n log n)" },
      { name: ".sort((a,b)=>a.localeCompare(b))", desc: { tr: "String sıralama", en: "String sorting" }, complexity: "O(n log n)" },
      { name: ".reverse()", desc: { tr: "Yerinde ters çevir", en: "Reverse in place" }, complexity: "O(n)" },
      { name: ".fill(v, s, e)", desc: { tr: "s..e-1 aralığını v ile doldur", en: "Fill range s..e-1 with v" }, complexity: "O(n)" },
      { name: ".copyWithin(t, s, e)", desc: { tr: "İçinde kopyala (yerinde)", en: "Copy within (in place)" }, complexity: "O(n)" },
    ]},
    { label: { tr: "yardımcılar", en: "utilities" }, methods: [
      { name: "Math.max(...arr)", desc: { tr: "Max değer (küçük arr için)", en: "Max value (for small arrays)" }, complexity: "O(n)", snippet: "Math.max(...[3,1,7,2]); // 7\n// ⚠️ Büyük array'de stack overflow!\n// Yerine: arr.reduce((a,b)=>Math.max(a,b))" },
      { name: "Math.min(...arr)", desc: { tr: "Min değer", en: "Min value" }, complexity: "O(n)" },
      { name: "arr.length = 0", desc: { tr: "Array'i hızlıca temizle", en: "Clear array quickly" }, complexity: "O(1)" },
      { name: "[a, b] = [b, a]", desc: { tr: "Destructuring ile swap", en: "Swap with destructuring" }, complexity: "O(1)", snippet: "let a=1, b=2;\n[a, b] = [b, a]; // a=2, b=1\n// temp variable'a gerek yok!" },
      { name: "new Array(n).fill(0)", desc: { tr: "n elemanlı sıfır array", en: "n-element zero array" }, complexity: "O(n)" },
      { name: "Array.isArray(x)", desc: { tr: "Array mi kontrol", en: "Check if array" }, complexity: "O(1)" },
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
    text: { tr: "Bir array verildi, nums[i] i. günün fiyatı. Tek alım-satım yapabilirsin. Maksimum karı bul. Kâr yoksa 0 döndür.", en: "Given an array where nums[i] is the price on day i. You can make one buy-sell transaction. Find the maximum profit. Return 0 if no profit." },
    example: { tr: `Input:  prices = [7, 1, 5, 3, 6, 4]\nOutput: 5   // 1'de al, 6'da sat`, en: `Input:  prices = [7, 1, 5, 3, 6, 4]\nOutput: 5   // Buy at 1, sell at 6` },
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
};
