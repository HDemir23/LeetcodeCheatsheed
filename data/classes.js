export default {
  id: "classes", label: "OOP / Classes", tag: "class, extends, super", icon: "◫",
  intro: `ES6 class sözdizimi JavaScript'in prototype tabanlı kalıtımını sarmalar. LeetCode'da tasarım sorularında (LRU Cache, Design HashMap) ve veri yapısı implementasyonlarında kullanılır.

<b>Class temel yapısı:</b> constructor, instance metodlar, static metodlar. <code>this</code> her zaman instance'ı gösterir.

<b>Kalıtım (extends):</b> <code>super()</code> parent constructor'ı çağırır — zorunlu. <code>super.method()</code> parent metodunu çağırır.

<b>Private alanlar (#):</b> ES2022 ile gerçek private. Dışarıdan erişilemez, alt sınıf bile erişemez.

<b>Getter/Setter:</b> Computed property gibi davranır. Validation, lazy computation için kullanılır.`,
  groups: [
    { label: "temel class", methods: [
      { name: "class tanımı", desc: "Constructor + instance metod", complexity: "", snippet: "class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n\n  speak() {\n    return `${this.name} ses çıkarır`;\n  }\n\n  toString() {\n    return `Animal(${this.name})`;\n  }\n}" },
      { name: "static metod/property", desc: "Instance olmadan çağrılır", complexity: "", snippet: "class MathHelper {\n  static PI = 3.14159;\n\n  static add(a, b) { return a + b; }\n  static max(...nums) { return Math.max(...nums); }\n}\n\nMathHelper.add(1, 2);   // 3\nMathHelper.PI;          // 3.14159" },
      { name: "getter / setter", desc: "Property gibi kullan, metod gibi çalışır", complexity: "", snippet: "class Circle {\n  constructor(radius) {\n    this._r = radius;\n  }\n\n  get area()   { return Math.PI * this._r ** 2; }\n  get radius() { return this._r; }\n  set radius(v) {\n    if (v < 0) throw new Error('negative');\n    this._r = v;\n  }\n}\n\nconst c = new Circle(5);\nc.area;      // getter — parantez yok!\nc.radius = 3; // setter" },
      { name: "private alan (#)", desc: "Gerçek encapsulation — dışarıdan erişilemez", complexity: "", snippet: "class BankAccount {\n  #balance = 0;      // private field\n  #owner;\n\n  constructor(owner, initial) {\n    this.#owner   = owner;\n    this.#balance = initial;\n  }\n\n  deposit(n)  { this.#balance += n; }\n  get balance() { return this.#balance; }\n}\n\nconst acc = new BankAccount('Ali', 100);\nacc.#balance; // SyntaxError!" },
    ]},
    { label: "kalıtım (extends)", methods: [
      { name: "extends + super()", desc: "Alt sınıf constructor'da super() zorunlu", complexity: "", snippet: "class Dog extends Animal {\n  constructor(name, breed) {\n    super(name);        // parent constructor\n    this.breed = breed;\n  }\n\n  speak() {\n    return `${this.name} havlar!`;\n  }\n\n  info() {\n    return super.speak() + ` (${this.breed})`; // parent metod\n  }\n}" },
      { name: "instanceof kontrolü", desc: "Kalıtım zincirini kontrol et", complexity: "", snippet: "const d = new Dog('Rex', 'Poodle');\nd instanceof Dog;    // true\nd instanceof Animal; // true (kalıtım!)\nd.constructor === Dog; // true" },
      { name: "abstract pattern", desc: "JS'te abstract yok — throw ile simüle", complexity: "", snippet: "class Shape {\n  area() {\n    throw new Error('area() must be implemented');\n  }\n\n  describe() {\n    return `Area: ${this.area()}`; // polymorphism\n  }\n}\n\nclass Rect extends Shape {\n  constructor(w, h) { super(); this.w = w; this.h = h; }\n  area() { return this.w * this.h; }\n}" },
      { name: "mixin pattern", desc: "Çoklu kalıtım için Object.assign mixini", complexity: "", snippet: "const Serializable = (Base) => class extends Base {\n  serialize()   { return JSON.stringify(this); }\n  static parse(s) { return Object.assign(new this(), JSON.parse(s)); }\n};\n\nconst Loggable = (Base) => class extends Base {\n  log() { console.log(this.toString()); }\n};\n\nclass User extends Loggable(Serializable(Animal)) {}" },
    ]},
    { label: "LeetCode design soruları", methods: [
      { name: "class template (design)", desc: "LeetCode design soru şablonu", complexity: "", snippet: "class MyDataStructure {\n  constructor(param) {\n    // initialize\n  }\n\n  insert(val) { /* ... */ }\n  delete(val) { /* ... */ }\n  search(val) { /* ... */ }\n}\n\n// Usage:\nconst obj = new MyDataStructure(10);\nobj.insert(1);\nobj.search(1); // true" },
      { name: "Node class pattern", desc: "Tree/List/Trie node'ları için", complexity: "", snippet: "class TreeNode {\n  constructor(val = 0, left = null, right = null) {\n    this.val   = val;\n    this.left  = left;\n    this.right = right;\n  }\n}\n\nclass ListNode {\n  constructor(val = 0, next = null) {\n    this.val  = val;\n    this.next = next;\n  }\n}" },
    ]},
  ],
  code: `// OOP örneği — Stack implementasyonu
class Stack {
  #data = [];

  push(val)  { this.#data.push(val); }
  pop()      { return this.#data.pop(); }
  peek()     { return this.#data.at(-1); }
  get size() { return this.#data.length; }
  isEmpty()  { return this.#data.length === 0; }
}

// MinStack — LeetCode 155
class MinStack extends Stack {
  #minStack = [];

  push(val) {
    super.push(val);
    const min = this.#minStack.at(-1) ?? Infinity;
    this.#minStack.push(Math.min(min, val));
  }

  pop() {
    this.#minStack.pop();
    return super.pop();
  }

  getMin() { return this.#minStack.at(-1); }
}`,
  question: {
    title: "Design HashMap (LeetCode 706)",
    difficulty: "easy",
    text: "Chaining (array of linked lists) kullanarak HashMap tasarla. put, get, remove O(1) ortalama.",
    example: `map.put(1, 10)\nmap.put(2, 20)\nmap.get(1)    → 10\nmap.remove(1)\nmap.get(1)    → -1`,
    hint: "Bucket size (genellikle asal sayı 1009) seç. Her bucket bir dizi. key % size ile bucket bul.",
    solution: `class MyHashMap {
  constructor() {
    this.size = 1009;
    this.buckets = Array.from({length: this.size}, () => []);
  }
  _idx(key) { return key % this.size; }

  put(key, val) {
    const b = this.buckets[this._idx(key)];
    const i = b.findIndex(([k]) => k === key);
    if (i >= 0) b[i][1] = val;
    else b.push([key, val]);
  }

  get(key) {
    const pair = this.buckets[this._idx(key)].find(([k]) => k === key);
    return pair ? pair[1] : -1;
  }

  remove(key) {
    const b = this.buckets[this._idx(key)];
    const i = b.findIndex(([k]) => k === key);
    if (i >= 0) b.splice(i, 1);
  }
}
// Time: O(1) avg  Space: O(n)`
  }
};
