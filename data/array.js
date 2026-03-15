export default {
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
};
