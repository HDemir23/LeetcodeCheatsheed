export default {
  id: "slidingwindow",
  label: "Sliding Window",
  tag: {
    tr: "subarray / substring",
    en: "subarray / substring"
  },
  icon: "◫",
  intro: {
    tr: `Sliding Window, subarray veya substring problemlerinin %80'ini çözen bir tekniktir. İki pointer (left, right) bir "pencere" oluşturur ve bu pencere koşula göre genişler veya daralır.

<b>Ne zaman kullanılır?</b> "En uzun/kısa subarray/substring bul ki X koşulunu sağlasın" şeklindeki tüm sorular.

<b>Fixed vs Variable:</b>
• <b>Fixed window:</b> Pencere boyutu sabit (k). Kayarken sağdan ekle, soldan çıkar. "K elemanlı alt dizinin max toplamı" gibi sorular.
• <b>Variable window:</b> Pencere boyutu değişken. Right her zaman ilerler, koşul bozulunca left ilerler. "Tekrar olmadan en uzun substring" gibi sorular.

<b>Template (variable window):</b>
1. right pointer'ı bir ilerlet, pencereye ekle
2. while (pencere geçersiz) → left'i ilerlet, pencereden çıkar
3. Geçerli pencerede cevabı güncelle

<b>Ölümcül tuzak:</b> "Exactly K" sorusu gelirse → atMost(k) - atMost(k-1) trick'i kullan.`,
    en: `Sliding Window is a technique that solves 80% of subarray or substring problems. Two pointers (left, right) form a "window" that expands or shrinks based on conditions.

<b>When to use?</b> All questions of the form "Find the longest/shortest subarray/substring that satisfies condition X."

<b>Fixed vs Variable:</b>
• <b>Fixed window:</b> Window size is fixed (k). Add from right, remove from left while sliding. Questions like "max sum of K elements subarray."
• <b>Variable window:</b> Window size is variable. Right always moves forward, left moves when condition is violated. Questions like "longest substring without repetition."

<b>Template (variable window):</b>
1. Move right pointer forward, add to window
2. while (window invalid) → move left forward, remove from window
3. Update answer with valid window

<b>Deadly trap:</b> If "Exactly K" question appears → use atMost(k) - atMost(k-1) trick.`
  },
  groups: [
    {
      label: {
        tr: "sabit pencere (fixed)",
        en: "fixed window"
      },
      methods: [
        { name: "window = sum of first k", desc: { tr: "İlk k elemanı hesapla", en: "Calculate first k elements" }, complexity: "O(k)", snippet: "// Fixed window sum\nlet sum = 0;\nfor (let i = 0; i < k; i++) sum += arr[i];\nlet max = sum;\nfor (let i = k; i < arr.length; i++) {\n  sum += arr[i] - arr[i-k];\n  max = Math.max(max, sum);\n}" },
        { name: "window += arr[r] - arr[r-k]", desc: { tr: "Kaydırırken ekle-çıkar", en: "Add-subtract while sliding" }, complexity: "O(1)" },
        { name: "r - l + 1 === k", desc: { tr: "Pencere boyutu kontrolü", en: "Window size check" }, complexity: "O(1)" },
        { name: "max/min of window", desc: { tr: "Her pozisyonda güncelle", en: "Update at each position" }, complexity: "O(1)" },
      ]
    },
    {
      label: {
        tr: "değişken pencere (variable)",
        en: "variable window"
      },
      methods: [
        { name: "l=0, r=0", desc: { tr: "İki pointer başlat", en: "Initialize two pointers" }, complexity: "" },
        { name: "r++ (expand)", desc: { tr: "Sağ ucu genişlet — her iterasyon", en: "Expand right edge — every iteration" }, complexity: "O(1)" },
        { name: "while(invalid) l++", desc: { tr: "Koşul bozulunca sol daralt", en: "Shrink left when condition breaks" }, complexity: "O(1) amortized" },
        { name: "r - l + 1", desc: { tr: "Mevcut pencere boyutu", en: "Current window size" }, complexity: "O(1)" },
        { name: "max = Math.max(max, r-l+1)", desc: { tr: "Maksimum pencere güncelle", en: "Update maximum window" }, complexity: "O(1)" },
        { name: "freq map + have/need", desc: { tr: "Karakter sayacı ile geçerlilik", en: "Validity with character counter" }, complexity: "O(1)" },
        { name: "distinct count", desc: { tr: "Set veya counter ile unique sayısı", en: "Unique count with Set or counter" }, complexity: "O(1)" },
      ]
    },
    {
      label: {
        tr: "pattern ipuçları",
        en: "pattern tips"
      },
      methods: [
        { name: "\"en uzun/büyük\"", desc: { tr: "Genellikle max window size", en: "Usually max window size" }, complexity: "" },
        { name: "\"en kısa/küçük\"", desc: { tr: "Min window — koşul sağlanınca küçült", en: "Min window — shrink when condition met" }, complexity: "" },
        { name: "\"k farklı eleman\"", desc: { tr: "Distinct count ile window kontrolü", en: "Window control with distinct count" }, complexity: "" },
        { name: "\"tüm karakterleri içeren\"", desc: { tr: "have === need pattern", en: "have === need pattern" }, complexity: "" },
        { name: "\"subarray sum = k\"", desc: { tr: "prefix sum + hashmap combo", en: "prefix sum + hashmap combo" }, complexity: "O(n)" },
        { name: "\"at most k\"", desc: { tr: "at_most(k) - at_most(k-1) trick", en: "at_most(k) - at_most(k-1) trick" }, complexity: "O(n)" },
      ]
    },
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
    text: {
      tr: "Tekrar eden karakter olmayan en uzun substring'in uzunluğunu bul.",
      en: "Find the length of the longest substring without repeating characters."
    },
    example: {
      tr: `Input:  "abcabcbb"\nOutput: 3   // "abc"\n\nInput:  "pwwkew"\nOutput: 3   // "wke"`,
      en: `Input:  "abcabcbb"\nOutput: 3   // "abc"\n\nInput:  "pwwkew"\nOutput: 3   // "wke"`
    },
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
};
