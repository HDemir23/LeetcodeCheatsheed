export default {
  id: "complexity",
  label: "Complexity Cheatsheet",
  tag: { tr: "Big O referansı", en: "Big O reference" },
  icon: "O",
  intro: { tr: `Algoritma karmaşıklığı analizi — zaman ve alan kullanımının büyüme hızı. LeetCode'da her çözümün Time ve Space complexity'sini bilmek kritik.

<b>Büyükten küçüğe sıra:</b> O(n!) > O(2ⁿ) > O(n³) > O(n²) > O(n log n) > O(n) > O(√n) > O(log n) > O(1)

<b>Kabul edilebilir sınırlar (LeetCode):</b>
• n ≤ 10: O(n!) veya O(2ⁿ) kabul
• n ≤ 20: O(2ⁿ) kabul
• n ≤ 100: O(n³) kabul
• n ≤ 1000: O(n²) kabul
• n ≤ 10⁵: O(n log n) kabul
• n ≤ 10⁶: O(n) kabul
• n ≤ 10⁸: O(log n) veya O(1) kabul`,
  en: `Algorithm complexity analysis — the growth rate of time and space usage. Knowing the Time and Space complexity of every solution is critical on LeetCode.

<b>Order from largest to smallest:</b> O(n!) > O(2ⁿ) > O(n³) > O(n²) > O(n log n) > O(n) > O(√n) > O(log n) > O(1)

<b>Acceptable limits (LeetCode):</b>
• n ≤ 10: O(n!) or O(2ⁿ) acceptable
• n ≤ 20: O(2ⁿ) acceptable
• n ≤ 100: O(n³) acceptable
• n ≤ 1000: O(n²) acceptable
• n ≤ 10⁵: O(n log n) acceptable
• n ≤ 10⁶: O(n) acceptable
• n ≤ 10⁸: O(log n) or O(1) acceptable` },
  groups: [
    { label: { tr: "veri yapısı complexity", en: "data structure complexity" }, methods: [
      { name: "Array / JS Array", desc: { tr: "Erişim O(1), arama O(n), ekleme baş O(n)", en: "Access O(1), search O(n), insert at beginning O(n)" }, complexity: "", snippet: "// Access:  arr[i]        → O(1)\n// Search:  arr.indexOf()  → O(n)\n// Push:    arr.push()     → O(1) amortized\n// Pop:     arr.pop()      → O(1)\n// Unshift: arr.unshift()  → O(n)  ⚠️\n// Shift:   arr.shift()    → O(n)  ⚠️\n// Splice:  arr.splice()   → O(n)\n// Slice:   arr.slice()    → O(k)\n// Sort:    arr.sort()     → O(n log n)" },
      { name: "HashMap / JS Map & Object", desc: { tr: "Ortalama O(1), kötü durum O(n)", en: "Average O(1), worst case O(n)" }, complexity: "", snippet: "// Map.get/set/has/delete → O(1) avg\n// Object key access       → O(1) avg\n// Object.keys/values      → O(n)\n// Map.size                → O(1)\n\n// JS Map vs Object:\n// Map: any key type, insertion order\n// Object: string/symbol keys, prototype chain" },
      { name: "Set / HashSet", desc: { tr: "Tüm operasyonlar O(1) ortalama", en: "All operations O(1) average" }, complexity: "", snippet: "// Set.add/has/delete → O(1) avg\n// Set.size            → O(1)\n// Set iteration       → O(n)" },
      { name: "Stack (array tabanlı)", desc: { tr: "Push/pop O(1)", en: "Push/pop O(1)" }, complexity: "", snippet: "// Push (arr.push)    → O(1) amortized\n// Pop  (arr.pop)     → O(1)\n// Peek (arr.at(-1))  → O(1)" },
      { name: "Queue (deque tabanlı)", desc: { tr: "shift() O(n)! Deque veya index trick kullan", en: "shift() is O(n)! Use deque or index trick" }, complexity: "", snippet: "// arr.shift()      → O(n) ⚠️ yavaş!\n// İki pointer ile: O(1) amortized\n// let head = 0;\n// dequeue: arr[head++]\n// enqueue: arr.push(val)" },
      { name: "Heap / Priority Queue", desc: { tr: "Insert/extract O(log n), peek O(1)", en: "Insert/extract O(log n), peek O(1)" }, complexity: "", snippet: "// Insert (push)    → O(log n)\n// Extract (pop)     → O(log n)\n// Peek              → O(1)\n// Build heap        → O(n) (heapify!)\n// K smallest/largest → O(n log k)" },
      { name: "Binary Search Tree", desc: { tr: "Balanced: O(log n), unbalanced: O(n)", en: "Balanced: O(log n), unbalanced: O(n)" }, complexity: "", snippet: "// Search/Insert/Delete:\n//   Balanced BST   → O(log n)\n//   Unbalanced     → O(n) worst case\n// Inorder traversal → O(n) sorted output" },
      { name: "Trie", desc: { tr: "Insert/search O(k) — k = key uzunluğu", en: "Insert/search O(k) — k = key length" }, complexity: "", snippet: "// Insert  → O(k)\n// Search  → O(k)\n// Prefix  → O(k)\n// Space   → O(ALPHABET * MAX_KEY * N)\n// k = key length, N = number of keys" },
      { name: "Graph (adjacency list)", desc: { tr: "DFS/BFS O(V+E)", en: "DFS/BFS O(V+E)" }, complexity: "", snippet: "// Space:   O(V + E)\n// DFS/BFS: O(V + E)\n// Dijkstra: O(E log V)\n// Bellman-Ford: O(VE)\n// Floyd-Warshall: O(V³)" },
    ]},
    { label: { tr: "algoritma complexity", en: "algorithm complexity" }, methods: [
      { name: "Sorting algorithms", desc: { tr: "Karşılaştırma sıralamaları", en: "Comparison sorts" }, complexity: "", snippet: "// JS Array.sort()  → O(n log n) — Timsort\n// Merge Sort       → O(n log n) stable\n// Quick Sort       → O(n log n) avg, O(n²) worst\n// Heap Sort        → O(n log n) in-place\n// Bubble Sort      → O(n²) — hiç kullanma\n// Counting Sort    → O(n + k) — integer range\n// Radix Sort       → O(nk) — digit sort" },
      { name: "Searching algorithms", desc: { tr: "Arama karmaşıklıkları", en: "Search complexities" }, complexity: "", snippet: "// Linear Search  → O(n)\n// Binary Search   → O(log n) — sorted array\n// DFS / BFS       → O(V + E)\n// Dijkstra        → O(E log V)" },
      { name: "DP patterns", desc: { tr: "Dinamik programlama", en: "Dynamic programming" }, complexity: "", snippet: "// 1D DP:          O(n) time, O(n) or O(1) space\n// 2D DP:          O(n*m) time, O(n*m) space\n// Knapsack:       O(n*W) time, O(W) space optimized\n// LCS:            O(m*n) time\n// Matrix Chain:   O(n³) time" },
      { name: "Backtracking", desc: { tr: "Geri izleme karmaşıklığı", en: "Backtracking complexity" }, complexity: "", snippet: "// Subsets:        O(2ⁿ) — her eleman in/out\n// Permutations:   O(n!) — tüm sıralamalar\n// N-Queens:       O(n!) worst\n// Combination Sum: O(2ⁿ) worst" },
    ]},
    { label: { tr: "space complexity", en: "space complexity" }, methods: [
      { name: "Recursion stack space", desc: { tr: "Özyinelemeli çağrı derinliği", en: "Recursive call depth" }, complexity: "", snippet: "// DFS tree height:    O(h)  — balanced: O(log n)\n// DFS worst (skewed): O(n)\n// Merge sort:         O(log n) stack + O(n) merge\n// Factorial n:        O(n) stack" },
      { name: "In-place vs extra space", desc: { tr: "Algoritma türüne göre", en: "By algorithm type" }, complexity: "", snippet: "// Two pointers:  O(1) extra — in-place\n// Sliding window: O(1) extra (no hash) / O(k) (with hash)\n// BFS:           O(w) — w = max width\n// DFS:           O(h) — h = height\n// DP:            O(n) or O(1) after optimization" },
    ]},
    { label: { tr: "input boyutuna göre", en: "by input size" }, methods: [
      { name: "n ≤ 20 → O(2ⁿ) veya O(n!)", desc: { tr: "Backtracking, bitmask DP", en: "Backtracking, bitmask DP" }, complexity: "", snippet: "// n ≤ 10  → O(n!) ok (permutations)\n// n ≤ 20  → O(2ⁿ) ok (subsets, bitmask DP)\n// n ≤ 100 → O(n³) ok (Floyd-Warshall)" },
      { name: "n ≤ 10⁵ → O(n log n)", desc: { tr: "Sort, heap, binary search", en: "Sort, heap, binary search" }, complexity: "", snippet: "// n ≤ 1000    → O(n²) ok (nested loops)\n// n ≤ 10⁵     → O(n log n) max\n// n ≤ 10⁶     → O(n) max\n// n ≤ 10⁸     → O(log n) or O(1)" },
    ]},
  ],
  code: `// Complexity analiz örnekleri

// O(1) — constant
function getFirst(arr) { return arr[0]; }

// O(log n) — binary search
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] === target) return mid;
    arr[mid] < target ? lo = mid + 1 : hi = mid - 1;
  }
  return -1;
}

// O(n) — linear
function sum(arr) { return arr.reduce((a, b) => a + b, 0); }

// O(n log n) — sort
function sortedArr(arr) { return [...arr].sort((a, b) => a - b); }

// O(n²) — nested loops
function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++)
    for (let j = i+1; j < arr.length; j++)
      if (arr[i] === arr[j]) return true;
  return false;
}
// → O(n) ile yapılabilir: Set kullan!`,
  question: {
    title: "Complexity Analysis",
    difficulty: "easy",
    text: { tr: "Bu soruyu çöz ve complexity'yi analiz et: Array'de iki sayının toplamı hedef'e eşit mi? (Two Sum)", en: "Solve this problem and analyze the complexity: Do two numbers in the array sum to the target? (Two Sum)" },
    example: { tr: `Input:  nums=[2,7,11,15], target=9\nOutput: [0,1]`, en: `Input:  nums=[2,7,11,15], target=9\nOutput: [0,1]` },
    hint: "O(n²) brute force yerine HashMap ile O(n) çözüm yaz. complement = target - num ara.",
    solution: `// O(n²) brute force:
function twoSumBrute(nums, target) {
  for (let i = 0; i < nums.length; i++)
    for (let j = i+1; j < nums.length; j++)
      if (nums[i] + nums[j] === target) return [i, j];
}

// O(n) HashMap:
function twoSum(nums, target) {
  const seen = new Map(); // val → index
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) return [seen.get(comp), i];
    seen.set(nums[i], i);
  }
}
// Time: O(n)  Space: O(n)`
  }
};
