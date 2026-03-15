export default {
  id: "backtracking", label: "Backtracking", tag: "explore & undo", icon: "↩",
  intro: `Backtracking, olası tüm çözümleri sistematik olarak keşfeden bir arama tekniğidir. "Seç → Keşfet → Geri al" döngüsüyle çalışır.

<b>Şablon:</b> <code>function bt(state, choices) { if done: save; for choice of choices: pick → bt(next) → unpick }</code>

<b>Subsets vs Permutations vs Combinations:</b>
• <b>Subsets</b>: Her eleman alınır ya da alınmaz. Sıra önemli değil, <code>start</code> index ile ilerlenir.
• <b>Permutations</b>: Sıra önemli, tüm elemanlar kullanılır. <code>used</code> boolean array ile takip.
• <b>Combinations</b>: Sıra önemli değil, k eleman seç. <code>start</code> index ile tekrarsız ilerlenir.

<b>Pruning (budama):</b> Gereksiz dalları erkenden kes. "Kalan eleman sayısı yetmiyorsa dur", "toplam fazla geçtiyse dur" gibi koşullar performansı dramatik artırır.

<b>Duplicate handling:</b> Input'ta duplicate varsa önce sort, sonra <code>if (i > start && nums[i] === nums[i-1]) continue</code> ile aynı seviyede aynı değeri atla.`,
  groups: [
    { label: "recursion temelleri", methods: [
      { name: "base case (dur koşulu)", desc: "Recursion derinliği sınırı veya hedef", complexity: "", snippet: "function dfs(idx, path) {\n  // BASE CASE — her zaman önce yaz!\n  if (idx === nums.length) {\n    result.push([...path]);\n    return;\n  }\n  // recursive case...\n}" },
      { name: "call stack depth", desc: "JS default ~10k frame — derin recursion → stack overflow", complexity: "", snippet: "// Çok derin recursion → iterative + explicit stack\n// Backtracking genellikle O(n) derinlik → safe" },
      { name: "[...path] ile snapshot", desc: "Reference kopyası değil, değer kopyası kaydet", complexity: "", snippet: "// ❌ YANLIŞ — referans kaydedilir, sonra değişir:\nresult.push(path);\n\n// ✅ DOĞRU — anlık kopya:\nresult.push([...path]);\nresult.push(path.slice());" },
    ]},
    { label: "backtracking şablonu", methods: [
      { name: "seç → keşfet → geri al", desc: "Choose → Explore → Unchoose", complexity: "", snippet: "function backtrack(start, path) {\n  if (isComplete(path)) {\n    result.push([...path]); // snapshot!\n    return;\n  }\n  for (let i = start; i < choices.length; i++) {\n    path.push(choices[i]);   // SEÇ\n    backtrack(i + 1, path);  // KEŞFET\n    path.pop();              // GERİ AL\n  }\n}" },
      { name: "subsets (start ile)", desc: "Her indeksten başla, tekrar yok", complexity: "O(2^n)", snippet: "function subsets(nums) {\n  const res = [[]];\n  function bt(start, path) {\n    for (let i = start; i < nums.length; i++) {\n      path.push(nums[i]);\n      res.push([...path]);\n      bt(i + 1, path);\n      path.pop();\n    }\n  }\n  bt(0, []);\n  return res;\n}" },
      { name: "permutations (used array)", desc: "Tüm sıralamalar — used ile takip", complexity: "O(n! * n)", snippet: "function permute(nums) {\n  const res = [], used = new Array(nums.length).fill(false);\n  function bt(path) {\n    if (path.length === nums.length) { res.push([...path]); return; }\n    for (let i = 0; i < nums.length; i++) {\n      if (used[i]) continue;\n      used[i] = true;\n      path.push(nums[i]);\n      bt(path);\n      path.pop();\n      used[i] = false;\n    }\n  }\n  bt([]);\n  return res;\n}" },
      { name: "combinations (k eleman seç)", desc: "Exactly k eleman, sırasız", complexity: "O(C(n,k) * k)", snippet: "function combine(n, k) {\n  const res = [];\n  function bt(start, path) {\n    if (path.length === k) { res.push([...path]); return; }\n    // Pruning: kalan yetmiyorsa dur\n    for (let i = start; i <= n - (k - path.length) + 1; i++) {\n      path.push(i);\n      bt(i + 1, path);\n      path.pop();\n    }\n  }\n  bt(1, []);\n  return res;\n}" },
    ]},
    { label: "pruning teknikleri", methods: [
      { name: "kalan eleman yetmiyorsa dur", desc: "n - i + 1 < k - path.length", complexity: "", snippet: "// Combinations'da erken dur:\nfor (let i = start; i <= n - (k - path.length) + 1; i++)" },
      { name: "toplam fazlaysa dur", desc: "Combination Sum'da sum > target → break", complexity: "", snippet: "// Sorted input + sum aşıldıysa geri dön:\nif (remaining < 0) return;\nfor (let i = start; i < candidates.length; i++) {\n  if (candidates[i] > remaining) break; // sorted → hepsi büyük\n  path.push(candidates[i]);\n  bt(i, remaining - candidates[i]);\n  path.pop();\n}" },
      { name: "duplicate skip", desc: "Sort + same level duplicate atla", complexity: "", snippet: "nums.sort((a,b) => a-b); // önce sırala\nfor (let i = start; i < nums.length; i++) {\n  // Aynı seviyede aynı değeri atlıyoruz:\n  if (i > start && nums[i] === nums[i-1]) continue;\n  // ...\n}" },
      { name: "visited set / boolean array", desc: "Aynı elemanı iki kez alma", complexity: "" },
    ]},
    { label: "klasik problemler", methods: [
      { name: "Word Search (grid DFS)", desc: "4 yön DFS + visited işaretleme", complexity: "O(4^(mn))" },
      { name: "N-Queens", desc: "Satır satır kraliçe koy, çakışma kontrol", complexity: "O(n!)" },
      { name: "Sudoku Solver", desc: "Boş hücre bul, 1-9 dene, geri al", complexity: "O(9^(boş))" },
      { name: "Palindrome Partitioning", desc: "Her prefix palindrome mu? recursion", complexity: "O(n * 2^n)" },
      { name: "Letter Combinations (Phone)", desc: "Tuş → harfler, kombinasyon", complexity: "O(4^n)" },
    ]},
  ],
  code: `// Combination Sum — pruning ile backtracking
// Aynı sayıyı tekrar kullanabilirsin (i değil i+1 değil)
function combinationSum(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [];
  function bt(start, remaining, path) {
    if (remaining === 0) { res.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remaining) break; // pruning — sorted
      path.push(candidates[i]);
      bt(i, remaining - candidates[i], path); // i (aynı eleman tekrar ok)
      path.pop();
    }
  }
  bt(0, target, []);
  return res;
}`,
  question: {
    title: "Subsets II (with duplicates)",
    difficulty: "medium",
    text: "Duplicate içerebilen nums array'inin tüm unique subset'lerini döndür.",
    example: `Input:  [1, 2, 2]\nOutput: [[], [1], [1,2], [1,2,2], [2], [2,2]]`,
    hint: "sort → backtrack → aynı seviyede aynı değeri atla (i > start && nums[i]===nums[i-1])",
    solution: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const res = [[]];
  function bt(start, path) {
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i-1]) continue;
      path.push(nums[i]);
      res.push([...path]);
      bt(i + 1, path);
      path.pop();
    }
  }
  bt(0, []);
  return res;
}
// Time: O(n * 2^n)  Space: O(n)`
  }
};
