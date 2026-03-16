export default {
  id: "binarysearch", label: "Binary Search", tag: { tr: "O(log n)", en: "O(log n)" }, icon: "◔",
  intro: { tr: `Binary Search sadece sorted array'de arama değil — "answer space üstünde arama" olarak düşün. Cevabın bir aralıkta olduğunu biliyorsan ve bir koşulun monotonic olduğunu gösterirsen, binary search uygulayabilirsin.

<b>Ne zaman kullanılır?</b> Sorted array, rotated array, "minimum/maximum X değerini bul" tipi optimizasyon soruları, sqrt hesaplama.

<b>Template seçimi:</b>
• <b>while (lo <= hi)</b>: Exact match arama. Her iterasyonda lo veya hi mutlaka kayar. Bulamazsan döngüden çıkarsın.
• <b>while (lo < hi)</b>: Boundary arama (leftmost/rightmost). hi = mid yapılır (mid'i sağ sınır olarak bırakır). Lo == hi olunca cevap bulunur.

<b>Kritik hata:</b> mid = (lo + hi) / 2 integer overflow yapabilir. Güvenli: mid = lo + ((hi - lo) >> 1).

<b>"Search on answer" ipucu:</b> "Minimum hızı/kapasiteyi bul ki X koşulu sağlansın" → answer space binary search.`,
en: `Binary Search is not just searching in a sorted array — think of it as "searching on answer space". If you know the answer lies within a range and can show a condition is monotonic, you can apply binary search.

<b>When to use?</b> Sorted array, rotated array, "find minimum/maximum X" type optimization problems, sqrt calculation.

<b>Template choice:</b>
• <b>while (lo <= hi)</b>: Exact match search. In each iteration, lo or hi must move. If not found, you exit the loop.
• <b>while (lo < hi)</b>: Boundary search (leftmost/rightmost). hi = mid is used (keeps mid as right boundary). Answer found when lo == hi.

<b>Critical mistake:</b> mid = (lo + hi) / 2 can cause integer overflow. Safe: mid = lo + ((hi - lo) >> 1).

<b>"Search on answer" hint:</b> "Find minimum speed/capacity such that condition X is satisfied" → answer space binary search.` },
  groups: [
    { label: { tr: "temel template", en: "basic template" }, methods: [
      { name: "lo=0, hi=n-1", desc: { tr: "Klasik başlangıç sınırları", en: "Classic starting boundaries" }, complexity: "" },
      { name: "mid = lo+(hi-lo>>1)", desc: { tr: "Overflow-safe mid hesabı", en: "Overflow-safe mid calculation" }, complexity: "O(1)", snippet: "// ⚠️ (lo+hi)/2 büyük sayılarda taşar\n// ✅ Güvenli yol:\nconst mid = lo + ((hi - lo) >> 1);" },
      { name: "while (lo <= hi)", desc: { tr: "Exact match arama", en: "Exact match search" }, complexity: "O(log n)" },
      { name: "while (lo < hi)", desc: { tr: "Boundary / leftmost arama", en: "Boundary / leftmost search" }, complexity: "O(log n)" },
      { name: "lo = mid + 1", desc: { tr: "Sağ yarıya geç", en: "Move to right half" }, complexity: "" },
      { name: "hi = mid - 1", desc: { tr: "Sol yarıya geç", en: "Move to left half" }, complexity: "" },
      { name: "hi = mid", desc: { tr: "Boundary search'te sol sınırı daralt", en: "Narrow left boundary in boundary search" }, complexity: "" },
      { name: "return lo", desc: { tr: "Boundary search sonucu", en: "Boundary search result" }, complexity: "" },
    ]},
    { label: { tr: "varyantlar", en: "variants" }, methods: [
      { name: "lower bound", desc: { tr: "x'in ilk geçtiği yer (leftmost)", en: "First occurrence of x (leftmost)" }, complexity: "O(log n)" },
      { name: "upper bound", desc: { tr: "x'den büyük ilk yer (rightmost+1)", en: "First position greater than x (rightmost+1)" }, complexity: "O(log n)" },
      { name: "rotated array", desc: { tr: "Döndürülmüş sorted array'de search", en: "Search in rotated sorted array" }, complexity: "O(log n)" },
      { name: "2D matrix search", desc: { tr: "Satır+sütun binary search", en: "Row+column binary search" }, complexity: "O(log mn)" },
      { name: "search on answer", desc: { tr: "Değer değil koşul üstünde ara", en: "Search on condition, not value" }, complexity: "O(log n * f)" },
      { name: "peak element", desc: { tr: "nums[i]>neighbours olan i bul", en: "Find i where nums[i]>neighbours" }, complexity: "O(log n)" },
      { name: "first/last position", desc: { tr: "Tekrarlı arrayde sınır bul", en: "Find boundary in array with duplicates" }, complexity: "O(log n)" },
      { name: "floating point BS", desc: { tr: "Sayısal cevap için epsilon kullan", en: "Use epsilon for numerical answer" }, complexity: "O(log(1/ε))" },
    ]},
    { label: { tr: "uygulama alanları", en: "applications" }, methods: [
      { name: "koko eating speed", desc: { tr: "Minimum hız bul (answer space)", en: "Find minimum speed (answer space)" }, complexity: "O(n log m)" },
      { name: "capacity to ship", desc: { tr: "Minimum kapasite (answer space)", en: "Minimum capacity (answer space)" }, complexity: "O(n log m)" },
      { name: "split array largest sum", desc: { tr: "Max minimize et", en: "Minimize the maximum" }, complexity: "O(n log m)" },
      { name: "sqrt(x)", desc: { tr: "Integer square root", en: "Integer square root" }, complexity: "O(log n)" },
      { name: "guess number higher/lower", desc: { tr: "Classic binary search game", en: "Classic binary search game" }, complexity: "O(log n)" },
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
    text: { tr: "Sıralı array bir pivot noktasından döndürüldü. Hedef elemanın indexini bul, yoksa -1. O(log n) çözüm gerekli.", en: "A sorted array was rotated at a pivot point. Find the target element's index, return -1 if not found. O(log n) solution required." },
    example: { tr: `Input:  [4,5,6,7,0,1,2], target=0\nOutput: 4\n\nInput:  [4,5,6,7,0,1,2], target=3\nOutput: -1`, en: `Input:  [4,5,6,7,0,1,2], target=0\nOutput: 4\n\nInput:  [4,5,6,7,0,1,2], target=3\nOutput: -1` },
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
};
