export default {
  id: "functions", label: "Functions", tag: "closure / async", icon: "ƒ",
  intro: `JS'te fonksiyonlar "first-class citizen" — değişkene atanabilir, parametre geçilebilir, döndürülebilir. Bu esneklik güçlü pattern'lere kapı açar.

<b>Function tipleri:</b> Declaration (hoisting var), Expression (değişkene atama, hoisting yok), Arrow (kısa syntax, kendi <code>this</code>'i yok). LeetCode'da arrow function tercih et.

<b>Closure:</b> İç fonksiyon, dış fonksiyonun scope'una erişir — çağrı bittikten sonra bile. Memoization, counter, once() gibi pattern'lerin temeli.

<b>call / apply / bind:</b> <code>call(ctx, a, b)</code> anında çağırır. <code>apply(ctx, [a,b])</code> array ile çağırır. <code>bind(ctx)</code> yeni fonksiyon döner (bağlı ama çağırmaz).

<b>Async/Await:</b> Promise tabanlı async kodu synchronous gibi yazar. <code>await</code> sadece <code>async</code> fonksiyon içinde. <code>Promise.all</code> paralel, <code>Promise.allSettled</code> hepsi bitince, <code>Promise.race</code> ilk biten.`,
  groups: [
    { label: "function tipleri", methods: [
      { name: "function name() { }", desc: "Declaration — hoisting var, her yerde çağır", complexity: "", snippet: "// Hoisting: tanımdan önce çağrılabilir!\ngreet(); // çalışır!\nfunction greet() { return 'merhaba'; }" },
      { name: "const fn = function() { }", desc: "Expression — hoisting yok", complexity: "", snippet: "// Hoisting yok: tanımdan önce çağıramazsın\nconst add = function(a, b) { return a + b; };\nadd(1, 2); // 3" },
      { name: "const fn = () => { }", desc: "Arrow function — kendi this'i yok", complexity: "", snippet: "const add = (a, b) => a + b;       // tek ifade: implicit return\nconst square = x => x * x;          // tek param: parantez opsiyonel\nconst getObj = () => ({ key: 1 });  // obje dönerken parantez şart!" },
      { name: "function* gen() { yield }", desc: "Generator function", complexity: "", snippet: "function* range(start, end) {\n  for (let i = start; i < end; i++) yield i;\n}\nfor (const n of range(0, 5)) console.log(n); // 0,1,2,3,4" },
      { name: "async function fn() { }", desc: "Async function — Promise döner", complexity: "", snippet: "async function fetchUser(id) {\n  const res = await fetch('/api/user/' + id);\n  return res.json();\n}" },
    ]},
    { label: "parametreler", methods: [
      { name: "function fn(a, b = 0)", desc: "Default parametre", complexity: "", snippet: "function greet(name, greeting = 'Merhaba') {\n  return greeting + ' ' + name;\n}\ngreet('Hakan');          // 'Merhaba Hakan'\ngreet('Hakan', 'Selam'); // 'Selam Hakan'" },
      { name: "function fn(...rest)", desc: "Rest params — geri kalanları array'e topla", complexity: "", snippet: "function sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nsum(1, 2, 3, 4); // 10" },
      { name: "function fn({a, b})", desc: "Object destructuring param", complexity: "", snippet: "function display({ name, age = 0 }) {\n  return name + ' (' + age + ')';\n}\ndisplay({ name: 'Hakan', age: 25 });" },
      { name: "function fn([a, b])", desc: "Array destructuring param", complexity: "", snippet: "function head([first, ...rest]) {\n  return { first, rest };\n}\nhead([1, 2, 3]); // { first:1, rest:[2,3] }" },
      { name: "arguments (eski yöntem)", desc: "Arrow olmayan fonksiyonlarda args objesi", complexity: "", snippet: "function oldStyle() {\n  console.log(arguments[0]); // ilk arg\n  // Arrow function'da arguments YOKTUR!\n}" },
    ]},
    { label: "closure / higher-order", methods: [
      { name: "closure", desc: "İç fonksiyon dış scope'a erişir", complexity: "", snippet: "function counter(start = 0) {\n  let count = start;\n  return {\n    inc: () => ++count,\n    dec: () => --count,\n    get: () => count,\n  };\n}\nconst c = counter(5);\nc.inc(); // 6\nc.inc(); // 7\nc.get(); // 7" },
      { name: "memoize pattern", desc: "Hesaplanan sonuçları cache'le", complexity: "", snippet: "function memoize(fn) {\n  const cache = new Map();\n  return (...args) => {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn(...args);\n    cache.set(key, result);\n    return result;\n  };\n}\nconst memoFib = memoize(fib);" },
      { name: "once(fn)", desc: "Sadece bir kez çalıştır", complexity: "", snippet: "function once(fn) {\n  let called = false, result;\n  return (...args) => {\n    if (!called) { called = true; result = fn(...args); }\n    return result;\n  };\n}" },
      { name: "curry(fn)", desc: "Argümanları birer birer al", complexity: "", snippet: "const add = a => b => a + b;\nconst add5 = add(5);\nadd5(3); // 8\nadd5(7); // 12" },
      { name: "IIFE", desc: "Anında çalışan fonksiyon ifadesi", complexity: "", snippet: "const result = (() => {\n  const x = 10;\n  return x * x;\n})(); // 100" },
      { name: "compose / pipe", desc: "Fonksiyonları zincirle", complexity: "", snippet: "const pipe = (...fns) => x => fns.reduce((v, f) => f(v), x);\nconst process = pipe(trim, toLowerCase, addPrefix);" },
    ]},
    { label: "call / apply / bind", methods: [
      { name: "fn.call(ctx, a, b)", desc: "this bağla, anında çağır", complexity: "", snippet: "function greet(greeting) {\n  return greeting + ' ' + this.name;\n}\ngreet.call({ name: 'Hakan' }, 'Merhaba'); // 'Merhaba Hakan'" },
      { name: "fn.apply(ctx, [a, b])", desc: "this bağla, args array ile çağır", complexity: "", snippet: "Math.max.apply(null, [1, 2, 3]); // 3\n// Artık spread tercih edilir: Math.max(...arr)" },
      { name: "fn.bind(ctx, a)", desc: "Yeni bağlı fonksiyon döner (çağırmaz)", complexity: "", snippet: "const boundGreet = greet.bind({ name: 'Hakan' });\nboundGreet('Selam'); // 'Selam Hakan'\n// Partial application da yapılabilir:\nconst double = multiply.bind(null, 2);\ndouble(5); // 10" },
    ]},
    { label: "async / promise", methods: [
      { name: "async / await", desc: "Promise'i synchronous gibi yaz", complexity: "", snippet: "async function getData() {\n  try {\n    const res = await fetch(url);\n    const data = await res.json();\n    return data;\n  } catch (e) {\n    console.error('Hata:', e.message);\n  }\n}" },
      { name: "Promise.all([...])", desc: "Hepsi çözülünce — biri reject → hepsi fail", complexity: "", snippet: "const [user, posts] = await Promise.all([\n  fetchUser(id),\n  fetchPosts(id),\n]);" },
      { name: "Promise.allSettled([...])", desc: "Hepsi bitince, fail olsa bile", complexity: "", snippet: "const results = await Promise.allSettled([p1, p2, p3]);\nresults.forEach(r => {\n  if (r.status === 'fulfilled') use(r.value);\n  else log(r.reason);\n});" },
      { name: "Promise.race([...])", desc: "İlk biten (fulfilled veya rejected)", complexity: "" },
      { name: "Promise.any([...])", desc: "İlk fulfilled olan (hepsi fail → AggregateError)", complexity: "" },
      { name: "new Promise((res, rej) => {})", desc: "Manuel Promise yarat", complexity: "", snippet: "function delay(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\nawait delay(1000); // 1 saniye bekle" },
    ]},
  ],
  code: `// Closure + memoize — LeetCode 2623
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// Kullanım:
const memoAdd = memoize((a, b) => a + b);
memoAdd(2, 3); // 5 — hesaplandı
memoAdd(2, 3); // 5 — cache'den geldi`,
  question: {
    title: "Memoize (LeetCode 2623)",
    difficulty: "medium",
    text: "Bir fonksiyon alıp memoize edilmiş versiyonunu döndüren higher-order fonksiyon yaz. Aynı argümanlarla çağrıldığında cached sonucu döndürsün.",
    example: `const memoFn = memoize((a, b) => a + b);\nmemoFn(2, 3); // 5, hesaplandı\nmemoFn(2, 3); // 5, cache'den\nmemoFn(1, 2); // 3, hesaplandı`,
    hint: "Map + JSON.stringify(args) ile key üret, cache.has kontrolü yap",
    solution: `function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
// Time: O(1) cached  Space: O(unique calls)`
  }
};
