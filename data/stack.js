export default {
  id: "stack", label: "Stack / Queue", tag: { tr: "LIFO / FIFO", en: "LIFO / FIFO" }, icon: "☷",
  intro: { tr: `Stack (LIFO) ve Queue (FIFO) basit ama güçlü veri yapılarıdır. Stack "son giren ilk çıkar", Queue "ilk giren ilk çıkar" prensibinde çalışır.

<b>Ne zaman kullanılır?</b>
• <b>Stack:</b> Parantez matching, undo/redo, DFS iterative, expression evaluation, monotonic stack (next greater/smaller element).
• <b>Queue:</b> BFS, level order traversal, task scheduling.
• <b>Deque:</b> Sliding window max/min.

<b>JS'te dikkat:</b> queue.shift() O(n) — büyük input'ta performans sorunu. Alternatif olarak head pointer pattern kullan: let head = 0; queue[head++].

<b>Monotonic stack ipucu:</b> "Bir sonraki büyük/küçük elemanı bul" diyorsa → monotonic stack. Stack'te index tut, değer değil.`,
  en: `Stack (LIFO) and Queue (FIFO) are simple yet powerful data structures. Stack works on "last in first out", Queue on "first in first out" principle.

<b>When to use?</b>
• <b>Stack:</b> Parenthesis matching, undo/redo, DFS iterative, expression evaluation, monotonic stack (next greater/smaller element).
• <b>Queue:</b> BFS, level order traversal, task scheduling.
• <b>Deque:</b> Sliding window max/min.

<b>Note in JS:</b> queue.shift() is O(n) — performance issue with large inputs. Alternative: use head pointer pattern: let head = 0; queue[head++].

<b>Monotonic stack tip:</b> If the problem says "find next greater/smaller element" → monotonic stack. Keep indices in stack, not values.`
  },
  groups: [
    { label: { tr: "stack (LIFO)", en: "stack (LIFO)" }, methods: [
      { name: "const stack = []", desc: { tr: "JS array'i stack gibi kullan", en: "Use JS array as stack" }, complexity: "" },
      { name: "stack.push(x)", desc: { tr: "Top'a ekle", en: "Add to top" }, complexity: "O(1)" },
      { name: "stack.pop()", desc: { tr: "Top'tan al ve döndür", en: "Remove and return from top" }, complexity: "O(1)" },
      { name: "stack.at(-1)", desc: { tr: "Top'u silmeden gör (peek)", en: "View top without removing (peek)" }, complexity: "O(1)", snippet: "const stack = [1,2,3];\nstack.at(-1); // 3 — stack bozmadan peek\n// ES2022 öncesi: stack[stack.length-1]" },
      { name: "stack[stack.length-1]", desc: { tr: "Peek (alternatif)", en: "Peek (alternative)" }, complexity: "O(1)" },
      { name: "stack.length === 0", desc: { tr: "Boş mu kontrol", en: "Check if empty" }, complexity: "O(1)" },
    ]},
    { label: { tr: "queue (FIFO)", en: "queue (FIFO)" }, methods: [
      { name: "const queue = []", desc: { tr: "Basit queue (küçük input için)", en: "Simple queue (for small input)" }, complexity: "" },
      { name: "queue.push(x)", desc: { tr: "Rear'a ekle (enqueue)", en: "Add to rear (enqueue)" }, complexity: "O(1)" },
      { name: "queue.shift()", desc: { tr: "Front'tan al (dequeue) — dikkat O(n)!", en: "Remove from front (dequeue) — note O(n)!" }, complexity: "O(n)", snippet: "// ⚠️ shift() O(n) — büyük array'de yavaş\nconst q = [1,2,3];\nq.shift(); // 1\n\n// ✅ Head pointer pattern — O(1)\nlet head = 0;\nconst val = q[head++];" },
      { name: "queue[0]", desc: { tr: "Front'u peek et", en: "Peek front" }, complexity: "O(1)" },
      { name: "let head = 0; arr[head++]", desc: { tr: "Array + head pointer pattern", en: "Array + head pointer pattern" }, complexity: "O(1)" },
    ]},
    { label: { tr: "deque (double-ended)", en: "deque (double-ended)" }, methods: [
      { name: "push/pop + unshift/shift", desc: { tr: "Her iki uçtan işlem", en: "Operations from both ends" }, complexity: "O(1)/O(n)" },
      { name: "monotonic deque", desc: { tr: "Sliding window max/min için", en: "For sliding window max/min" }, complexity: "O(n) toplam" },
      { name: "deque[0] (front peek)", desc: { tr: "Önden bakış", en: "Peek from front" }, complexity: "O(1)" },
      { name: "deque.at(-1) (back peek)", desc: { tr: "Arkadan bakış", en: "Peek from back" }, complexity: "O(1)" },
    ]},
    { label: { tr: "klasik stack pattern'leri", en: "classic stack patterns" }, methods: [
      { name: "monotonic stack (inc)", desc: { tr: "Next smaller element için", en: "For next smaller element" }, complexity: "O(n)" },
      { name: "monotonic stack (dec)", desc: { tr: "Next greater element için", en: "For next greater element" }, complexity: "O(n)", snippet: "// Next Greater Element pattern\nconst res = new Array(n).fill(-1);\nconst stack = [];\nfor (let i = 0; i < n; i++) {\n  while (stack.length && nums[i] > nums[stack.at(-1)])\n    res[stack.pop()] = nums[i];\n  stack.push(i);\n}" },
      { name: "min stack", desc: { tr: "Extra stack ile O(1) min", en: "O(1) min with extra stack" }, complexity: "O(1)" },
      { name: "parantez matching", desc: { tr: "Open → push, close → pop+check", en: "Open → push, close → pop+check" }, complexity: "O(n)" },
      { name: "DFS iterative", desc: { tr: "Recursion yerine stack ile DFS", en: "DFS with stack instead of recursion" }, complexity: "O(n)" },
      { name: "expression eval", desc: { tr: "Operand+operator stack çifti", en: "Operand+operator stack pair" }, complexity: "O(n)" },
      { name: "BFS ile level order", desc: { tr: "Queue + size snapshot pattern", en: "Queue + size snapshot pattern" }, complexity: "O(n)" },
    ]},
  ],
  code: `// Monotonic decreasing stack — Next Greater Element
function nextGreaterElement(nums) {
  const res = new Array(nums.length).fill(-1);
  const stack = []; // index'leri tutar
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[i] > nums[stack.at(-1)]) {
      res[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return res;
}`,
  question: {
    title: "Valid Parentheses",
    difficulty: "easy",
    text: { tr: "'(', ')', '{', '}', '[', ']' içeren string geçerli mi? Her açılan parantez doğru sırada kapanmalı.", en: "Is the string containing '(', ')', '{', '}', '[', ']' valid? Every opened parenthesis must close in the correct order." },
    example: { tr: `Input:  "()[]{}"  → true\nInput:  "([)]"   → false\nInput:  "{[]}"   → true`, en: `Input:  "()[]{}"  → true\nInput:  "([)]"   → false\nInput:  "{[]}"   → true` },
    hint: "açılışta push, kapanışta pop + eşleşme kontrol",
    solution: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (const c of s) {
    if (!map[c]) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}
// Time: O(n)  Space: O(n)`
  }
};
