export default {
  id: "jssyntax", label: "JS Syntax", tag: { tr: "kontrol akışı", en: "control flow" }, icon: "⋮",
  intro: { tr: `JS'in temel kontrol yapıları — bunlar olmadan kod yazamazsın. Loop, koşul, hata yönetimi, tip dönüşümleri.

<b>Döngüler:</b> <code>for...of</code> iterable'ları (array, string, Map, Set) iterate eder. <code>for...in</code> object key'lerini döner — array'de kullanma. <code>while(true) + break</code> input loop veya retry pattern'i için kullanışlı.

<b>Switch/Case:</b> <code>break</code> unutulursa fall-through olur. Birden fazla case aynı bloğa düşebilir (fall-through trick). Obje lookup genellikle daha temiz alternatif.

<b>try/catch/finally:</b> <code>finally</code> her zaman çalışır — return bile olsa. <code>throw</code> herhangi bir değer fırlatabilir ama <code>new Error()</code> best practice. <code>e.message</code>, <code>e.name</code>, <code>e.stack</code> ile detay al.

<b>Nullish vs OR:</b> <code>??</code> sadece null/undefined kontrol eder — 0 ve '' geçerli sayılır. <code>||</code> tüm falsy değerlere tepki verir. <code>?.</code> optional chaining ile null-safe erişim sağla.`,
  en: `JS core control structures — you can't code without these. Loops, conditionals, error handling, type conversions.

<b>Loops:</b> <code>for...of</code> iterates iterables (array, string, Map, Set). <code>for...in</code> returns object keys — don't use on arrays. <code>while(true) + break</code> is useful for input loops or retry patterns.

<b>Switch/Case:</b> Forgetting <code>break</code> causes fall-through. Multiple cases can fall into the same block (fall-through trick). Object lookup is often a cleaner alternative.

<b>try/catch/finally:</b> <code>finally</code> always runs — even with return. <code>throw</code> can throw any value but <code>new Error()</code> is best practice. Get details with <code>e.message</code>, <code>e.name</code>, <code>e.stack</code>.

<b>Nullish vs OR:</b> <code>??</code> only checks null/undefined — 0 and '' are valid. <code>||</code> reacts to all falsy values. Use <code>?.</code> optional chaining for null-safe access.` },
  groups: [
    { label: { tr: "döngüler", en: "loops" }, methods: [
      { name: "for (let i=0; i<n; i++)", desc: { tr: "Klasik index döngüsü", en: "Classic index loop" }, complexity: "", snippet: "for (let i = 0; i < arr.length; i++) {\n  console.log(i, arr[i]);\n}" },
      { name: "for (const x of iter)", desc: { tr: "Array/String/Map/Set iterate", en: "Iterate Array/String/Map/Set" }, complexity: "", snippet: "for (const x of [1,2,3]) console.log(x);\nfor (const c of 'hello') console.log(c);\nfor (const [k,v] of map) console.log(k, v);" },
      { name: "for (const k in obj)", desc: { tr: "Object key'leri döner — array'de kullanma!", en: "Returns object keys — don't use on arrays!" }, complexity: "", snippet: "const obj = {a:1, b:2};\nfor (const k in obj) console.log(k, obj[k]);\n// ⚠️ DON'T use on arrays — prototype keys may appear!" },
      { name: "while (condition)", desc: { tr: "Koşul true olduğu sürece", en: "While condition is true" }, complexity: "", snippet: "let i = 0;\nwhile (i < 5) { console.log(i); i++; }" },
      { name: "do { } while (cond)", desc: { tr: "En az 1 kez çalışır", en: "Runs at least once" }, complexity: "", snippet: "let i = 0;\ndo {\n  console.log(i++);\n} while (i < 3);" },
      { name: "while (true) { ... break }", desc: { tr: "Sonsuz döngü + break ile çık", en: "Infinite loop + break to exit" }, complexity: "", snippet: "while (true) {\n  const val = getNext();\n  if (!val) break;\n  process(val);\n}" },
      { name: "break / continue", desc: { tr: "Döngüden çık / sonraki iterasyona atla", en: "Exit loop / skip to next iteration" }, complexity: "", snippet: "for (let i = 0; i < 10; i++) {\n  if (i % 2 === 0) continue; // skip even\n  if (i > 7) break;          // stop after 7\n  console.log(i); // 1,3,5,7\n}" },
      { name: "for (let i=n-1; i>=0; i--)", desc: { tr: "Ters yönde döngü", en: "Reverse direction loop" }, complexity: "", snippet: "for (let i = arr.length - 1; i >= 0; i--) {\n  console.log(arr[i]);\n}" },
    ]},
    { label: { tr: "switch / case", en: "switch / case" }, methods: [
      { name: "switch (x) { case v: break }", desc: { tr: "Çoklu değer karşılaştırma", en: "Multiple value comparison" }, complexity: "", snippet: "switch (status) {\n  case 200: console.log('OK'); break;\n  case 404: console.log('Not Found'); break;\n  default:  console.log('Unknown');\n}" },
      { name: "fall-through (break olmadan)", desc: { tr: "Birden fazla case aynı blok", en: "Multiple cases in same block" }, complexity: "", snippet: "switch (day) {\n  case 'Sat':\n  case 'Sun':\n    console.log('weekend'); // both fall here\n    break;\n  default:\n    console.log('weekday');\n}" },
      { name: "switch (true) { case expr: }", desc: { tr: "Koşul tabanlı switch", en: "Condition-based switch" }, complexity: "", snippet: "switch (true) {\n  case x < 0:   console.log('negative'); break;\n  case x === 0: console.log('zero'); break;\n  case x > 0:   console.log('positive'); break;\n}" },
      { name: "obje lookup (switch alternatifi)", desc: { tr: "Daha temiz dispatch pattern", en: "Cleaner dispatch pattern" }, complexity: "", snippet: "const actions = {\n  start: () => 'started',\n  stop:  () => 'stopped',\n  reset: () => 'reset',\n};\nconst result = (actions[cmd] ?? (() => 'unknown'))();" },
    ]},
    { label: { tr: "hata yönetimi", en: "error handling" }, methods: [
      { name: "try { } catch (e) { }", desc: { tr: "Hata yakala", en: "Catch errors" }, complexity: "", snippet: "try {\n  const data = JSON.parse(rawJson);\n} catch (e) {\n  console.error(e.name);    // 'SyntaxError'\n  console.error(e.message); // detail message\n}" },
      { name: "try / catch / finally", desc: { tr: "finally her zaman çalışır (return bile olsa)", en: "finally always runs (even with return)" }, complexity: "", snippet: "function withCleanup() {\n  try {\n    return riskyOp();\n  } catch (e) {\n    return null;\n  } finally {\n    cleanup(); // runs even with return!\n  }\n}" },
      { name: "throw new Error('msg')", desc: { tr: "Temel hata fırlat", en: "Throw basic error" }, complexity: "", snippet: "function divide(a, b) {\n  if (b === 0) throw new Error('Division by zero!');\n  return a / b;\n}" },
      { name: "throw new TypeError(msg)", desc: { tr: "Yanlış tip hatası", en: "Wrong type error" }, complexity: "" },
      { name: "throw new RangeError(msg)", desc: { tr: "Aralık dışı hatası", en: "Out of range error" }, complexity: "" },
      { name: "e.message / e.name / e.stack", desc: { tr: "Error nesne alanları", en: "Error object fields" }, complexity: "", snippet: "try { null.x; } catch(e) {\n  e.name;    // 'TypeError'\n  e.message; // 'Cannot read...'\n  e.stack;   // full stack trace\n}" },
    ]},
    { label: { tr: "tip kontrolü / dönüşüm", en: "type check / conversion" }, methods: [
      { name: "typeof x", desc: { tr: "Tip stringi döner", en: "Returns type string" }, complexity: "", snippet: "typeof 42;           // 'number'\ntypeof 'hi';         // 'string'\ntypeof true;         // 'boolean'\ntypeof undefined;    // 'undefined'\ntypeof null;         // 'object' ← JS bug!\ntypeof [];           // 'object'\ntypeof function(){}; // 'function'" },
      { name: "x instanceof Y", desc: { tr: "Prototype chain kontrolü", en: "Prototype chain check" }, complexity: "", snippet: "[] instanceof Array;        // true\n[] instanceof Object;       // true\nnew Date() instanceof Date; // true\n'' instanceof String;       // false ← primitive!" },
      { name: "Number(x)", desc: { tr: "Sayıya çevir", en: "Convert to number" }, complexity: "", snippet: "Number('42');  // 42\nNumber('');    // 0\nNumber(null);  // 0\nNumber(true);  // 1\nNumber('abc'); // NaN" },
      { name: "parseInt(x, 10)", desc: { tr: "Integer parse et — radix şart!", en: "Parse integer — radix required!" }, complexity: "", snippet: "parseInt('42px', 10); // 42\nparseInt('0xff', 16); // 255\n// ⚠️ Without radix, behavior may vary!" },
      { name: "parseFloat(x)", desc: { tr: "Ondalıklı sayıya çevir", en: "Convert to float" }, complexity: "", snippet: "parseFloat('3.14abc'); // 3.14" },
      { name: "String(x) / x.toString(n)", desc: { tr: "String'e çevir / tabana çevir", en: "Convert to string / to base" }, complexity: "", snippet: "String(42);        // '42'\nString(null);      // 'null'\n(255).toString(16); // 'ff' (hex)" },
      { name: "Boolean(x)", desc: { tr: "Falsy değerleri bil!", en: "Know the falsy values!" }, complexity: "", snippet: "// Falsy: false, 0, -0, 0n, '', null, undefined, NaN\nBoolean(0);   // false\nBoolean('');  // false\nBoolean([]);  // true ← NOTE!\nBoolean({});  // true" },
      { name: "isNaN(x) / Number.isNaN(x)", desc: { tr: "NaN kontrolü — Number.isNaN daha güvenli", en: "NaN check — Number.isNaN is safer" }, complexity: "", snippet: "isNaN('abc');        // true (converts first)\nNumber.isNaN('abc'); // false ← safer\nNumber.isNaN(NaN);   // true" },
    ]},
    { label: { tr: "nullish / optional", en: "nullish / optional" }, methods: [
      { name: "a ?? b", desc: { tr: "Nullish coalescing: null/undefined ise b döner", en: "Nullish coalescing: returns b if null/undefined" }, complexity: "", snippet: "const x = 0 ?? 5;     // 0 (zero is valid!)\nconst y = null ?? 5;  // 5\nconst z = 0 || 5;     // 5 (|| treats zero as falsy)" },
      { name: "a?.b", desc: { tr: "Optional chaining: null ise undefined döner", en: "Optional chaining: returns undefined if null" }, complexity: "", snippet: "user?.address?.city  // undefined if null\narr?.[0]             // array optional access\nfn?.()               // won't call if fn is null" },
      { name: "a ??= b", desc: { tr: "Nullish atama: a null/undefined ise b ata", en: "Nullish assignment: assign b if a is null/undefined" }, complexity: "", snippet: "let x = null;\nx ??= 'default'; // x = 'default'\nlet y = 0;\ny ??= 5;         // y = 0 (0 is valid!)" },
      { name: "a ||= b", desc: { tr: "Falsy atama: a falsy ise b ata", en: "Falsy assignment: assign b if a is falsy" }, complexity: "" },
      { name: "a &&= b", desc: { tr: "Truthy atama: a truthy ise b ata", en: "Truthy assignment: assign b if a is truthy" }, complexity: "" },
    ]},
  ],
  code: `// try/catch + switch + while pattern
function calculator(ops) {
  const results = [];
  for (const {op, a, b} of ops) {
    try {
      let res;
      switch (op) {
        case '+': res = a + b; break;
        case '-': res = a - b; break;
        case '*': res = a * b; break;
        case '/':
          if (b === 0) throw new RangeError('Division by zero');
          res = a / b;
          break;
        default:
          throw new TypeError(\`Unknown op: \${op}\`);
      }
      results.push(res);
    } catch (e) {
      results.push(\`ERR: \${e.message}\`);
    }
  }
  return results;
}`,
  question: {
    title: "FizzBuzz",
    difficulty: "easy",
    text: { tr: "1'den n'e kadar: 3 ve 5'e bölünene 'FizzBuzz', sadece 3'e bölünene 'Fizz', sadece 5'e bölünene 'Buzz', diğerlerine sayının kendisi string olarak. Array döndür.",
      en: "From 1 to n: 'FizzBuzz' if divisible by 3 and 5, 'Fizz' if only by 3, 'Buzz' if only by 5, otherwise the number itself as string. Return an array." },
    example: { tr: `Input:  n = 5\nOutput: ["1","2","Fizz","4","Buzz"]`,
      en: `Input:  n = 5\nOutput: ["1","2","Fizz","4","Buzz"]` },
    hint: "string concatenation trick: s=''; if(3) s+='Fizz'; if(5) s+='Buzz'; push(s || String(i))",
    solution: `function fizzBuzz(n) {
  const res = [];
  for (let i = 1; i <= n; i++) {
    let s = '';
    if (i % 3 === 0) s += 'Fizz';
    if (i % 5 === 0) s += 'Buzz';
    res.push(s || String(i));
  }
  return res;
}
// Time: O(n)  Space: O(n)`
  }
};
