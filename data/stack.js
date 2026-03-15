export default {
  id: "stack", label: "Stack / Queue", tag: "LIFO / FIFO", icon: "☷",
  intro: `Stack (LIFO) ve Queue (FIFO) basit ama güçlü veri yapılarıdır. Stack "son giren ilk çıkar", Queue "ilk giren ilk çıkar" prensibinde çalışır.

<b>Ne zaman kullanılır?</b>
• <b>Stack:</b> Parantez matching, undo/redo, DFS iterative, expression evaluation, monotonic stack (next greater/smaller element).
• <b>Queue:</b> BFS, level order traversal, task scheduling.
• <b>Deque:</b> Sliding window max/min.

<b>JS'te dikkat:</b> queue.shift() O(n) — büyük input'ta performans sorunu. Alternatif olarak head pointer pattern kullan: let head = 0; queue[head++].

<b>Monotonic stack ipucu:</b> "Bir sonraki büyük/küçük elemanı bul" diyorsa → monotonic stack. Stack'te index tut, değer değil.`,
  groups: [
    { label: "stack (LIFO)", methods: [
      { name: "const stack = []", desc: "JS array'i stack gibi kullan", complexity: "" },
      { name: "stack.push(x)", desc: "Top'a ekle", complexity: "O(1)" },
      { name: "stack.pop()", desc: "Top'tan al ve döndür", complexity: "O(1)" },
      { name: "stack.at(-1)", desc: "Top'u silmeden gör (peek)", complexity: "O(1)", snippet: "const stack = [1,2,3];\nstack.at(-1); // 3 — stack bozmadan peek\n// ES2022 öncesi: stack[stack.length-1]" },
      { name: "stack[stack.length-1]", desc: "Peek (alternatif)", complexity: "O(1)" },
      { name: "stack.length === 0", desc: "Boş mu kontrol", complexity: "O(1)" },
    ]},
    { label: "queue (FIFO)", methods: [
      { name: "const queue = []", desc: "Basit queue (küçük input için)", complexity: "" },
      { name: "queue.push(x)", desc: "Rear'a ekle (enqueue)", complexity: "O(1)" },
      { name: "queue.shift()", desc: "Front'tan al (dequeue) — dikkat O(n)!", complexity: "O(n)", snippet: "// ⚠️ shift() O(n) — büyük array'de yavaş\nconst q = [1,2,3];\nq.shift(); // 1\n\n// ✅ Head pointer pattern — O(1)\nlet head = 0;\nconst val = q[head++];" },
      { name: "queue[0]", desc: "Front'u peek et", complexity: "O(1)" },
      { name: "let head = 0; arr[head++]", desc: "Array + head pointer pattern", complexity: "O(1)" },
    ]},
    { label: "deque (double-ended)", methods: [
      { name: "push/pop + unshift/shift", desc: "Her iki uçtan işlem", complexity: "O(1)/O(n)" },
      { name: "monotonic deque", desc: "Sliding window max/min için", complexity: "O(n) toplam" },
      { name: "deque[0] (front peek)", desc: "Önden bakış", complexity: "O(1)" },
      { name: "deque.at(-1) (back peek)", desc: "Arkadan bakış", complexity: "O(1)" },
    ]},
    { label: "klasik stack pattern'leri", methods: [
      { name: "monotonic stack (inc)", desc: "Next smaller element için", complexity: "O(n)" },
      { name: "monotonic stack (dec)", desc: "Next greater element için", complexity: "O(n)", snippet: "// Next Greater Element pattern\nconst res = new Array(n).fill(-1);\nconst stack = [];\nfor (let i = 0; i < n; i++) {\n  while (stack.length && nums[i] > nums[stack.at(-1)])\n    res[stack.pop()] = nums[i];\n  stack.push(i);\n}" },
      { name: "min stack", desc: "Extra stack ile O(1) min", complexity: "O(1)" },
      { name: "parantez matching", desc: "Open → push, close → pop+check", complexity: "O(n)" },
      { name: "DFS iterative", desc: "Recursion yerine stack ile DFS", complexity: "O(n)" },
      { name: "expression eval", desc: "Operand+operator stack çifti", complexity: "O(n)" },
      { name: "BFS ile level order", desc: "Queue + size snapshot pattern", complexity: "O(n)" },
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
    text: "'(', ')', '{', '}', '[', ']' içeren string geçerli mi? Her açılan parantez doğru sırada kapanmalı.",
    example: `Input:  "()[]{}"  → true\nInput:  "([)]"   → false\nInput:  "{[]}"   → true`,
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
