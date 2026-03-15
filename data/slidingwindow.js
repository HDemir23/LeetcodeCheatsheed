export default {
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
};
