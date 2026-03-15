export default {
  id: "typescript", label: "TypeScript", tag: "type safety", icon: "⬡",
  intro: `TypeScript, JavaScript'e static typing ekler. LeetCode çözümlerini TS ile yazmak tip hatalarını erken yakalar ve IDE desteğini artırır.

<b>Temel tipler:</b> <code>string</code>, <code>number</code>, <code>boolean</code>, <code>null</code>, <code>undefined</code>, <code>any</code> (kaçış kapısı), <code>unknown</code> (any'in güvenli hali), <code>never</code> (hiç ulaşılmayan), <code>void</code> (fonksiyon dönüş tipi yok).

<b>any vs unknown:</b> <code>any</code> type checking'i kapatır. <code>unknown</code> tip guard olmadan kullanılamaz — daha güvenli. Production'da <code>any</code>'den kaçın.

<b>Type vs Interface:</b> İkisi de obje tipi tanımlar. <code>interface</code> extend edilebilir (declaration merging). <code>type</code> union/intersection/mapped type için kullan.

<b>Generics:</b> Tipi parametre olarak alır — kod tekrarını önler. <code>&lt;T&gt;</code> placeholder, kullanımda somut tiple dolur. LeetCode'da generic Stack, Queue sınıfları için idealdir.`,
  groups: [
    { label: "temel tipler", methods: [
      { name: "string / number / boolean", desc: "Primitif tipler", complexity: "", snippet: "let name: string = 'Hakan';\nlet age: number = 25;\nlet active: boolean = true;" },
      { name: "null / undefined", desc: "Yokluk değerleri", complexity: "", snippet: "let x: null = null;\nlet y: undefined = undefined;\n// strictNullChecks açıksa bunları her tipte kullanamassın" },
      { name: "any", desc: "Type check'i devre dışı bırak (kaçış kapısı)", complexity: "", snippet: "let x: any = 42;\nx = 'string';   // tamam\nx = {};         // tamam\nx.anything();   // TS hata vermez — tehlikeli!" },
      { name: "unknown", desc: "any'in güvenli hali — kullanmak için type guard şart", complexity: "", snippet: "function process(val: unknown) {\n  if (typeof val === 'string') {\n    val.toUpperCase(); // artık string olarak bilir\n  }\n}" },
      { name: "never", desc: "Hiçbir zaman ulaşılmayan tip", complexity: "", snippet: "function throwError(msg: string): never {\n  throw new Error(msg);\n}\n// Exhaustive check:\nfunction assertNever(x: never): never {\n  throw new Error('Unhandled case: ' + x);\n}" },
      { name: "void", desc: "Dönüş değeri olmayan fonksiyon", complexity: "", snippet: "function log(msg: string): void {\n  console.log(msg);\n}" },
      { name: "object / Object / {}", desc: "Non-primitive tipler", complexity: "", snippet: "let obj: object = {};\nlet rec: Record<string,number> = { a: 1 };" },
    ]},
    { label: "array / tuple / enum", methods: [
      { name: "T[] / Array<T>", desc: "Array tipi", complexity: "", snippet: "const nums: number[] = [1, 2, 3];\nconst strs: Array<string> = ['a', 'b'];\nconst matrix: number[][] = [[1,2],[3,4]];" },
      { name: "[T, U] — tuple", desc: "Sabit uzunluklu, farklı tipli array", complexity: "", snippet: "const pair: [string, number] = ['age', 25];\nconst [key, val] = pair;\n// pair[2] // TS hata verir!" },
      { name: "enum Color { Red, Green }", desc: "İsimli sabit değerler", complexity: "", snippet: "enum Direction { Up, Down, Left, Right }\nconst dir: Direction = Direction.Up;\n\n// String enum:\nenum Status { Active = 'active', Idle = 'idle' }" },
      { name: "readonly T[]", desc: "Değiştirilemez array", complexity: "", snippet: "const arr: readonly number[] = [1,2,3];\n// arr.push(4) // TS hata verir!" },
    ]},
    { label: "type alias / interface", methods: [
      { name: "type Alias = ...", desc: "Tip takma adı — union/intersection için ideal", complexity: "", snippet: "type ID = string | number;\ntype Point = { x: number; y: number };\ntype Callback = (err: Error | null, data: unknown) => void;" },
      { name: "interface Name { }", desc: "Obje tipi — extend edilebilir", complexity: "", snippet: "interface User {\n  id: number;\n  name: string;\n  email?: string; // opsiyonel\n  readonly createdAt: Date;\n}" },
      { name: "interface B extends A", desc: "Interface kalıtımı", complexity: "", snippet: "interface Animal { name: string; }\ninterface Dog extends Animal {\n  breed: string;\n}" },
      { name: "type C = A & B", desc: "Intersection type — iki tipi birleştir", complexity: "", snippet: "type Admin = User & { adminLevel: number };" },
      { name: "type D = A | B", desc: "Union type — ya A ya B", complexity: "", snippet: "type StringOrNum = string | number;\nfunction format(val: StringOrNum) {\n  return String(val);\n}" },
      { name: "type E = 'a' | 'b' | 'c'", desc: "Literal union type", complexity: "", snippet: "type Direction = 'up' | 'down' | 'left' | 'right';\nfunction move(dir: Direction) { ... }" },
    ]},
    { label: "generics", methods: [
      { name: "function fn<T>(x: T): T", desc: "Generic fonksiyon", complexity: "", snippet: "function identity<T>(x: T): T { return x; }\nidentity<number>(42);\nidentity('hello'); // tip inference çalışır" },
      { name: "function fn<T extends U>", desc: "Generic constraint", complexity: "", snippet: "function getLength<T extends { length: number }>(x: T): number {\n  return x.length;\n}\ngetLength('hello'); // 5\ngetLength([1,2,3]); // 3" },
      { name: "interface Box<T> { value: T }", desc: "Generic interface", complexity: "", snippet: "interface Stack<T> {\n  push(item: T): void;\n  pop(): T | undefined;\n  peek(): T | undefined;\n  readonly size: number;\n}" },
      { name: "<T, U> — multiple generics", desc: "Birden fazla tip parametresi", complexity: "", snippet: "function zip<T, U>(a: T[], b: U[]): [T, U][] {\n  return a.map((x, i) => [x, b[i]]);\n}\nzip([1,2], ['a','b']); // [[1,'a'],[2,'b']]" },
      { name: "keyof T", desc: "Tipin key'lerini union olarak al", complexity: "", snippet: "function getVal<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\ngetVal({ name: 'Hakan', age: 25 }, 'name'); // 'Hakan'" },
    ]},
    { label: "utility types", methods: [
      { name: "Partial<T>", desc: "Tüm alanları opsiyonel yap", complexity: "", snippet: "interface User { name: string; age: number; }\ntype PartialUser = Partial<User>;\n// { name?: string; age?: number }" },
      { name: "Required<T>", desc: "Tüm opsiyonelleri zorunlu yap", complexity: "" },
      { name: "Readonly<T>", desc: "Tüm alanları readonly yap", complexity: "", snippet: "const config: Readonly<Config> = { ... };\n// config.x = 1; // TS hata verir!" },
      { name: "Pick<T, K>", desc: "Belirli alanları seç", complexity: "", snippet: "type NameOnly = Pick<User, 'name'>;\n// { name: string }" },
      { name: "Omit<T, K>", desc: "Belirli alanları çıkar", complexity: "", snippet: "type WithoutAge = Omit<User, 'age'>;\n// { name: string }" },
      { name: "Record<K, V>", desc: "Key-value map tipi", complexity: "", snippet: "type FreqMap = Record<string, number>;\nconst freq: FreqMap = {};\nfreq['a'] = 1;" },
      { name: "ReturnType<typeof fn>", desc: "Fonksiyonun dönüş tipini al", complexity: "", snippet: "function getUser() { return { name: 'x', age: 1 }; }\ntype User = ReturnType<typeof getUser>;\n// { name: string, age: number }" },
      { name: "NonNullable<T>", desc: "null ve undefined'ı çıkar", complexity: "", snippet: "type T = NonNullable<string | null | undefined>;\n// string" },
    ]},
    { label: "type guards", methods: [
      { name: "typeof x === 'string'", desc: "Primitive tip guard", complexity: "", snippet: "function process(x: string | number) {\n  if (typeof x === 'string') {\n    x.toUpperCase(); // string olarak bilir\n  } else {\n    x.toFixed(2);   // number olarak bilir\n  }\n}" },
      { name: "x instanceof Y", desc: "Class instance tip guard", complexity: "", snippet: "function handle(e: Error | string) {\n  if (e instanceof Error) console.log(e.message);\n  else console.log(e);\n}" },
      { name: "x is T — type predicate", desc: "Custom type guard fonksiyonu", complexity: "", snippet: "function isString(x: unknown): x is string {\n  return typeof x === 'string';\n}\nif (isString(val)) val.toUpperCase();" },
      { name: "'field' in obj", desc: "Discriminated union kontrolü", complexity: "", snippet: "type Cat = { meow: () => void };\ntype Dog = { bark: () => void };\nfunction speak(pet: Cat | Dog) {\n  if ('meow' in pet) pet.meow();\n  else pet.bark();\n}" },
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
    text: "TypeScript ile Stack sınıfı tasarla. push(x), pop(), increment(k, val) metodları olsun. increment: stack'in alt k elemanına val ekle.",
    example: `const s = new CustomStack(3);\ns.push(1); s.push(2); s.push(3);\ns.increment(2, 100); // alt 2 elemana 100 ekle\ns.pop(); // 3\ns.pop(); // 102\ns.pop(); // 101`,
    hint: "lazy increment: her pop'ta increment array'inden ekle, sonra sıfırla",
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
