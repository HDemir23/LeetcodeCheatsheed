export default {
  id: "patterns",
  label: "Problem Patterns",
  tag: { tr: "hangi algoritmayı kullan?", en: "which algorithm to use?" },
  icon: "⊞",
  intro: {
    tr: `LeetCode sorusunu görünce hangi pattern'i kullanacağını bilmek, çözümü bulmaktan daha önemlidir. Anahtar kelimeleri tanı → pattern'i seç → implement et.

<b>Soru okuma stratejisi:</b>
1. Input/output tipine bak (array, string, tree, graph?)
2. Kısıtlamalara bak (sorted? unique? positive?)
3. Anahtar kelimeleri tanı (subarray, prefix, K elements, shortest...)
4. Örneklerle brute force düşün
5. Bottleneck'i bul → optimize et

<b>Altın kural:</b> "Bu problemi daha önce görmüş gibi hissediyorum" → doğru pattern'i aramak demektir. Pattern library'ni genişlet, ezberle.`,
    en: `Knowing which pattern to use when you see a LeetCode problem is more important than finding the solution. Recognize keywords → select pattern → implement.

<b>Problem reading strategy:</b>
1. Look at input/output type (array, string, tree, graph?)
2. Check constraints (sorted? unique? positive?)
3. Recognize keywords (subarray, prefix, K elements, shortest...)
4. Think brute force with examples
5. Find bottleneck → optimize

<b>Golden rule:</b> "I feel like I've seen this problem before" → means searching for the right pattern. Expand your pattern library, memorize it.`
  },
  groups: [
    { label: { tr: "array & string sinyalleri", en: "array & string signals" }, methods: [
      { name: "Sliding Window sinyalleri", desc: { tr: "Subarray/substring + contiguous + max/min", en: "Subarray/substring + contiguous + max/min" }, complexity: "O(n)", snippet: "// Sinyaller:\n// - 'subarray with sum/length'\n// - 'longest substring with at most K...'\n// - 'minimum window containing...'\n// - 'consecutive' veya 'contiguous'\n\n// Sorular: 3, 76, 209, 424, 567, 643, 1004\n\nlet left = 0;\nfor (let right = 0; right < n; right++) {\n  // window'a ekle\n  while (/* invalid */) left++; // shrink\n  // max/min güncelle\n}" },
      { name: "Two Pointers sinyalleri", desc: { tr: "Sorted array + pair/triplet + in-place", en: "Sorted array + pair/triplet + in-place" }, complexity: "O(n)", snippet: "// Sinyalleri:\n// - sorted array ile çalışıyorsun\n// - pair, triplet bulmak (2Sum, 3Sum)\n// - palindrome check\n// - 'in-place' silme/move\n// - linked list: cycle, middle, Nth from end\n\n// Sorular: 11, 15, 42, 125, 167, 283, 344" },
      { name: "Prefix Sum sinyalleri", desc: { tr: "Subarray sum = k, range query", en: "Subarray sum = k, range query" }, complexity: "O(n)", snippet: "// Sinyalleri:\n// - 'subarray sum equals K'\n// - 'number of subarrays with...'\n// - range sum query (repeated queries)\n// - 2D matrix sum query\n\n// Sorular: 303, 304, 523, 560, 724, 974\n\n// prefix[i] = sum(0..i-1)\n// sum(i,j) = prefix[j+1] - prefix[i]" },
      { name: "Binary Search sinyalleri", desc: { tr: "Sorted + O(log n) hedefi + monotonic function", en: "Sorted + O(log n) target + monotonic function" }, complexity: "O(log n)", snippet: "// Sinyalleri:\n// - sorted array veya rotated sorted\n// - 'find minimum in...'\n// - 'search in O(log n)'\n// - answer is monotonic (feasibility function)\n// - 'kth smallest/largest'\n\n// Sorular: 33, 34, 153, 162, 278, 374, 875" },
    ]},
    { label: { tr: "tree & graph sinyalleri", en: "tree & graph signals" }, methods: [
      { name: "DFS sinyalleri (tree)", desc: { tr: "Path, depth, existence, subtree", en: "Path, depth, existence, subtree" }, complexity: "O(n)", snippet: "// Sinyalleri:\n// - 'path' (root-to-leaf, any node)\n// - 'depth' veya 'height'\n// - 'does exist' (invert, symmetric)\n// - 'subtree' check\n// - backtracking gerekli\n\n// Sorular: 104, 112, 124, 226, 543, 572\n\n// Template:\nfunction dfs(node) {\n  if (!node) return base;\n  const left  = dfs(node.left);\n  const right = dfs(node.right);\n  return combine(left, right, node.val);\n}" },
      { name: "BFS sinyalleri (tree/graph)", desc: { tr: "Level order, shortest path, min steps", en: "Level order, shortest path, min steps" }, complexity: "O(V+E)", snippet: "// Sinyalleri:\n// - 'level by level' veya 'layer'\n// - 'shortest path' (unweighted)\n// - 'minimum steps/moves'\n// - 'closest' node\n\n// Sorular: 102, 127, 200, 286, 994, 1091\n\nconst q = [start];\nconst seen = new Set([start]);\nwhile (q.length) {\n  const size = q.length; // level size\n  for (let i = 0; i < size; i++) {\n    const node = q.shift();\n    // neighbors...\n  }\n}" },
      { name: "Union-Find sinyalleri", desc: { tr: "Connected components, cycle detection", en: "Connected components, cycle detection" }, complexity: "O(α(n))", snippet: "// Sinyalleri:\n// - 'connected components'\n// - 'number of islands' (grid)\n// - 'can reach from A to B?'\n// - 'detect cycle in undirected'\n// - 'group together'\n\n// Sorular: 128, 200, 261, 323, 547, 684, 721" },
      { name: "Topological Sort sinyalleri", desc: { tr: "Dependencies, course schedule, ordering", en: "Dependencies, course schedule, ordering" }, complexity: "O(V+E)", snippet: "// Sinyalleri:\n// - 'prerequisites'\n// - 'task dependencies'\n// - 'can finish all?'\n// - directed acyclic graph (DAG)\n\n// Sorular: 207, 210, 269, 310, 329\n\n// Kahn's algorithm (BFS):\n// in-degree 0 olan node'lardan başla" },
    ]},
    { label: { tr: "DP sinyalleri", en: "DP signals" }, methods: [
      { name: "1D DP sinyalleri", desc: { tr: "Optimal substructure + overlapping", en: "Optimal substructure + overlapping" }, complexity: "O(n)", snippet: "// Sinyalleri:\n// - 'maximum/minimum' (count, sum, length)\n// - 'number of ways'\n// - 'can you reach/achieve?'\n// - overlapping subproblems\n\n// Sorular: 70, 198, 300, 322, 377, 416\n\n// Template:\nconst dp = new Array(n).fill(0);\ndp[0] = base;\nfor (let i = 1; i < n; i++)\n  dp[i] = /* dp[i-1], dp[i-2] */" },
      { name: "2D DP sinyalleri", desc: { tr: "İki sequence, grid, knapsack", en: "Two sequences, grid, knapsack" }, complexity: "O(n*m)", snippet: "// Sinyalleri:\n// - iki string/sequence karşılaştır (LCS, edit distance)\n// - grid üzerinde path count/min cost\n// - knapsack (weights + values)\n// - 'common subsequence/substring'\n\n// Sorular: 62, 64, 72, 97, 115, 139, 1143\n\nconst dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));" },
      { name: "Interval DP sinyalleri", desc: { tr: "Subarray seç, birleştir, maliyet hesapla", en: "Select subarray, merge, calculate cost" }, complexity: "O(n³)", snippet: "// Sinyalleri:\n// - 'burst/remove element, earn score'\n// - 'merge stones/piles'\n// - 'minimum cost to cut rod'\n// - 'matrix chain multiplication'\n\n// Sorular: 312, 375, 516, 1000, 1039\n\nfor (let len = 2; len <= n; len++)\n  for (let i = 0; i + len <= n; i++) {\n    const j = i + len - 1;\n    // dp[i][j] = best for range [i,j]\n  }" },
    ]},
    { label: { tr: "diğer pattern'ler", en: "other patterns" }, methods: [
      { name: "Heap / Priority Queue sinyalleri", desc: { tr: "K en büyük/küçük, median, stream", en: "K largest/smallest, median, stream" }, complexity: "O(n log k)", snippet: "// Sinyalleri:\n// - 'K largest/smallest'\n// - 'Kth largest/smallest'\n// - 'running median'\n// - 'merge K sorted'\n// - her adımda min/max lazım\n\n// Sorular: 23, 215, 295, 347, 373, 378, 703" },
      { name: "Stack sinyalleri", desc: { tr: "Next greater/smaller, monotonic, nesting", en: "Next greater/smaller, monotonic, nesting" }, complexity: "O(n)", snippet: "// Sinyalleri:\n// - 'next greater element'\n// - 'valid parentheses' / nesting\n// - 'daily temperatures'\n// - monotonic (azalan/artan) stack\n// - calculator, evaluate expression\n\n// Sorular: 20, 42, 84, 150, 155, 496, 739" },
      { name: "Backtracking sinyalleri", desc: { tr: "All solutions, combinations, permutations", en: "All solutions, combinations, permutations" }, complexity: "O(2ⁿ) or O(n!)", snippet: "// Sinyalleri:\n// - 'all possible', 'generate all'\n// - 'find all combinations/permutations'\n// - 'word search' in grid\n// - constraint satisfaction\n\n// Sorular: 17, 39, 46, 51, 78, 79, 131\n\nfunction backtrack(choices, path, result) {\n  if (done) { result.push([...path]); return; }\n  for (const c of choices) {\n    path.push(c);\n    backtrack(remaining, path, result);\n    path.pop();\n  }\n}" },
      { name: "Greedy sinyalleri", desc: { tr: "Lokal optimal → global, interval, jump", en: "Local optimal → global, interval, jump" }, complexity: "O(n log n)", snippet: "// Sinyalleri:\n// - interval problems (meeting rooms, merge)\n// - 'minimum number of ...' (jumps, arrows)\n// - 'maximum non-overlapping'\n// - 'assign tasks optimally'\n// - exchange argument kanıtlanabilir\n\n// Sorular: 45, 55, 134, 135, 252, 253, 435, 763" },
    ]},
    { label: { tr: "hızlı karar ağacı", en: "quick decision tree" }, methods: [
      { name: "Array sorusu mu?", desc: { tr: "İlk karar dalı", en: "First decision branch" }, complexity: "", snippet: "Array sorusu?\n├─ Sorted? → Binary Search\n├─ Subarray sum/length? → Prefix Sum veya Sliding Window\n├─ Pair/triplet? → Two Pointers (sort first)\n├─ K elements? → Heap\n├─ Max/min? → Greedy veya DP\n└─ All combinations? → Backtracking" },
      { name: "Tree sorusu mu?", desc: { tr: "Tree karar dalı", en: "Tree decision branch" }, complexity: "", snippet: "Tree sorusu?\n├─ Level order? → BFS\n├─ Path/subtree? → DFS\n├─ BST? → Inorder (sorted), recursive range\n├─ Height/depth? → DFS\n└─ Serialize/deserialize? → BFS veya DFS" },
      { name: "Graph sorusu mu?", desc: { tr: "Graph karar dalı", en: "Graph decision branch" }, complexity: "", snippet: "Graph sorusu?\n├─ Shortest path (unweighted)? → BFS\n├─ Shortest path (weighted)? → Dijkstra\n├─ Connected components? → Union-Find veya DFS/BFS\n├─ Cycle? → DFS (directed) veya Union-Find (undirected)\n├─ Dependencies? → Topological Sort\n└─ All paths? → DFS + backtracking" },
    ]},
  ],
  code: `// Pattern tanıma örneği — "Subarray Sum = K"
// Sinyal: subarray + sum + equals K
// Pattern: Prefix Sum + HashMap

function subarraySum(nums, k) {
  const prefixCount = new Map([[0, 1]]); // sum → count
  let sum = 0, count = 0;

  for (const n of nums) {
    sum += n;
    // sum - k daha önce görüldü mü?
    count += prefixCount.get(sum - k) ?? 0;
    prefixCount.set(sum, (prefixCount.get(sum) ?? 0) + 1);
  }
  return count;
}
// Time: O(n)  Space: O(n)

// Pattern tanıma — "Minimum Window Substring"
// Sinyal: substring + minimum window + contains all chars
// Pattern: Sliding Window (shrinkable)

function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) ?? 0) + 1);
  let have = 0, total = need.size;
  let left = 0, res = '', minLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.has(c)) {
      need.set(c, need.get(c) - 1);
      if (need.get(c) === 0) have++;
    }
    while (have === total) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        res = s.slice(left, right + 1);
      }
      const l = s[left++];
      if (need.has(l)) {
        need.set(l, need.get(l) + 1);
        if (need.get(l) > 0) have--;
      }
    }
  }
  return res;
}`,
  question: {
    title: "Word Search (LeetCode 79)",
    difficulty: "medium",
    text: {
      tr: "2D grid'de verilen kelime var mı? Her harf bir kez kullanılabilir, dört yön.",
      en: "Is the given word in a 2D grid? Each letter can be used once, four directions."
    },
    example: {
      tr: `board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\nword = "ABCCED" → true\nword = "SEE"    → true\nword = "ABCB"   → false`,
      en: `board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\nword = "ABCCED" → true\nword = "SEE"    → true\nword = "ABCB"   → false`
    },
    hint: "Backtracking sinyali: 'find path in grid, each cell once'. DFS + visited işareti.",
    solution: `function exist(board, word) {
  const [m, n] = [board.length, board[0].length];

  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r < 0 || r >= m || c < 0 || c >= n) return false;
    if (board[r][c] !== word[i]) return false;

    const tmp = board[r][c];
    board[r][c] = '#'; // visited işareti

    const found = dfs(r+1,c,i+1) || dfs(r-1,c,i+1) ||
                  dfs(r,c+1,i+1) || dfs(r,c-1,i+1);

    board[r][c] = tmp; // geri al
    return found;
  }

  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}
// Time: O(m*n * 4^L)  Space: O(L) — L = word length`
  }
};
