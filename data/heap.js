export default {
  id: "heap", label: "Heap / Priority Queue", tag: "O(log n) insert/extract", icon: "△",
  intro: `Heap, parent'ın her zaman child'lardan küçük (min-heap) veya büyük (max-heap) olduğu tam ikili ağaç veri yapısıdır. Array ile temsil edilir.

<b>JS'te built-in heap yok.</b> LeetCode JS çözümlerinde ya kendin implement edersin ya da array+sort ile simüle edersin (küçük input için). Production'da MinPriorityQueue paketi de kullanılabilir.

<b>Index formülleri (0-indexed):</b>
• Parent: <code>Math.floor((i-1)/2)</code>
• Sol child: <code>2*i + 1</code>
• Sağ child: <code>2*i + 2</code>

<b>Ne zaman heap?</b> "K en büyük/küçük eleman", "median bulma", "merge K sorted list", "Dijkstra shortest path". Sinyaller: K + max/min, stream üzerinde sıralı erişim.

<b>Heap vs Sort:</b> Tüm elemanları sıralamak zorunda değilsen heap O(n + k log n) ile sort'un O(n log n)'inden hızlıdır.`,
  groups: [
    { label: "min-heap implementasyon", methods: [
      { name: "class MinHeap", desc: "Array tabanlı min-heap", complexity: "", snippet: "class MinHeap {\n  constructor() { this.heap = []; }\n\n  push(val) {\n    this.heap.push(val);\n    this._bubbleUp(this.heap.length - 1);\n  }\n\n  pop() {\n    const top = this.heap[0];\n    const last = this.heap.pop();\n    if (this.heap.length > 0) {\n      this.heap[0] = last;\n      this._sinkDown(0);\n    }\n    return top;\n  }\n\n  peek() { return this.heap[0]; }\n  size() { return this.heap.length; }\n}" },
      { name: "_bubbleUp (insert sonrası)", desc: "Yeni eleman yukarı kabarcık", complexity: "O(log n)", snippet: "_bubbleUp(i) {\n  while (i > 0) {\n    const parent = Math.floor((i - 1) / 2);\n    if (this.heap[parent] <= this.heap[i]) break;\n    [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];\n    i = parent;\n  }\n}" },
      { name: "_sinkDown (pop sonrası)", desc: "Root aşağı bat", complexity: "O(log n)", snippet: "_sinkDown(i) {\n  const n = this.heap.length;\n  while (true) {\n    let min = i;\n    const l = 2*i+1, r = 2*i+2;\n    if (l < n && this.heap[l] < this.heap[min]) min = l;\n    if (r < n && this.heap[r] < this.heap[min]) min = r;\n    if (min === i) break;\n    [this.heap[min], this.heap[i]] = [this.heap[i], this.heap[min]];\n    i = min;\n  }\n}" },
      { name: "heapify (array'den heap)", desc: "O(n) ile array'i heap'e çevir", complexity: "O(n)", snippet: "// Son non-leaf'ten başlayıp sink down:\nfor (let i = Math.floor(n/2) - 1; i >= 0; i--)\n  this._sinkDown(i);\n// sort'tan daha hızlı O(n) vs O(n log n)" },
    ]},
    { label: "max-heap", methods: [
      { name: "max-heap = negatif ile min-heap", desc: "Değerleri negatif olarak sakla", complexity: "", snippet: "// JS'te max-heap trick:\n// push: heap.push(-val)\n// pop:  -heap.pop()\n// peek: -heap.peek()\n\n// Alternatif: comparator parametresi ekle\nclass MaxHeap extends MinHeap {\n  _less(a, b) { return a > b; } // karşılaştırmayı ters çevir\n}" },
    ]},
    { label: "LeetCode pattern'leri", methods: [
      { name: "K en büyük eleman", desc: "Min-heap boyut k tut — küçükleri at", complexity: "O(n log k)", snippet: "function findKthLargest(nums, k) {\n  const heap = new MinHeap();\n  for (const n of nums) {\n    heap.push(n);\n    if (heap.size() > k) heap.pop(); // küçükleri at\n  }\n  return heap.peek(); // k. en büyük\n}" },
      { name: "K en küçük eleman", desc: "Max-heap boyut k tut — büyükleri at", complexity: "O(n log k)" },
      { name: "Kth largest in stream", desc: "Canlı veri akışında her insert'te cevap", complexity: "O(log k) per insert" },
      { name: "merge K sorted lists", desc: "Her listeden min'i heap'e at", complexity: "O(n log k)", snippet: "// K sorted list merge:\nconst heap = new MinHeap(); // [val, listIdx, nodeIdx]\nfor (let i = 0; i < lists.length; i++)\n  if (lists[i]) heap.push([lists[i].val, i, lists[i]]);\n\nconst dummy = new ListNode(0);\nlet cur = dummy;\nwhile (heap.size()) {\n  const [val, , node] = heap.pop();\n  cur.next = new ListNode(val);\n  cur = cur.next;\n  if (node.next) heap.push([node.next.val, 0, node.next]);\n}" },
      { name: "running median", desc: "Max-heap (sol) + min-heap (sağ)", complexity: "O(log n) per num", snippet: "// İki heap trick:\n// maxHeap: küçük yarı (top = median sol)\n// minHeap: büyük yarı (top = median sağ)\n// Boyutlar: |maxH| - |minH| <= 1" },
      { name: "top K frequent", desc: "Frequency map + min-heap", complexity: "O(n log k)", snippet: "// Frequency say → min-heap boyut k:\n// heap[val, freq] → freq'e göre sırala\n// Bucket sort daha hızlı: O(n)" },
      { name: "Dijkstra (shortest path)", desc: "Min-heap [dist, node] ile en kısa yol", complexity: "O(E log V)", snippet: "const heap = new MinHeap(); // [dist, node]\nheap.push([0, src]);\nconst dist = new Array(n).fill(Infinity);\ndist[src] = 0;\nwhile (heap.size()) {\n  const [d, u] = heap.pop();\n  if (d > dist[u]) continue;\n  for (const [v, w] of graph[u])\n    if (dist[u] + w < dist[v]) {\n      dist[v] = dist[u] + w;\n      heap.push([dist[v], v]);\n    }\n}" },
    ]},
    { label: "pratik JS alternatif", methods: [
      { name: "arr.sort() ile simüle (küçük n)", desc: "Sort + pop/shift — büyük n'de O(n log n)", complexity: "O(n log n)", snippet: "// K küçük için küçük n'de yeterli:\nreturn nums.sort((a,b)=>a-b).slice(0, k);\n// ⚠️ Her insert'te sort = O(n log n) — stream'de kötü" },
      { name: "sorted insert (bisect)", desc: "Sıralı array'e doğru yere ekle", complexity: "O(n)", snippet: "// Binary search ile yerini bul, splice ile ekle:\nfunction sortedInsert(arr, val) {\n  let lo = 0, hi = arr.length;\n  while (lo < hi) {\n    const mid = lo + hi >> 1;\n    if (arr[mid] < val) lo = mid + 1;\n    else hi = mid;\n  }\n  arr.splice(lo, 0, val);\n}" },
    ]},
  ],
  code: `// MinHeap — complete implementation
class MinHeap {
  constructor(comparator = (a, b) => a - b) {
    this.heap = [];
    this.cmp  = comparator;
  }
  push(val) {
    this.heap.push(val);
    this._up(this.heap.length - 1);
  }
  pop() {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length) { this.heap[0] = last; this._down(0); }
    return top;
  }
  peek()  { return this.heap[0]; }
  size()  { return this.heap.length; }
  _up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.cmp(this.heap[p], this.heap[i]) <= 0) break;
      [this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
      i = p;
    }
  }
  _down(i) {
    const n = this.heap.length;
    while (true) {
      let min = i, l = 2*i+1, r = 2*i+2;
      if (l < n && this.cmp(this.heap[l], this.heap[min]) < 0) min = l;
      if (r < n && this.cmp(this.heap[r], this.heap[min]) < 0) min = r;
      if (min === i) break;
      [this.heap[min], this.heap[i]] = [this.heap[i], this.heap[min]];
      i = min;
    }
  }
}`,
  question: {
    title: "Kth Largest Element in an Array",
    difficulty: "medium",
    text: "Sıralanmamış array'de k. en büyük elemanı bul. Sort kullanma — O(n log k) çöz.",
    example: `Input:  nums=[3,2,1,5,6,4], k=2\nOutput: 5\n\nInput:  nums=[3,2,3,1,2,4,5,5,6], k=4\nOutput: 4`,
    hint: "Min-heap boyut k tut. Yeni eleman geldikçe heap'ten küçüğü at. Sonunda heap.peek().",
    solution: `function findKthLargest(nums, k) {
  const heap = new MinHeap();
  for (const n of nums) {
    heap.push(n);
    if (heap.size() > k) heap.pop();
  }
  return heap.peek();
}
// Time: O(n log k)  Space: O(k)
//
// Alternatif O(n) avg: QuickSelect
function quickSelect(nums, k) {
  const target = nums.length - k;
  function qs(lo, hi) {
    const pivot = nums[hi];
    let p = lo;
    for (let i = lo; i < hi; i++)
      if (nums[i] <= pivot) [nums[p++], nums[i]] = [nums[i], nums[p-1]];  // düzeltildi
    [nums[p], nums[hi]] = [nums[hi], nums[p]];
    if (p === target) return nums[p];
    if (p < target) return qs(p+1, hi);
    return qs(lo, p-1);
  }
  return qs(0, nums.length-1);
}`
  }
};
