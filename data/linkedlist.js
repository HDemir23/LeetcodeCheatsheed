export default {
  id: "linkedlist", label: "Linked List", tag: "pointer manipulation", icon: "⬦",
  intro: `Linked List, her node'un bir sonraki node'a pointer tuttuğu doğrusal veri yapısıdır. Array'den farkı: rastgele erişim O(n), ekleme/silme O(1) (pointer biliniyorsa).

<b>JS'te LinkedList yok:</b> Kendin implement etmek zorundasın. <code>class ListNode { constructor(val, next=null) {} }</code>

<b>Dummy Head:</b> LeetCode'un en önemli linked list trick'i. Gerçek head'den önce sahte bir node koy → "head değişebilir" durumlarını if/else olmadan halleder. Sonunda <code>dummy.next</code> döndür.

<b>Pointer manipulation:</b> Her işlemde pointer sırasına dikkat et. Önce <code>next.next</code>'i kaydet, sonra pointer'ı güncelle. Aksi halde node'a erişimi kaybedersin.

<b>Two pointer on list:</b> Fast/slow pointer ile middle bul, cycle detect et. Floyd's algorithm: fast 2x → cycle varsa buluşur, cycle yoksa null'a çarpar.`,
  groups: [
    { label: "implementasyon", methods: [
      { name: "class ListNode", desc: "Temel node yapısı", complexity: "", snippet: "class ListNode {\n  constructor(val = 0, next = null) {\n    this.val  = val;\n    this.next = next;\n  }\n}\n\n// Oluştur:\nconst node1 = new ListNode(1);\nconst node2 = new ListNode(2);\nnode1.next = node2; // 1 → 2 → null" },
      { name: "array → linked list", desc: "Array'den liste inşa et", complexity: "O(n)", snippet: "function fromArray(arr) {\n  const dummy = new ListNode(0);\n  let cur = dummy;\n  for (const v of arr) {\n    cur.next = new ListNode(v);\n    cur = cur.next;\n  }\n  return dummy.next;\n}" },
      { name: "linked list → array", desc: "Listeyi array'e çevir (debug için)", complexity: "O(n)", snippet: "function toArray(head) {\n  const res = [];\n  while (head) { res.push(head.val); head = head.next; }\n  return res;\n}" },
      { name: "dummy head trick", desc: "Head değişebilecekse dummy node koy", complexity: "O(1)", snippet: "function process(head) {\n  const dummy = new ListNode(0);\n  dummy.next = head;\n  let cur = dummy;\n  // işlemler...\n  return dummy.next; // yeni head\n}" },
    ]},
    { label: "traversal / arama", methods: [
      { name: "while (cur !== null)", desc: "Temel traversal", complexity: "O(n)", snippet: "let cur = head;\nwhile (cur) {\n  console.log(cur.val);\n  cur = cur.next;\n}" },
      { name: "length hesapla", desc: "Uzunluk say", complexity: "O(n)", snippet: "function length(head) {\n  let len = 0, cur = head;\n  while (cur) { len++; cur = cur.next; }\n  return len;\n}" },
      { name: "kth node", desc: "k. node'u bul", complexity: "O(k)" },
      { name: "tail node", desc: "Son node'u bul", complexity: "O(n)", snippet: "let tail = head;\nwhile (tail.next) tail = tail.next;\n// tail artık son node" },
    ]},
    { label: "ekleme / silme", methods: [
      { name: "head'e ekleme", desc: "Yeni node'u önce bağla, sonra head yap", complexity: "O(1)", snippet: "function prepend(head, val) {\n  const node = new ListNode(val);\n  node.next = head;\n  return node; // yeni head\n}" },
      { name: "tail'e ekleme", desc: "Son node'a bağla", complexity: "O(n)", snippet: "function append(head, val) {\n  const node = new ListNode(val);\n  if (!head) return node;\n  let cur = head;\n  while (cur.next) cur = cur.next;\n  cur.next = node;\n  return head;\n}" },
      { name: "ortaya ekleme (prev.next=new)", desc: "Prev pointer'ı bul, yeni node'u ara", complexity: "O(n)", snippet: "const node = new ListNode(val);\nnode.next = prev.next;\nprev.next = node;" },
      { name: "node silme (prev.next=cur.next)", desc: "Önceki node'u biliyorsan O(1)", complexity: "O(1)", snippet: "prev.next = prev.next.next; // cur'u atla" },
      { name: "değere göre silme", desc: "Dummy head ile kolaylaşır", complexity: "O(n)", snippet: "function deleteVal(head, val) {\n  const dummy = new ListNode(0, head);\n  let cur = dummy;\n  while (cur.next) {\n    if (cur.next.val === val) cur.next = cur.next.next;\n    else cur = cur.next;\n  }\n  return dummy.next;\n}" },
    ]},
    { label: "klasik operasyonlar", methods: [
      { name: "reverse linked list", desc: "Iterative: prev, cur, next pointer'ları", complexity: "O(n)", snippet: "function reverse(head) {\n  let prev = null, cur = head;\n  while (cur) {\n    const next = cur.next; // kaydet\n    cur.next = prev;       // ters bağla\n    prev = cur;            // ilerle\n    cur  = next;\n  }\n  return prev; // yeni head\n}" },
      { name: "merge two sorted lists", desc: "Dummy head + küçüğü seç", complexity: "O(m+n)", snippet: "function mergeTwoLists(l1, l2) {\n  const dummy = new ListNode(0);\n  let cur = dummy;\n  while (l1 && l2) {\n    if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }\n    else                  { cur.next = l2; l2 = l2.next; }\n    cur = cur.next;\n  }\n  cur.next = l1 ?? l2;\n  return dummy.next;\n}" },
      { name: "middle of list (fast/slow)", desc: "Fast 2x → slow orta kalır", complexity: "O(n)", snippet: "function middle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n  }\n  return slow;\n}" },
      { name: "has cycle (Floyd)", desc: "Fast=2x, slow=1x → buluşurlarsa cycle", complexity: "O(n)", snippet: "function hasCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next;\n    fast = fast.next.next;\n    if (slow === fast) return true;\n  }\n  return false;\n}" },
      { name: "remove nth from end", desc: "Fast k adım önde, birlikte yürü", complexity: "O(n)", snippet: "function removeNthFromEnd(head, n) {\n  const dummy = new ListNode(0, head);\n  let fast = dummy, slow = dummy;\n  for (let i = 0; i <= n; i++) fast = fast.next;\n  while (fast) { slow = slow.next; fast = fast.next; }\n  slow.next = slow.next.next;\n  return dummy.next;\n}" },
      { name: "palindrome check", desc: "Middle bul → reverse ikinci yarı → karşılaştır", complexity: "O(n)", snippet: "// 1. Middle bul\n// 2. İkinci yarıyı ters çevir\n// 3. İki pointer ile karşılaştır\n// 4. (Opsiyonel) geri ters çevir" },
      { name: "intersection node", desc: "İki listenin uzunluk farkını dengele", complexity: "O(m+n)", snippet: "// Uzunlukları eşitle, birlikte yürü:\nlet a = headA, b = headB;\nwhile (a !== b) {\n  a = a ? a.next : headB; // biterken diğerine geç\n  b = b ? b.next : headA;\n}\nreturn a;" },
    ]},
    { label: "doubly linked list", methods: [
      { name: "class DLLNode (prev + next)", desc: "İki yönlü bağlı liste node'u", complexity: "", snippet: "class DLLNode {\n  constructor(key, val) {\n    this.key  = key;\n    this.val  = val;\n    this.prev = null;\n    this.next = null;\n  }\n}" },
      { name: "head/tail sentinel node'ları", desc: "İki dummy node ile edge case yok", complexity: "", snippet: "// LRU Cache implementasyonunda:\nthis.head = new DLLNode(0, 0); // dummy\nthis.tail = new DLLNode(0, 0); // dummy\nthis.head.next = this.tail;\nthis.tail.prev = this.head;" },
      { name: "remove(node)", desc: "Prev ve next bağlarını kapat", complexity: "O(1)", snippet: "function remove(node) {\n  node.prev.next = node.next;\n  node.next.prev = node.prev;\n}" },
      { name: "insertAfter(pos, node)", desc: "Belirli bir node'dan sonra ekle", complexity: "O(1)", snippet: "function insertAfter(pos, node) {\n  node.next = pos.next;\n  node.prev = pos;\n  pos.next.prev = node;\n  pos.next = node;\n}" },
    ]},
  ],
  code: `// Reverse Linked List (iterative)
function reverseList(head) {
  let prev = null, cur = head;
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  return prev;
}

// Remove Nth From End — fast/slow + dummy
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0, head);
  let fast = dummy, slow = dummy;
  for (let i = 0; i <= n; i++) fast = fast.next;
  while (fast) {
    slow = slow.next;
    fast = fast.next;
  }
  slow.next = slow.next.next;
  return dummy.next;
}`,
  question: {
    title: "Reorder List",
    difficulty: "medium",
    text: "L0→L1→…→Ln-1→Ln listesini L0→Ln→L1→Ln-1→… şeklinde yeniden sırala. In-place.",
    example: `Input:  1→2→3→4→5\nOutput: 1→5→2→4→3`,
    hint: "1) Middle bul 2) İkinci yarıyı ters çevir 3) İki listeyi birleştir",
    solution: `function reorderList(head) {
  // 1. Ortayı bul
  let slow = head, fast = head;
  while (fast.next && fast.next.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  // 2. İkinci yarıyı ters çevir
  let prev = null, cur = slow.next;
  slow.next = null; // listeyi kes
  while (cur) {
    const next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
  }
  // 3. Birleştir
  let l1 = head, l2 = prev;
  while (l2) {
    const n1 = l1.next, n2 = l2.next;
    l1.next = l2;
    l2.next = n1;
    l1 = n1; l2 = n2;
  }
}
// Time: O(n)  Space: O(1)`
  }
};
