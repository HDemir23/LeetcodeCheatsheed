export default {
  id: "tree", label: "Tree / Graph", tag: "DFS / BFS", icon: "⌥",
  intro: `Tree ve Graph soruları, LeetCode'un "orta-zor" segmentinin büyük kısmını oluşturur. Temelinde hep aynı soru var: "Bir node'dan başlayıp diğer node'lara nasıl ulaşırım?"

<b>DFS vs BFS:</b>
• <b>DFS (Depth-First):</b> Derine git, sonra geri dön. Recursive veya stack ile yapılır. Path bulma, tree height, validate BST gibi sorular.
• <b>BFS (Breadth-First):</b> Seviye seviye git. Queue ile yapılır. Shortest path (unweighted), level order traversal.

<b>Tree vs Graph farkı:</b> Tree'de cycle yoktur, her node'un tek parent'ı var. Graph'ta cycle olabilir → visited set ŞART.

<b>BST (Binary Search Tree) altın kuralı:</b> Inorder traversal her zaman sorted çıkar. "BST'de k. en küçük eleman" diyorsa → inorder yap, k. elemanı al.

<b>Graph temsili:</b> Adjacency list (Map veya array of arrays) kullan. Matrix olarak da gelebilir — 4 yön komşuluğu ile DFS/BFS.`,
  groups: [
    { label: "tree traversal", methods: [
      { name: "inorder (LNR)", desc: "Sol → Kök → Sağ | BST'de sorted", complexity: "O(n)", snippet: "function inorder(node) {\n  if (!node) return;\n  inorder(node.left);\n  console.log(node.val); // process\n  inorder(node.right);\n}" },
      { name: "preorder (NLR)", desc: "Kök → Sol → Sağ | tree kopyala", complexity: "O(n)" },
      { name: "postorder (LRN)", desc: "Sol → Sağ → Kök | bottom-up", complexity: "O(n)" },
      { name: "level order (BFS)", desc: "Queue ile satır satır", complexity: "O(n)" },
      { name: "zigzag level order", desc: "Her seviyede yön değiştir", complexity: "O(n)" },
      { name: "Morris traversal", desc: "O(1) space inorder (thread tree)", complexity: "O(n)" },
    ]},
    { label: "DFS pattern'leri", methods: [
      { name: "dfs(node) recursive", desc: "Call stack, kod sade", complexity: "O(n)" },
      { name: "stack + while loop", desc: "Iterative DFS, büyük tree safe", complexity: "O(n)" },
      { name: "return val up", desc: "Alt sonucu üste taşı (postorder)", complexity: "" },
      { name: "pass val down", desc: "Üsten alta bilgi ilet (preorder)", complexity: "" },
      { name: "global max/min", desc: "Closure'da tutulan global state", complexity: "" },
      { name: "path sum", desc: "Root'tan leaf'e toplam takip et", complexity: "O(n)" },
      { name: "LCA pattern", desc: "Lowest Common Ancestor DFS", complexity: "O(n)" },
    ]},
    { label: "BST özel metodlar", methods: [
      { name: "search BST", desc: "Sol < root < sağ kullan", complexity: "O(h)" },
      { name: "insert BST", desc: "Recursive veya iterative", complexity: "O(h)" },
      { name: "delete BST", desc: "3 case: leaf, 1child, 2child", complexity: "O(h)" },
      { name: "inorder → sorted", desc: "BST inorder daima sıralı", complexity: "O(n)" },
      { name: "validate BST", desc: "min/max bound ile doğrula", complexity: "O(n)" },
      { name: "kth smallest", desc: "Inorder + sayaç", complexity: "O(h+k)" },
    ]},
    { label: "graph traversal", methods: [
      { name: "adjacency list", desc: "Map veya array of arrays", complexity: "O(V+E)", snippet: "// Graph oluşturma\nconst graph = new Map();\nfor (const [u, v] of edges) {\n  if (!graph.has(u)) graph.set(u, []);\n  if (!graph.has(v)) graph.set(v, []);\n  graph.get(u).push(v);\n  graph.get(v).push(u); // undirected\n}" },
      { name: "visited Set/array", desc: "Cycle önle, tekrar ziyareti engelle", complexity: "O(V)" },
      { name: "BFS shortest path", desc: "Unweighted graph'ta en kısa yol", complexity: "O(V+E)" },
      { name: "DFS cycle detection", desc: "Directed: 3-color, undirected: parent track", complexity: "O(V+E)" },
      { name: "topological sort", desc: "Kahn's (BFS) veya DFS+stack", complexity: "O(V+E)" },
      { name: "union find (DSU)", desc: "Connected components, cycle", complexity: "O(α(n))" },
      { name: "island counting", desc: "Grid DFS/BFS + visited", complexity: "O(mn)" },
      { name: "Dijkstra", desc: "Weighted shortest path (min-heap)", complexity: "O(E log V)" },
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
    text: "'1' (kara) ve '0' (su) içeren 2D grid verildi. Ada sayısını döndür.",
    example: `Input:\n  [["1","1","0"],\n   ["1","1","0"],\n   ["0","0","1"]]\nOutput: 2`,
    hint: "her '1' gördüğünde DFS ile tüm adayı '0' yap, sayacı artır",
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
