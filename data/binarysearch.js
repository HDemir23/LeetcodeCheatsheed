export default {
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
};
