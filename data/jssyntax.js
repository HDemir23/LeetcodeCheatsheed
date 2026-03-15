export default {
  id: "jssyntax", label: "JS Syntax", tag: "kontrol akışı", icon: "⋮",
  intro: `JS'in temel kontrol yapıları — bunlar olmadan kod yazamazsın. Loop, koşul, hata yönetimi, tip dönüşümleri.

<b>Döngüler:</b> <code>for...of</code> iterable'ları (array, string, Map, Set) iterate eder. <code>for...in</code> object key'lerini döner — array'de kullanma. <code>while(true) + break</code> input loop veya retry pattern'i için kullanışlı.

<b>Switch/Case:</b> <code>break</code> unutulursa fall-through olur. Birden fazla case aynı bloğa düşebilir (fall-through trick). Obje lookup genellikle daha temiz alternatif.

<b>try/catch/finally:</b> <code>finally</code> her zaman çalışır — return bile olsa. <code>throw</code> herhangi bir değer fırlatabilir ama <code>new Error()</code> best practice. <code>e.message</code>, <code>e.name</code>, <code>e.stack</code> ile detay al.

<b>Nullish vs OR:</b> <code>??</code> sadece null/undefined kontrol eder — 0 ve '' geçerli sayılır. <code>||</code> tüm falsy değerlere tepki verir. <code>?.</code> optional chaining ile null-safe erişim sağla.`,
  groups: [
    { label: "döngüler", methods: [
      { name: "for (let i=0; i<n; i++)", desc: "Klasik index döngüsü", complexity: "", snippet: "for (let i = 0; i < arr.length; i++) {\n  console.log(i, arr[i]);\n}" },
      { name: "for (const x of iter)", desc: "Array/String/Map/Set iterate", complexity: "", snippet: "for (const x of [1,2,3]) console.log(x);\nfor (const c of 'hello') console.log(c);\nfor (const [k,v] of map) console.log(k, v);" },
      { name: "for (const k in obj)", desc: "Object key'leri döner — array'de kullanma!", complexity: "", snippet: "const obj = {a:1, b:2};\nfor (const k in obj) console.log(k, obj[k]);\n// ⚠️ Array'de KULLANMA — prototype key'leri gelebilir!" },
      { name: "while (condition)", desc: "Koşul true olduğu sürece", complexity: "", snippet: "let i = 0;\nwhile (i < 5) { console.log(i); i++; }" },
      { name: "do { } while (cond)", desc: "En az 1 kez çalışır", complexity: "", snippet: "let i = 0;\ndo {\n  console.log(i++);\n} while (i < 3);" },
      { name: "while (true) { ... break }", desc: "Sonsuz döngü + break ile çık", complexity: "", snippet: "while (true) {\n  const val = getNext();\n  if (!val) break;\n  process(val);\n}" },
      { name: "break / continue", desc: "Döngüden çık / sonraki iterasyona atla", complexity: "", snippet: "for (let i = 0; i < 10; i++) {\n  if (i % 2 === 0) continue; // çift atla\n  if (i > 7) break;          // 7'den sonra dur\n  console.log(i); // 1,3,5,7\n}" },
      { name: "for (let i=n-1; i>=0; i--)", desc: "Ters yönde döngü", complexity: "", snippet: "for (let i = arr.length - 1; i >= 0; i--) {\n  console.log(arr[i]);\n}" },
    ]},
    { label: "switch / case", methods: [
      { name: "switch (x) { case v: break }", desc: "Çoklu değer karşılaştırma", complexity: "", snippet: "switch (status) {\n  case 200: console.log('OK'); break;\n  case 404: console.log('Not Found'); break;\n  default:  console.log('Unknown');\n}" },
      { name: "fall-through (break olmadan)", desc: "Birden fazla case aynı blok", complexity: "", snippet: "switch (day) {\n  case 'Sat':\n  case 'Sun':\n    console.log('hafta sonu'); // ikisi de buraya\n    break;\n  default:\n    console.log('hafta içi');\n}" },
      { name: "switch (true) { case expr: }", desc: "Koşul tabanlı switch", complexity: "", snippet: "switch (true) {\n  case x < 0:   console.log('negatif'); break;\n  case x === 0: console.log('sıfır'); break;\n  case x > 0:   console.log('pozitif'); break;\n}" },
      { name: "obje lookup (switch alternatifi)", desc: "Daha temiz dispatch pattern", complexity: "", snippet: "const actions = {\n  start: () => 'başlatıldı',\n  stop:  () => 'durduruldu',\n  reset: () => 'sıfırlandı',\n};\nconst result = (actions[cmd] ?? (() => 'bilinmiyor'))();" },
    ]},
    { label: "hata yönetimi", methods: [
      { name: "try { } catch (e) { }", desc: "Hata yakala", complexity: "", snippet: "try {\n  const data = JSON.parse(rawJson);\n} catch (e) {\n  console.error(e.name);    // 'SyntaxError'\n  console.error(e.message); // detay mesajı\n}" },
      { name: "try / catch / finally", desc: "finally her zaman çalışır (return bile olsa)", complexity: "", snippet: "function withCleanup() {\n  try {\n    return riskyOp();\n  } catch (e) {\n    return null;\n  } finally {\n    cleanup(); // return olsa da çalışır!\n  }\n}" },
      { name: "throw new Error('msg')", desc: "Temel hata fırlat", complexity: "", snippet: "function divide(a, b) {\n  if (b === 0) throw new Error('Sıfıra bölme!');\n  return a / b;\n}" },
      { name: "throw new TypeError(msg)", desc: "Yanlış tip hatası", complexity: "" },
      { name: "throw new RangeError(msg)", desc: "Aralık dışı hatası", complexity: "" },
      { name: "e.message / e.name / e.stack", desc: "Error nesne alanları", complexity: "", snippet: "try { null.x; } catch(e) {\n  e.name;    // 'TypeError'\n  e.message; // 'Cannot read...'\n  e.stack;   // tam stack trace\n}" },
    ]},
    { label: "tip kontrolü / dönüşüm", methods: [
      { name: "typeof x", desc: "Tip stringi döner", complexity: "", snippet: "typeof 42;           // 'number'\ntypeof 'hi';         // 'string'\ntypeof true;         // 'boolean'\ntypeof undefined;    // 'undefined'\ntypeof null;         // 'object' ← JS bug!\ntypeof [];           // 'object'\ntypeof function(){}; // 'function'" },
      { name: "x instanceof Y", desc: "Prototype chain kontrolü", complexity: "", snippet: "[] instanceof Array;        // true\n[] instanceof Object;       // true\nnew Date() instanceof Date; // true\n'' instanceof String;       // false ← primitive!" },
      { name: "Number(x)", desc: "Sayıya çevir", complexity: "", snippet: "Number('42');  // 42\nNumber('');    // 0\nNumber(null);  // 0\nNumber(true);  // 1\nNumber('abc'); // NaN" },
      { name: "parseInt(x, 10)", desc: "Integer parse et — radix şart!", complexity: "", snippet: "parseInt('42px', 10); // 42\nparseInt('0xff', 16); // 255\n// ⚠️ Radix belirtmezsen davranış farklı olabilir!" },
      { name: "parseFloat(x)", desc: "Ondalıklı sayıya çevir", complexity: "", snippet: "parseFloat('3.14abc'); // 3.14" },
      { name: "String(x) / x.toString(n)", desc: "String'e çevir / tabana çevir", complexity: "", snippet: "String(42);        // '42'\nString(null);      // 'null'\n(255).toString(16); // 'ff' (hex)" },
      { name: "Boolean(x)", desc: "Falsy değerleri bil!", complexity: "", snippet: "// Falsy: false, 0, -0, 0n, '', null, undefined, NaN\nBoolean(0);   // false\nBoolean('');  // false\nBoolean([]);  // true ← DİKKAT!\nBoolean({});  // true" },
      { name: "isNaN(x) / Number.isNaN(x)", desc: "NaN kontrolü — Number.isNaN daha güvenli", complexity: "", snippet: "isNaN('abc');        // true (önce çevirir)\nNumber.isNaN('abc'); // false ← daha güvenli\nNumber.isNaN(NaN);   // true" },
    ]},
    { label: "nullish / optional", methods: [
      { name: "a ?? b", desc: "Nullish coalescing: null/undefined ise b döner", complexity: "", snippet: "const x = 0 ?? 5;     // 0 (sıfır geçerli!)\nconst y = null ?? 5;  // 5\nconst z = 0 || 5;     // 5 (|| sıfırı falsy sayar)" },
      { name: "a?.b", desc: "Optional chaining: null ise undefined döner", complexity: "", snippet: "user?.address?.city  // null ise undefined\narr?.[0]             // array optional erişim\nfn?.()               // fn yoksa çağırmaz" },
      { name: "a ??= b", desc: "Nullish atama: a null/undefined ise b ata", complexity: "", snippet: "let x = null;\nx ??= 'default'; // x = 'default'\nlet y = 0;\ny ??= 5;         // y = 0 (0 geçerli!)" },
      { name: "a ||= b", desc: "Falsy atama: a falsy ise b ata", complexity: "" },
      { name: "a &&= b", desc: "Truthy atama: a truthy ise b ata", complexity: "" },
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
          if (b === 0) throw new RangeError('Sıfıra bölme');
          res = a / b;
          break;
        default:
          throw new TypeError(\`Bilinmeyen op: \${op}\`);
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
    text: "1'den n'e kadar: 3 ve 5'e bölünene 'FizzBuzz', sadece 3'e bölünene 'Fizz', sadece 5'e bölünene 'Buzz', diğerlerine sayının kendisi string olarak. Array döndür.",
    example: `Input:  n = 5\nOutput: ["1","2","Fizz","4","Buzz"]`,
    hint: "string birleştirme trick: s=''; if(3) s+='Fizz'; if(5) s+='Buzz'; push(s || String(i))",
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
