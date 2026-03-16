export default {
  id: "prefixsum", label: "Prefix Sum", tag: { tr: "aralık sorgusu O(1)", en: "range query O(1)" }, icon: "∫",
  intro: { tr: `Prefix Sum (önek toplamı), dizi üzerindeki aralık sorgularını O(n) hesaptan O(1)'e indirir. Tek seferlik O(n) preprocessing yaparsın, sonra her range query O(1).

<b>Temel fikir:</b> <code>prefix[i] = arr[0] + arr[1] + ... + arr[i-1]</code>. Sonra <code>sum(l, r) = prefix[r+1] - prefix[l]</code>.

<b>Subarray Sum Equals K:</b> LeetCode'un en sık görülen prefix sum sorusu. <code>prefix[j] - prefix[i] = k</code> ise subarray [i..j-1] toplamı k'dır. HashMap ile her prefix sum'ı kaydedip complement arar → O(n).

<b>2D Prefix Sum:</b> Matrix üzerinde dikdörtgen alan sorgularını O(1)'e indirir. <code>prefix[r][c] = grid[r][c] + prefix[r-1][c] + prefix[r][c-1] - prefix[r-1][c-1]</code>.

<b>Difference Array:</b> Aralık güncelleme problemleri için. [l, r] aralığına val ekle → diff[l]+=val, diff[r+1]-=val, sonra prefix sum al.`,
  en: `Prefix Sum reduces range queries on arrays from O(n) to O(1). One-time O(n) preprocessing, then each range query is O(1).

<b>Core idea:</b> <code>prefix[i] = arr[0] + arr[1] + ... + arr[i-1]</code>. Then <code>sum(l, r) = prefix[r+1] - prefix[l]</code>.

<b>Subarray Sum Equals K:</b> LeetCode's most common prefix sum problem. If <code>prefix[j] - prefix[i] = k</code>, subarray [i..j-1] sums to k. Store each prefix sum in a HashMap and search for complement → O(n).

<b>2D Prefix Sum:</b> Reduces rectangle area queries on matrices to O(1). <code>prefix[r][c] = grid[r][c] + prefix[r-1][c] + prefix[r][c-1] - prefix[r-1][c-1]</code>.

<b>Difference Array:</b> For range update problems. Add val to range [l, r] → diff[l]+=val, diff[r+1]-=val, then take prefix sum.`
  },
  groups: [
    { label: { tr: "1B önek toplamı", en: "1D prefix sum" }, methods: [
      { name: "prefix[0] = 0, prefix[i] = prefix[i-1] + arr[i-1]", desc: { tr: "Klasik prefix array inşası", en: "Classic prefix array construction" }, complexity: "O(n)", snippet: "const prefix = new Array(arr.length + 1).fill(0);\nfor (let i = 0; i < arr.length; i++) {\n  prefix[i+1] = prefix[i] + arr[i];\n}\n// prefix[0] = 0 (boş prefix için)" },
      { name: "sum(l, r) = prefix[r+1] - prefix[l]", desc: { tr: "Aralık toplamı O(1)", en: "Range sum O(1)" }, complexity: "O(1)", snippet: "// [l, r] dahil aralık toplamı:\nconst rangeSum = prefix[r + 1] - prefix[l];\n// Örnek: arr=[1,2,3,4,5]\n// sum(1,3) = prefix[4]-prefix[1] = 10-1 = 9 ✓" },
      { name: "subarray sum = k (hashmap)", desc: { tr: "prefix[j]-prefix[i]=k → O(n)", en: "prefix[j]-prefix[i]=k → O(n)" }, complexity: "O(n)", snippet: "// Kaç subarray toplamı k'ya eşit?\nconst map = new Map([[0, 1]]); // prefix 0 bir kez görüldü\nlet sum = 0, count = 0;\nfor (const n of nums) {\n  sum += n;\n  count += map.get(sum - k) ?? 0;\n  map.set(sum, (map.get(sum) ?? 0) + 1);\n}\nreturn count;" },
      { name: "max subarray sum (Kadane alternatifi)", desc: { tr: "Prefix ile max range bul", en: "Find max range with prefix" }, complexity: "O(n)" },
      { name: "even/odd prefix", desc: { tr: "Parity prefix — XOR veya mod 2", en: "Parity prefix — XOR or mod 2" }, complexity: "O(n)", snippet: "// Çift toplam subarray sayısı:\n// prefix[i] % 2 aynıysa aralarındaki toplam çift\nconst cnt = [1, 0]; // cnt[0]=çift prefix sayısı\nlet sum = 0;\nfor (const n of nums) {\n  sum = (sum + n) % 2;\n  result += cnt[sum];\n  cnt[sum]++;\n}" },
    ]},
    { label: { tr: "2B önek toplamı", en: "2D prefix sum" }, methods: [
      { name: "prefix[r][c] = grid + up + left - diagonal", desc: { tr: "2D prefix inşası", en: "2D prefix construction" }, complexity: "O(mn)", snippet: "const P = Array.from({length: m+1}, () => new Array(n+1).fill(0));\nfor (let r = 1; r <= m; r++)\n  for (let c = 1; c <= n; c++)\n    P[r][c] = grid[r-1][c-1] + P[r-1][c] + P[r][c-1] - P[r-1][c-1];" },
      { name: "rect(r1,c1,r2,c2) query", desc: { tr: "Dikdörtgen alan toplamı O(1)", en: "Rectangle area sum O(1)" }, complexity: "O(1)", snippet: "// (r1,c1) sol üst, (r2,c2) sağ alt (0-indexed)\nfunction query(P, r1, c1, r2, c2) {\n  return P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1];\n}" },
    ]},
    { label: { tr: "fark dizisi", en: "difference array" }, methods: [
      { name: "diff[l] += val; diff[r+1] -= val", desc: { tr: "Aralık güncelleme O(1)", en: "Range update O(1)" }, complexity: "O(1)", snippet: "// n boyutlu dizide birden fazla aralık güncellemesi:\nconst diff = new Array(n + 1).fill(0);\n// [l, r] aralığına val ekle:\ndiff[l] += val;\ndiff[r + 1] -= val;" },
      { name: "prefix(diff) → final array", desc: { tr: "Tüm güncellemelerden sonra O(n) uygula", en: "Apply O(n) after all updates" }, complexity: "O(n)", snippet: "// Tüm güncellemeler yapıldıktan sonra:\nconst result = [...diff];\nfor (let i = 1; i < result.length; i++)\n  result[i] += result[i-1];\n// result[i] = i. elemanın final değeri" },
    ]},
    { label: { tr: "desen ipuçları", en: "pattern tips" }, methods: [
      { name: "\"subarray sum = k\" → prefix + hashmap", desc: { tr: "Klasik combo", en: "Classic combo" }, complexity: "O(n)" },
      { name: "\"range sum query\"  → prefix array", desc: { tr: "Preprocessing yap, O(1) query", en: "Preprocess, O(1) query" }, complexity: "O(1) query" },
      { name: "\"aralık güncelleme, son değer\" → difference array", desc: { tr: "Güncelleme O(1), sonuç O(n)", en: "Update O(1), result O(n)" }, complexity: "O(n)" },
      { name: "\"2D dikdörtgen\" → 2D prefix", desc: { tr: "Matrix sum query O(1)", en: "Matrix sum query O(1)" }, complexity: "O(1) query" },
      { name: "map.set(0, 1) ile başla", desc: { tr: "Boş prefix (index 0 öncesi) için şart!", en: "Required for empty prefix (before index 0)!" }, complexity: "" },
    ]},
  ],
  code: `// Subarray Sum Equals K — prefix sum + hashmap
function subarraySum(nums, k) {
  const map = new Map([[0, 1]]); // prefix 0 başlangıçta 1 kez var
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    // sum - k daha önce görüldüyse, aralarındaki fark k'dır
    count += map.get(sum - k) ?? 0;
    map.set(sum, (map.get(sum) ?? 0) + 1);
  }
  return count;
}
// Time: O(n)  Space: O(n)

// Range Sum Query (immutable)
class NumArray {
  constructor(nums) {
    this.p = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++)
      this.p[i+1] = this.p[i] + nums[i];
  }
  sumRange(l, r) {
    return this.p[r+1] - this.p[l];
  }
}`,
  question: {
    title: "Product of Array Except Self",
    difficulty: "medium",
    text: { tr: "Her eleman için kendisi hariç tüm elemanların çarpımını döndür. O(n), bölme kullanma.", en: "Return the product of all elements except self for each element. O(n), no division." },
    example: { tr: `Girdi:  [1, 2, 3, 4]\nÇıktı: [24, 12, 8, 6]`, en: `Input:  [1, 2, 3, 4]\nOutput: [24, 12, 8, 6]` },
    hint: "prefix çarpım + suffix çarpım. output[i] = leftProduct[i] * rightProduct[i]",
    solution: `function productExceptSelf(nums) {
  const n = nums.length;
  const out = new Array(n).fill(1);
  // Sol prefix çarpım
  let left = 1;
  for (let i = 0; i < n; i++) {
    out[i] = left;
    left *= nums[i];
  }
  // Sağ suffix çarpım (ayrı array'e gerek yok)
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    out[i] *= right;
    right *= nums[i];
  }
  return out;
}
// Time: O(n)  Space: O(1) extra`
  }
};
