export default {
  id: "typescript", label: "TypeScript", tag: { tr: "tip güvenliği", en: "type safety" }, icon: "⬡",
  intro: { tr: `TypeScript, JavaScript'e static typing ekler. LeetCode çözümlerini TS ile yazmak tip hatalarını erken yakalar ve IDE desteğini artırır.

<b>Temel tipler:</b> <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>any</code> (kaçış kapısı), <code>unknown</code> (any'in güvenli hali), <code>never</code> (hiç ulaşılmayan), <code>void</code> (fonksiyon dönüş tipi yok).

<b>any vs unknown:</b> <code>any</code> type checking'i kapatır. <code>unknown</code> tip guard olmadan kullanılamaz — daha güvenli. Production'da <code>any</code>'den kaçın.

<b>Type vs Interface:</b> İkisi de obje tipi tanımlar. <code>interface</code> extend edilebilir (declaration merging). <code>type</code> union/intersection/mapped type için kullan.

<b>Generics:</b> Tipi parametre olarak alır — kod tekrarını önler. <code>&lt;T&gt;</code> placeholder, kullanımda somut tiple dolur. LeetCode'da generic Stack, Queue sınıfları için idealdir.`, en: `TypeScript adds static typing to JavaScript. Writing LeetCode solutions in TS catches type errors early and improves IDE support.

<b>Basic types:</b> <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>any</code> (escape hatch), <code>unknown</code> (safer any), <code>never</code> (never reached), <code>void</code> (no return type).

<b>any vs unknown:</b> <code>any</code> disables type checking. <code>unknown</code> cannot be used without type guards — safer. Avoid <code>any</code> in production.

<b>Type vs Interface:</b> Both define object types. <code>interface</code> is extensible (declaration merging). Use <code>type</code> for union/intersection/mapped types.

<b>Generics:</b> Takes type as parameter — prevents code duplication. <code>&lt;T&gt;</code> is a placeholder, filled with concrete type at usage. Ideal for generic Stack, Queue classes in LeetCode.` },
  groups: [
    { label: { tr: "temel tipler", en: "basic types" }, methods: [
      { name: "string / number / boolean", desc: { tr: "Primitif tipler", en: "Primitive types" }, complexity: "", snippet: "let name: string = 'Hakan';\nlet age: number = 25;\nlet active: boolean = true;" },
      { name: "null / undefined", desc: { tr: "Yokluk değerleri", en: "Absence values" }, complexity: "", snippet: "let x: null = null;\nlet y: undefined = undefined;\n// strictNullChecks açıksa bunları her tipte kullanamassın" },
      { name: "any", desc: { tr: "Type check'i devre dışı bırak (kaçış kapısı)", en: "Disable type checking (escape hatch)" }, complexity: "", snippet: "let x: any = 42;\nx = 'string';   // tamam\nx = {};         // tamam\nx.anything();   // TS hata vermez — tehlikeli!" },
      { name: "unknown", desc: { tr: "any'in güvenli hali — kullanmak için type guard şart", en: "Safer any — type guard required to use" }, complexity: "", snippet: "function process(val: unknown) {\n  if (typeof val === 'string') {\n    val.toUpperCase(); // artık string olarak bilir\n  }\n}" },
      { name: "never", desc: { tr: "Hiçbir zaman ulaşılmayan tip", en: "Type that is never reached" }, complexity: "", snippet: "function throwError(msg: string): never {\n  throw new Error(msg);\n}\n// Exhaustive check:\nfunction assertNever(x: never): never {\n  throw new Error('Unhandled case: ' + x);\n}" },
      { name: "void", desc: { tr: "Dönüş değeri olmayan fonksiyon", en: "Function with no return value" }, complexity: "", snippet: "function log(msg: string): void {\n  console.log(msg);\n}" },
      { name: "object / Object / {}", desc: { tr: "Non-primitive tipler", en: "Non-primitive types" }, complexity: "", snippet: "let obj: object = {};\nlet rec: Record<string,number> = { a: 1 };" },
    ]},
    { label: { tr: "array / tuple / enum", en: "array / tuple / enum" }, methods: [
      { name: "T[] / Array<T>", desc: { tr: "Array tipi", en: "Array type" }, complexity: "", snippet: "const nums: number[] = [1, 2, 3];\nconst strs: Array<string> = ['a', 'b'];\nconst matrix: number[][] = [[1,2],[3,4]];" },
      { name: "[T, U] — tuple", desc: { tr: "Sabit uzunluklu, farklı tipli array", en: "Fixed-length array with different types" }, complexity: "", snippet: "const pair: [string, number] = ['age', 25];\nconst [key, val] = pair;\n// pair[2] // TS hata verir!" },
      { name: "enum Color { Red, Green }", desc: { tr: "İsimli sabit değerler", en: "Named constant values" }, complexity: "", snippet: "enum Direction { Up, Down, Left, Right }\nconst dir: Direction = Direction.Up;\n\n// String enum:\nenum Status { Active = 'active', Idle = 'idle' }" },
      { name: "readonly T[]", desc: { tr: "Değiştirilemez array", en: "Immutable array" }, complexity: "", snippet: "const arr: readonly number[] = [1,2,3];\n// arr.push(4) // TS hata verir!" },
    ]},
    { label: { tr: "type alias / interface", en: "type alias / interface" }, methods: [
      { name: "type Alias = ...", desc: { tr: "Tip takma adı — union/intersection için ideal", en: "Type alias — ideal for union/intersection" }, complexity: "", snippet: "type ID = string | number;\ntype Point = { x: number; y: number };\ntype Callback = (err: Error | null, data: unknown) => void;" },
      { name: "interface Name { }", desc: { tr: "Obje tipi — extend edilebilir", en: "Object type — extensible" }, complexity: "", snippet: "interface User {\n  id: number;\n  name: string;\n  email?: string; // opsiyonel\n  readonly createdAt: Date;\n}" },
      { name: "interface B extends A", desc: { tr: "Interface kalıtımı", en: "Interface inheritance" }, complexity: "", snippet: "interface Animal { name: string; }\ninterface Dog extends Animal {\n  breed: string;\n}" },
      { name: "type C = A & B", desc: { tr: "Intersection type — iki tipi birleştir", en: "Intersection type — combine two types" }, complexity: "", snippet: "type Admin = User & { adminLevel: number };" },
      { name: "type D = A | B", desc: { tr: "Union type — ya A ya B", en: "Union type — either A or B" }, complexity: "", snippet: "type StringOrNum = string | number;\nfunction format(val: StringOrNum) {\n  return String(val);\n}" },
      { name: "type E = 'a' | 'b' | 'c'", desc: { tr: "Literal union type", en: "Literal union type" }, complexity: "", snippet: "type Direction = 'up' | 'down' | 'left' | 'right';\nfunction move(dir: Direction) { ... }" },
    ]},
    { label: { tr: "generics", en: "generics" }, methods: [
      { name: "function fn<T>(x: T): T", desc: { tr: "Generic fonksiyon", en: "Generic function" }, complexity: "", snippet: "function identity<T>(x: T): T { return x; }\nidentity<number>(42);\nidentity('hello'); // tip inference çalışır" },
      { name: "function fn<T extends U>", desc: { tr: "Generic constraint", en: "Generic constraint" }, complexity: "", snippet: "function getLength<T extends { length: number }>(x: T): number {\n  return x.length;\n}\ngetLength('hello'); // 5\ngetLength([1,2,3]); // 3" },
      { name: "interface Box<T> { value: T }", desc: { tr: "Generic interface", en: "Generic interface" }, complexity: "", snippet: "interface Stack<T> {\n  push(item: T): void;\n  pop(): T | undefined;\n  peek(): T | undefined;\n  readonly size: number;\n}" },
      { name: "<T, U> — multiple generics", desc: { tr: "Birden fazla tip parametresi", en: "Multiple type parameters" }, complexity: "", snippet: "function zip<T, U>(a: T[], b: U[]): [T, U][] {\n  return a.map((x, i) => [x, b[i]]);\n}\nzip([1,2], ['a','b']); // [[1,'a'],[2,'b']]" },
      { name: "keyof T", desc: { tr: "Tipin key'lerini union olarak al", en: "Get type's keys as union" }, complexity: "", snippet: "function getVal<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\ngetVal({ name: 'Hakan', age: 25 }, 'name'); // 'Hakan'" },
    ]},
    { label: { tr: "utility types", en: "utility types" }, methods: [
      { name: "Partial<T>", desc: { tr: "Tüm alanları opsiyonel yap", en: "Make all fields optional" }, complexity: "", snippet: "interface User { name: string; age: number; }\ntype PartialUser = Partial<User>;\n// { name?: string; age?: number }" },
      { name: "Required<T>", desc: { tr: "Tüm opsiyonelleri zorunlu yap", en: "Make all optionals required" }, complexity: "" },
      { name: "Readonly<T>", desc: { tr: "Tüm alanları readonly yap", en: "Make all fields readonly" }, complexity: "", snippet: "const config: Readonly<Config> = { ... };\n// config.x = 1; // TS hata verir!" },
      { name: "Pick<T, K>", desc: { tr: "Belirli alanları seç", en: "Select specific fields" }, complexity: "", snippet: "type NameOnly = Pick<User, 'name'>;\n// { name: string }" },
      { name: "Omit<T, K>", desc: { tr: "Belirli alanları çıkar", en: "Exclude specific fields" }, complexity: "", snippet: "type WithoutAge = Omit<User, 'age'>;\n// { name: string }" },
      { name: "Record<K, V>", desc: { tr: "Key-value map tipi", en: "Key-value map type" }, complexity: "", snippet: "type FreqMap = Record<string, number>;\nconst freq: FreqMap = {};\nfreq['a'] = 1;" },
      { name: "ReturnType<typeof fn>", desc: { tr: "Fonksiyonun dönüş tipini al", en: "Get function's return type" }, complexity: "", snippet: "function getUser() { return { name: 'x', age: 1 }; }\ntype User = ReturnType<typeof getUser>;\n// { name: string, age: number }" },
      { name: "NonNullable<T>", desc: { tr: "null ve undefined'ı çıkar", en: "Exclude null and undefined" }, complexity: "", snippet: "type T = NonNullable<string | null | undefined>;\n// string" },
    ]},
    { label: { tr: "type guards", en: "type guards" }, methods: [
      { name: "typeof x === 'string'", desc: { tr: "Primitive tip guard", en: "Primitive type guard" }, complexity: "", snippet: "function process(x: string | number) {\n  if (typeof x === 'string') {\n    x.toUpperCase(); // string olarak bilir\n  } else {\n    x.toFixed(2);   // number olarak bilir\n  }\n}" },
      { name: "x instanceof Y", desc: { tr: "Class instance tip guard", en: "Class instance type guard" }, complexity: "", snippet: "function handle(e: Error | string) {\n  if (e instanceof Error) console.log(e.message);\n  else console.log(e);\n}" },
      { name: "x is T — type predicate", desc: { tr: "Custom type guard fonksiyonu", en: "Custom type guard function" }, complexity: "", snippet: "function isString(x: unknown): x is string {\n  return typeof x === 'string';\n}\nif (isString(val)) val.toUpperCase();" },
      { name: "'field' in obj", desc: { tr: "Discriminated union kontrolü", en: "Discriminated union check" }, complexity: "", snippet: "type Cat = { meow: () => void };\ntype Dog = { bark: () => void };\nfunction speak(pet: Cat | Dog) {\n  if ('meow' in pet) pet.meow();\n  else pet.bark();\n}" },
    ]},
  ],
  code: `// Generic Stack sınıfı — TypeScript
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items.at(-1);
  }

  get size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

const stack = new Stack<number>();
stack.push(1); stack.push(2);
stack.peek(); // 2
stack.pop();  // 2`,
  question: {
    title: "Design a Stack With Increment",
    difficulty: "medium",
    text: { tr: "TypeScript ile Stack sınıfı tasarla. push(x), pop(), increment(k, val) metodları olsun. increment: stack'in alt k elemanına val ekle.", en: "Design a Stack class in TypeScript with push(x), pop(), increment(k, val) methods. increment: add val to the bottom k elements of the stack." },
    example: { tr: `const s = new CustomStack(3);
s.push(1); s.push(2); s.push(3);
s.increment(2, 100); // alt 2 elemana 100 ekle
s.pop(); // 3
s.pop(); // 102
s.pop(); // 101`, en: `const s = new CustomStack(3);
s.push(1); s.push(2); s.push(3);
s.increment(2, 100); // add 100 to bottom 2 elements
s.pop(); // 3
s.pop(); // 102
s.pop(); // 101` },
    hint: { tr: "lazy increment: her pop'ta increment array'inden ekle, sonra sıfırla", en: "lazy increment: add from increment array on each pop, then reset" },
    solution: `class CustomStack {
  private stack: number[];
  private inc: number[];
  private maxSize: number;

  constructor(maxSize: number) {
    this.stack = [];
    this.inc = [];
    this.maxSize = maxSize;
  }

  push(x: number): void {
    if (this.stack.length < this.maxSize) {
      this.stack.push(x);
      this.inc.push(0);
    }
  }

  pop(): number {
    const i = this.stack.length - 1;
    if (i < 0) return -1;
    if (i > 0) this.inc[i - 1] += this.inc[i];
    return this.stack.pop()! + this.inc.pop()!;
  }

  increment(k: number, val: number): void {
    const i = Math.min(k, this.stack.length) - 1;
    if (i >= 0) this.inc[i] += val;
  }
}
// Time: O(1) tüm operasyonlar  Space: O(n)`
  }
};
