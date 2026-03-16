export default {
  id: "dp", label: "Dynamic Prog.", tag: { tr: "optimal substructure", en: "optimal substructure" }, icon: "◧",
  intro: { tr: `Dynamic Programming (DP), LeetCode'un "boss fight"ıdır. Korkulan ama aslında sistematik olan bir tekniktir. Temelinde: "Büyük problemi küçük parçalara böl, her parçayı bir kez çöz, sonucu sakla."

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
  en: `Dynamic Programming (DP) is LeetCode's "boss fight." It's feared but actually a systematic technique. The core principle: "Break the big problem into smaller pieces, solve each piece once, store the result."

<b>Is it DP? 2 conditions:</b>
1. <b>Optimal substructure:</b> The optimal solution to the big problem consists of optimal solutions to subproblems.
2. <b>Overlapping subproblems:</b> The same subproblems are solved repeatedly (like fibonacci).

<b>5-step DP recipe:</b>
1. Clearly define what dp[i] means (the hardest step!)
2. Transition: How do you calculate dp[i] from previous values?
3. Base case: Set initial values like dp[0], dp[1]
4. Choose the direction to fill (left to right, right to left, diagonal)
5. Space optimize: If only the last 1-2 values suffice, reduce to O(1) space

<b>Top-down (memoization) vs Bottom-up (tabulation):</b>
• Top-down: Recursive + cache. Easy to think through, stack overflow risk.
• Bottom-up: Iterative loop + table. Faster, space optimizable.

<b>Tip:</b> "Find maximum/minimum X", "how many different ways", "is it possible?" questions are DP signals.` },
  groups: [
    { label: { tr: "düşünce süreci", en: "thought process" }, methods: [
      { name: "1. state tanımla", desc: { tr: "dp[i] tam olarak ne anlama gelir?", en: "What exactly does dp[i] mean?" }, complexity: "" },
      { name: "2. transition yaz", desc: { tr: "dp[i]'yi öncekilerden nasıl türetirim?", en: "How do I derive dp[i] from previous values?" }, complexity: "" },
      { name: "3. base case belirle", desc: { tr: "dp[0], dp[1] gibi başlangıçlar", en: "Initial values like dp[0], dp[1]" }, complexity: "" },
      { name: "4. sıra/yön seç", desc: { tr: "Hangi yönde dolduracağım?", en: "Which direction should I fill?" }, complexity: "" },
      { name: "5. space optimize et", desc: { tr: "Sadece son 1-2 row/col yetiyorsa", en: "If only the last 1-2 rows/cols suffice" }, complexity: "" },
    ]},
    { label: { tr: "1D DP pattern'leri", en: "1D DP patterns" }, methods: [
      { name: "fibonacci / climbing stairs", desc: { tr: "dp[i] = dp[i-1] + dp[i-2]", en: "dp[i] = dp[i-1] + dp[i-2]" }, complexity: "O(n)", snippet: "function climbStairs(n) {\n  let a = 1, b = 1;\n  for (let i = 2; i <= n; i++)\n    [a, b] = [b, a + b];\n  return b;\n}\n// O(n) time, O(1) space!" },
      { name: "house robber", desc: { tr: "dp[i] = max(dp[i-1], dp[i-2]+nums[i])", en: "dp[i] = max(dp[i-1], dp[i-2]+nums[i])" }, complexity: "O(n)" },
      { name: "max subarray (Kadane)", desc: { tr: "dp[i] = max(nums[i], dp[i-1]+nums[i])", en: "dp[i] = max(nums[i], dp[i-1]+nums[i])" }, complexity: "O(n)", snippet: "function maxSubArray(nums) {\n  let cur = nums[0], max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]);\n    max = Math.max(max, cur);\n  }\n  return max;\n}" },
      { name: "coin change", desc: { tr: "dp[i] = min(dp[i-c]+1) for each coin c", en: "dp[i] = min(dp[i-c]+1) for each coin c" }, complexity: "O(n*m)" },
      { name: "word break", desc: { tr: "dp[i] = any dp[j] && word(j,i)", en: "dp[i] = any dp[j] && word(j,i)" }, complexity: "O(n²)" },
      { name: "decode ways", desc: { tr: "dp[i] = dp[i-1] + dp[i-2] (koşullu)", en: "dp[i] = dp[i-1] + dp[i-2] (conditional)" }, complexity: "O(n)" },
      { name: "jump game", desc: { tr: "i <= maxReach'i track et", en: "Track if i <= maxReach" }, complexity: "O(n)" },
    ]},
    { label: { tr: "2D DP pattern'leri", en: "2D DP patterns" }, methods: [
      { name: "longest common subsequence", desc: { tr: "dp[i][j] = LCS(s1[:i], s2[:j])", en: "dp[i][j] = LCS(s1[:i], s2[:j])" }, complexity: "O(mn)" },
      { name: "edit distance", desc: { tr: "dp[i][j] = min edits to transform", en: "dp[i][j] = min edits to transform" }, complexity: "O(mn)" },
      { name: "0/1 knapsack", desc: { tr: "dp[i][w] = max val, weight<=w, i items", en: "dp[i][w] = max val, weight<=w, i items" }, complexity: "O(nW)" },
      { name: "unique paths", desc: { tr: "dp[i][j] = dp[i-1][j] + dp[i][j-1]", en: "dp[i][j] = dp[i-1][j] + dp[i][j-1]" }, complexity: "O(mn)" },
      { name: "min path sum", desc: { tr: "dp[i][j] = grid[i][j] + min(up, left)", en: "dp[i][j] = grid[i][j] + min(up, left)" }, complexity: "O(mn)" },
      { name: "longest increasing subsequence", desc: { tr: "dp[i] = max(dp[j]+1) for j<i", en: "dp[i] = max(dp[j]+1) for j<i" }, complexity: "O(n²)" },
      { name: "palindromic substrings", desc: { tr: "dp[i][j] = s[i]==s[j] && dp[i+1][j-1]", en: "dp[i][j] = s[i]==s[j] && dp[i+1][j-1]" }, complexity: "O(n²)" },
    ]},
    { label: { tr: "optimizasyon teknikleri", en: "optimization techniques" }, methods: [
      { name: "memoization (top-down)", desc: { tr: "Map/array ile recursive cache", en: "Recursive cache with Map/array" }, complexity: "O(states)" },
      { name: "tabulation (bottom-up)", desc: { tr: "Loop ile tablo doldur", en: "Fill table with loop" }, complexity: "O(states)" },
      { name: "rolling array", desc: { tr: "2D'yi 2 row'a indir", en: "Reduce 2D to 2 rows" }, complexity: "O(n) space" },
      { name: "1D reduction", desc: { tr: "Knapsack'i 1D array ile yap", en: "Do Knapsack with 1D array" }, complexity: "O(W) space" },
      { name: "binary search + DP", desc: { tr: "LIS'i O(n log n)'e indir", en: "Reduce LIS to O(n log n)" }, complexity: "O(n log n)" },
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
    text: { tr: "Bitişik iki evi soyamazsın. Çalabileceğin maksimum parayı döndür.", en: "You cannot rob two adjacent houses. Return the maximum amount you can steal." },
    example: { tr: `Input:  [2, 7, 9, 3, 1]\nOutput: 12   // 2 + 9 + 1\n\nInput:  [1, 2, 3, 1]\nOutput: 4    // 1 + 3`, en: `Input:  [2, 7, 9, 3, 1]\nOutput: 12   // 2 + 9 + 1\n\nInput:  [1, 2, 3, 1]\nOutput: 4    // 1 + 3` },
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
};
