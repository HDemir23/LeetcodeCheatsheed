export default {
  id: "iterators", label: "Iterators & Generators", tag: { tr: "Symbol.iterator, yield", en: "Symbol.iterator, yield" }, icon: "↻",
  intro: { tr: `Iterator protokolü ve Generator fonksiyonları JavaScript'in lazy evaluation mekanizmasıdır. Büyük/sonsuz dizileri belleğe yüklemeden işlemek için kullanılır.

<b>Iterator protokolü:</b> <code>Symbol.iterator</code> metoduna sahip obje iterable'dır. <code>for...of</code>, spread, destructuring hepsi bu protokolü kullanır.

<b>Generator (function*):</b> <code>yield</code> ile değer üretir ve duraksatır. <code>next()</code> her çağrıda bir sonraki <code>yield</code>'e kadar çalışır. Return değeri <code>{ value, done }</code>.

<b>Ne zaman generator?</b> Sonsuz diziler, lazy pipeline, custom iterator, recursive data structure traversal.`, en: `Iterator protocol and Generator functions are JavaScript's lazy evaluation mechanism. Used to process large/infinite sequences without loading them into memory.

<b>Iterator protocol:</b> An object with a <code>Symbol.iterator</code> method is iterable. <code>for...of</code>, spread, destructuring all use this protocol.

<b>Generator (function*):</b> Produces values and pauses with <code>yield</code>. <code>next()</code> runs until the next <code>yield</code> on each call. Return value is <code>{ value, done }</code>.

<b>When to use generators?</b> Infinite sequences, lazy pipelines, custom iterators, recursive data structure traversal.` },
  groups: [
    { label: { tr: "iterator protokolü", en: "iterator protocol" }, methods: [
      { name: "Symbol.iterator ile custom iterable", desc: { tr: "for...of döngüsü için gerekli", en: "required for for...of loop" }, complexity: "", snippet: "class Range {\n  constructor(start, end) {\n    this.start = start;\n    this.end   = end;\n  }\n\n  [Symbol.iterator]() {\n    let cur = this.start;\n    const end = this.end;\n    return {\n      next() {\n        return cur <= end\n          ? { value: cur++, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n}\n\nfor (const n of new Range(1, 5)) console.log(n); // 1 2 3 4 5\n[...new Range(1, 3)]; // [1, 2, 3]" },
      { name: "built-in iterables", desc: { tr: "Array, String, Map, Set, NodeList hepsi iterable", en: "Array, String, Map, Set, NodeList are all iterable" }, complexity: "", snippet: "// Hepsi for...of, spread, destructuring destekler:\nfor (const ch of 'hello') {}\nconst [a, b, ...rest] = new Set([1, 2, 3]);\nconst entries = [...map.entries()];\n\n// Iterator'ı manual al:\nconst iter = [1,2,3][Symbol.iterator]();\niter.next(); // { value: 1, done: false }\niter.next(); // { value: 2, done: false }\niter.next(); // { value: 3, done: false }\niter.next(); // { value: undefined, done: true }" },
    ]},
    { label: { tr: "generator fonksiyonlar", en: "generator functions" }, methods: [
      { name: "function* + yield", desc: { tr: "Generator temel sözdizimi", en: "Generator basic syntax" }, complexity: "", snippet: "function* counter(start = 0) {\n  while (true) {\n    yield start++; // duraksatır\n  }\n}\n\nconst gen = counter(1);\ngen.next().value; // 1\ngen.next().value; // 2\ngen.next().value; // 3" },
      { name: "sonlu generator", desc: { tr: "return ile generator biter", en: "generator ends with return" }, complexity: "", snippet: "function* fibonacci() {\n  let [a, b] = [0, 1];\n  while (true) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\n\n// İlk 10 fibonacci:\nconst fib = fibonacci();\nconst first10 = Array.from({length: 10}, () => fib.next().value);\n// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]" },
      { name: "yield* (delegate)", desc: { tr: "Başka iterable'a delege et", en: "Delegate to another iterable" }, complexity: "", snippet: "function* flatten(arr) {\n  for (const item of arr) {\n    if (Array.isArray(item)) yield* flatten(item); // recursive!\n    else yield item;\n  }\n}\n\n[...flatten([1, [2, [3, 4]], 5])]; // [1, 2, 3, 4, 5]" },
      { name: "generator'a değer gönder", desc: { tr: "next(value) ile generator'a input", en: "Input to generator via next(value)" }, complexity: "", snippet: "function* accumulator() {\n  let total = 0;\n  while (true) {\n    const n = yield total; // yield hem üretir hem alır\n    total += n ?? 0;\n  }\n}\n\nconst acc = accumulator();\nacc.next();    // { value: 0, done: false } — başlatır\nacc.next(10);  // { value: 10, done: false }\nacc.next(5);   // { value: 15, done: false }" },
    ]},
    { label: { tr: "async iterators", en: "async iterators" }, methods: [
      { name: "async generator (async function*)", desc: { tr: "Async veri akışı için", en: "For async data streams" }, complexity: "", snippet: "async function* paginate(url) {\n  let page = 1;\n  while (true) {\n    const res  = await fetch(`${url}?page=${page}`);\n    const data = await res.json();\n    if (!data.items.length) return;\n    yield data.items;\n    page++;\n  }\n}\n\nfor await (const items of paginate('/api/posts')) {\n  console.log(items);\n}" },
      { name: "for await...of", desc: { tr: "Async iterable döngüsü", en: "Async iterable loop" }, complexity: "", snippet: "async function processStream(stream) {\n  for await (const chunk of stream) {\n    process(chunk);\n  }\n}" },
    ]},
    { label: { tr: "pratik kullanım", en: "practical usage" }, methods: [
      { name: "lazy range", desc: { tr: "Belleğe yüklemeden büyük aralık", en: "Large range without loading into memory" }, complexity: "O(1) bellek", snippet: "function* range(start, end, step = 1) {\n  for (let i = start; i < end; i += step) yield i;\n}\n\n// 0'dan 1 milyona kadar — sadece 1 sayı bellekte:\nfor (const n of range(0, 1_000_000)) {\n  if (n * n > 1000) { console.log(n); break; }\n}" },
      { name: "tree traversal generator", desc: { tr: "Recursive tree'yi lazy iterate et", en: "Lazy iterate recursive tree" }, complexity: "O(h) bellek", snippet: "function* inorder(root) {\n  if (!root) return;\n  yield* inorder(root.left);\n  yield root.val;\n  yield* inorder(root.right);\n}\n\nfor (const val of inorder(tree)) {\n  if (val > target) break; // erken çık\n}" },
    ]},
  ],
  code: `// Custom linked list iterator
class LinkedList {
  constructor() { this.head = null; }

  append(val) {
    const node = { val, next: null };
    if (!this.head) { this.head = node; return; }
    let cur = this.head;
    while (cur.next) cur = cur.next;
    cur.next = node;
  }

  [Symbol.iterator]() {
    let cur = this.head;
    return {
      next() {
        if (!cur) return { done: true };
        const value = cur.val;
        cur = cur.next;
        return { value, done: false };
      }
    };
  }
}

const list = new LinkedList();
[1,2,3,4,5].forEach(v => list.append(v));
console.log([...list]);        // [1,2,3,4,5]
const [first, , third] = list; // destructuring çalışır`,
  question: {
    title: "Flatten Nested List Iterator (LeetCode 341)",
    difficulty: "medium",
    text: { tr: "İç içe integer listesi için iterator implement et. next() sonraki integer'ı, hasNext() var mı bilgisini döndürür.", en: "Implement an iterator for a nested list of integers. next() returns the next integer, hasNext() returns whether there is one." },
    example: { tr: `Input:  [[1,1],2,[1,1]]
next() → 1,1,2,1,1

Input:  [1,[4,[6]]]
next() → 1,4,6`, en: `Input:  [[1,1],2,[1,1]]
next() → 1,1,2,1,1

Input:  [1,[4,[6]]]
next() → 1,4,6` },
    hint: "Generator ile recursive flatten yaz. hasNext için peek buffer kullan.",
    solution: `class NestedIterator {
  constructor(nestedList) {
    this.gen = this._flatten(nestedList);
    this._next = this.gen.next();
  }

  *_flatten(list) {
    for (const item of list) {
      if (item.isInteger()) yield item.getInteger();
      else yield* this._flatten(item.getList());
    }
  }

  next() {
    const val = this._next.value;
    this._next = this.gen.next();
    return val;
  }

  hasNext() { return !this._next.done; }
}
// Time: O(1) amortized per next()  Space: O(depth)`
  }
};
