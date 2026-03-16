export default {
  id: "tree",
  label: "Tree / Graph",
  tag: { tr: "DFS / BFS", en: "DFS / BFS" },
  icon: "⌥",
  intro: {
    tr: `Tree ve Graph soruları, LeetCode'un "orta-zor" segmentinin büyük kısmını oluşturur. Temelinde hep aynı soru var: "Bir node'dan başlayıp diğer node'lara nasıl ulaşırım?"

<b>DFS vs BFS:</b>
• <b>DFS (Depth-First):</b> Derine git, sonra geri dön. Recursive veya stack ile yapılır. Path bulma, tree height, validate BST gibi sorular.
• <b>BFS (Breadth-First):</b> Seviye seviye git. Queue ile yapılır. Shortest path (unweighted), level order traversal.

<b>Tree vs Graph farkı:</b> Tree'de cycle yoktur, her node'un tek parent'ı var. Graph'ta cycle olabilir → visited set ŞART.

<b>BST (Binary Search Tree) altın kuralı:</b> Inorder traversal her zaman sorted çıkar. "BST'de k. en küçük eleman" diyorsa → inorder yap, k. elemanı al.

<b>Graph temsili:</b> Adjacency list (Map veya array of arrays) kullan. Matrix olarak da gelebilir — 4 yön komşuluğu ile DFS/BFS.`,
    en: `Tree and Graph questions make up a large portion of LeetCode's "medium-hard" segment. The fundamental question is always: "How do I get from one node to another?"

<b>DFS vs BFS:</b>
• <b>DFS (Depth-First):</b> Go deep, then backtrack. Done recursively or with a stack. Used for path finding, tree height, validate BST.
• <b>BFS (Breadth-First):</b> Go level by level. Done with a queue. Shortest path (unweighted), level order traversal.

<b>Tree vs Graph difference:</b> Trees have no cycles, each node has one parent. Graphs can have cycles → visited set is MANDATORY.

<b>BST (Binary Search Tree) golden rule:</b> Inorder traversal always produces sorted output. If it says "kth smallest element in BST" → do inorder, take the kth element.

<b>Graph representation:</b> Use adjacency list (Map or array of arrays). May also come as a matrix — 4-directional neighbors with DFS/BFS.`
  },
  groups: [
    { label: { tr: "tree traversal", en: "tree traversal" }, methods: [
      { name: "inorder (LNR)", desc: { tr: "Sol → Kök → Sağ | BST'de sorted", en: "Left → Root → Right | BST sorted" }, complexity: "O(n)", snippet: "function inorder(node) {\n  if (!node) return;\n  inorder(node.left);\n  console.log(node.val); // process\n  inorder(node.right);\n}" },
      { name: "preorder (NLR)", desc: { tr: "Kök → Sol → Sağ | tree kopyala", en: "Root → Left → Right | copy tree" }, complexity: "O(n)" },
      { name: "postorder (LRN)", desc: { tr: "Sol → Sağ → Kök | bottom-up", en: "Left → Right → Root | bottom-up" }, complexity: "O(n)" },
      { name: "level order (BFS)", desc: { tr: "Queue ile satır satır", en: "Row by row with queue" }, complexity: "O(n)" },
      { name: "zigzag level order", desc: { tr: "Her seviyede yön değiştir", en: "Change direction each level" }, complexity: "O(n)" },
      { name: "Morris traversal", desc: { tr: "O(1) space inorder (thread tree)", en: "O(1) space inorder (thread tree)" }, complexity: "O(n)" },
    ]},
    { label: { tr: "DFS pattern'leri", en: "DFS patterns" }, methods: [
      { name: "dfs(node) recursive", desc: { tr: "Call stack, kod sade", en: "Call stack, clean code" }, complexity: "O(n)" },
      { name: "stack + while loop", desc: { tr: "Iterative DFS, büyük tree safe", en: "Iterative DFS, safe for large trees" }, complexity: "O(n)" },
      { name: "return val up", desc: { tr: "Alt sonucu üste taşı (postorder)", en: "Pass result up (postorder)" }, complexity: "" },
      { name: "pass val down", desc: { tr: "Üsten alta bilgi ilet (preorder)", en: "Pass info down (preorder)" }, complexity: "" },
      { name: "global max/min", desc: { tr: "Closure'da tutulan global state", en: "Global state in closure" }, complexity: "" },
      { name: "path sum", desc: { tr: "Root'tan leaf'e toplam takip et", en: "Track sum from root to leaf" }, complexity: "O(n)" },
      { name: "LCA pattern", desc: { tr: "Lowest Common Ancestor DFS", en: "Lowest Common Ancestor DFS" }, complexity: "O(n)" },
    ]},
    { label: { tr: "BST özel metodlar", en: "BST special methods" }, methods: [
      { name: "search BST", desc: { tr: "Sol < root < sağ kullan", en: "Use left < root < right" }, complexity: "O(h)" },
      { name: "insert BST", desc: { tr: "Recursive veya iterative", en: "Recursive or iterative" }, complexity: "O(h)" },
      { name: "delete BST", desc: { tr: "3 case: leaf, 1child, 2child", en: "3 cases: leaf, 1child, 2child" }, complexity: "O(h)" },
      { name: "inorder → sorted", desc: { tr: "BST inorder daima sıralı", en: "BST inorder always sorted" }, complexity: "O(n)" },
      { name: "validate BST", desc: { tr: "min/max bound ile doğrula", en: "Validate with min/max bounds" }, complexity: "O(n)" },
      { name: "kth smallest", desc: { tr: "Inorder + sayaç", en: "Inorder + counter" }, complexity: "O(h+k)" },
    ]},
    { label: { tr: "graph traversal", en: "graph traversal" }, methods: [
      { name: "adjacency list", desc: { tr: "Map veya array of arrays", en: "Map or array of arrays" }, complexity: "O(V+E)", snippet: "// Graph oluşturma\nconst graph = new Map();\nfor (const [u, v] of edges) {\n  if (!graph.has(u)) graph.set(u, []);\n  if (!graph.has(v)) graph.set(v, []);\n  graph.get(u).push(v);\n  graph.get(v).push(u); // undirected\n}" },
      { name: "visited Set/array", desc: { tr: "Cycle önle, tekrar ziyareti engelle", en: "Prevent cycles, avoid revisits" }, complexity: "O(V)" },
      { name: "BFS shortest path", desc: { tr: "Unweighted graph'ta en kısa yol", en: "Shortest path in unweighted graph" }, complexity: "O(V+E)" },
      { name: "DFS cycle detection", desc: { tr: "Directed: 3-color, undirected: parent track", en: "Directed: 3-color, undirected: parent track" }, complexity: "O(V+E)" },
      { name: "topological sort", desc: { tr: "Kahn's (BFS) veya DFS+stack", en: "Kahn's (BFS) or DFS+stack" }, complexity: "O(V+E)" },
      { name: "union find (DSU)", desc: { tr: "Connected components, cycle", en: "Connected components, cycle" }, complexity: "O(α(n))" },
      { name: "island counting", desc: { tr: "Grid DFS/BFS + visited", en: "Grid DFS/BFS + visited" }, complexity: "O(mn)" },
      { name: "Dijkstra", desc: { tr: "Weighted shortest path (min-heap)", en: "Weighted shortest path (min-heap)" }, complexity: "O(E log V)" },
    ]},
  ],
  code: `// BFS — Level Order with size snapshot
function levelOrder(root) {
  if (!root) return [];
  const res = [], queue = [root];
  while (queue.length) {
    const level = [], size = queue.length;
    for (let i = 0; i < size; i++) {
      const node = queue.shift();
      level.push(node.val);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
  question: {
    title: "Number of Islands",
    difficulty: "medium",
    text: {
      tr: "'1' (kara) ve '0' (su) içeren 2D grid verildi. Ada sayısını döndür.",
      en: "Given a 2D grid containing '1' (land) and '0' (water). Return the number of islands."
    },
    example: {
      tr: `Input:\n  [["1","1","0"],\n   ["1","1","0"],\n   ["0","0","1"]]\nOutput: 2`,
      en: `Input:\n  [["1","1","0"],\n   ["1","1","0"],\n   ["0","0","1"]]\nOutput: 2`
    },
    hint: {
      tr: "her '1' gördüğünde DFS ile tüm adayı '0' yap, sayacı artır",
      en: "When you see '1', mark the entire island as '0' with DFS, increment counter"
    },
    solution: `function numIslands(grid) {
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length
        || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++)
      if (grid[r][c] === '1') { dfs(r, c); count++; }
  return count;
}
// Time: O(mn)  Space: O(mn)`
  }
};
