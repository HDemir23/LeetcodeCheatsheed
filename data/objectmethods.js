export default {
  id: "objectmethods", label: "Object Methods", tag: { tr: "assign, freeze, entries", en: "assign, freeze, entries" }, icon: "{}",
  intro: { tr: `JavaScript Object static metodları veri kopyalama, dondurma, introspection için kullanılır. LeetCode'da derin kopya, immutability, ve obje manipülasyonu için kritik.

<b>Shallow vs Deep copy:</b> <code>Object.assign</code> ve spread <code>{...obj}</code> sığ kopya yapar — nested objeler hâlâ referans. Derin kopya için <code>structuredClone()</code> (modern) veya <code>JSON.parse(JSON.stringify())</code> (eski, function/undefined kaybeder).

<b>Object.entries/keys/values:</b> Objeyi iterate etmenin standard yolu. <code>Object.fromEntries()</code> ile geri çevir.

<b>Property Descriptor:</b> <code>Object.defineProperty</code> ile getter/setter, enumerable, configurable, writable kontrol edilir.`,
    en: `JavaScript Object static methods are used for data copying, freezing, and introspection. Critical for deep copy, immutability, and object manipulation in LeetCode.

<b>Shallow vs Deep copy:</b> <code>Object.assign</code> and spread <code>{...obj}</code> create shallow copies — nested objects still share references. For deep copy, use <code>structuredClone()</code> (modern) or <code>JSON.parse(JSON.stringify())</code> (legacy, loses functions/undefined).

<b>Object.entries/keys/values:</b> Standard way to iterate objects. Convert back with <code>Object.fromEntries()</code>.

<b>Property Descriptor:</b> Use <code>Object.defineProperty</code> to control getter/setter, enumerable, configurable, writable.` },
  groups: [
    { label: { tr: "kopyalama", en: "copying" }, methods: [
      { name: "Object.assign(target, ...src)", desc: { tr: "Sığ birleştirme/kopya", en: "Shallow merge/copy" }, complexity: "O(n)", snippet: "// Kopyalama:\nconst copy = Object.assign({}, original);\n\n// Birleştirme:\nconst merged = Object.assign({}, defaults, overrides);\n\n// NOT: nested objeler referans kalır!\nconst a = { x: { y: 1 } };\nconst b = Object.assign({}, a);\nb.x.y = 99; // a.x.y de değişir!" },
      { name: "spread {…obj}", desc: { tr: "Sığ kopya — assign'ın kısa yolu", en: "Shallow copy — shorthand for assign" }, complexity: "O(n)", snippet: "const copy = { ...original };\nconst merged = { ...defaults, ...overrides };\n\n// Array spread:\nconst arr2 = [...arr1, newItem];\n\n// Override specific field:\nconst updated = { ...user, age: 30 };" },
      { name: "structuredClone(obj)", desc: { tr: "Derin kopya — modern standart", en: "Deep copy — modern standard" }, complexity: "O(n)", snippet: "const deep = structuredClone(original);\n// Destekler: Array, Map, Set, Date, RegExp, nested objects\n// Desteklemez: Function, undefined, DOM nodes\n\nconst matrix = [[1,2],[3,4]];\nconst copy = structuredClone(matrix);\ncopy[0][0] = 99; // original etkilenmez" },
      { name: "JSON parse+stringify (eski)", desc: { tr: "Derin kopya — function/undefined kaybeder", en: "Deep copy — loses function/undefined" }, complexity: "O(n)", snippet: "const deep = JSON.parse(JSON.stringify(obj));\n// ⚠️ Kayıplar:\n// - function → kaybolur\n// - undefined → kaybolur\n// - Date → string'e dönür\n// - Map/Set → {} olur\n// - circular ref → hata fırlatır" },
    ]},
    { label: { tr: "introspection", en: "introspection" }, methods: [
      { name: "Object.keys(obj)", desc: { tr: "Kendi enumerable key'leri", en: "Own enumerable keys" }, complexity: "O(n)", snippet: "const obj = { a: 1, b: 2, c: 3 };\nObject.keys(obj);    // ['a', 'b', 'c']\nObject.values(obj);  // [1, 2, 3]\nObject.entries(obj); // [['a',1],['b',2],['c',3]]" },
      { name: "Object.fromEntries(iterable)", desc: { tr: "entries → object dönüşümü", en: "entries → object conversion" }, complexity: "O(n)", snippet: "// Map → Object:\nconst map = new Map([['a', 1], ['b', 2]]);\nconst obj = Object.fromEntries(map);\n\n// Transform object values:\nconst doubled = Object.fromEntries(\n  Object.entries(obj).map(([k, v]) => [k, v * 2])\n);" },
      { name: "hasOwnProperty / 'key' in obj", desc: { tr: "Property varlık kontrolü", en: "Property existence check" }, complexity: "O(1)", snippet: "obj.hasOwnProperty('key'); // kendi property'si mi?\n'key' in obj;              // kalıtım dahil var mı?\n\n// Modern:\nObject.hasOwn(obj, 'key'); // hasOwnProperty'nin güvenli versiyonu" },
    ]},
    { label: { tr: "immutability", en: "immutability" }, methods: [
      { name: "Object.freeze(obj)", desc: { tr: "Objeyi dondur — değiştirilemez (sığ)", en: "Freeze object — immutable (shallow)" }, complexity: "O(n)", snippet: "const CONFIG = Object.freeze({\n  MAX_SIZE: 100,\n  BASE_URL: 'https://api.example.com'\n});\nCONFIG.MAX_SIZE = 999; // silent fail (strict: TypeError)\n\n// Derin dondurma:\nfunction deepFreeze(obj) {\n  Object.freeze(obj);\n  Object.values(obj).forEach(v =>\n    v && typeof v === 'object' && deepFreeze(v));\n  return obj;\n}" },
      { name: "Object.seal(obj)", desc: { tr: "Yeni property eklenemez ama var olanlar değiştirilebilir", en: "No new properties but existing ones can be modified" }, complexity: "O(n)", snippet: "const obj = Object.seal({ x: 1 });\nobj.x = 99;  // OK\nobj.y = 2;   // silently fails\ndelete obj.x; // silently fails" },
    ]},
    { label: { tr: "property descriptor", en: "property descriptor" }, methods: [
      { name: "Object.defineProperty", desc: { tr: "Getter/setter + enumerable/writable/configurable", en: "Getter/setter + enumerable/writable/configurable" }, complexity: "O(1)", snippet: "Object.defineProperty(obj, 'fullName', {\n  get() { return `${this.first} ${this.last}`; },\n  set(v) { [this.first, this.last] = v.split(' '); },\n  enumerable: true,\n  configurable: true,\n});\n\n// Read-only:\nObject.defineProperty(obj, 'ID', {\n  value: 42,\n  writable: false,\n  enumerable: true,\n});" },
      { name: "Object.getOwnPropertyDescriptor", desc: { tr: "Property tanımını oku", en: "Read property definition" }, complexity: "O(1)", snippet: "const desc = Object.getOwnPropertyDescriptor(obj, 'key');\n// { value, writable, enumerable, configurable }\n// veya { get, set, enumerable, configurable }" },
      { name: "Object.create(proto)", desc: { tr: "Belirli prototype ile obje yarat", en: "Create object with specific prototype" }, complexity: "O(1)", snippet: "// null prototype (temiz dict):\nconst dict = Object.create(null);\ndict.toString; // undefined — prototype yok!\n\n// Prototype set et:\nconst child = Object.create(parent);\n// child.__proto__ === parent" },
    ]},
  ],
  code: `// Object utility örnekleri
const user = { name: 'Ali', age: 25, scores: [90, 85] };

// Derin kopya
const copy = structuredClone(user);
copy.scores.push(100); // user.scores değişmez

// Transform entries
const config = { timeout: 1000, retries: 3, debug: false };
const active = Object.fromEntries(
  Object.entries(config).filter(([, v]) => v !== false)
);
// { timeout: 1000, retries: 3 }

// Immutable config
const SETTINGS = Object.freeze({
  MAX_RETRIES: 3,
  BASE_URL: 'https://api.example.com',
  TIMEOUT: 5000,
});`,
  question: {
    title: "Group Anagrams (LeetCode 49)",
    difficulty: "medium",
    text: { tr: "String dizisindeki anagramları grupla.", en: "Group anagrams in a string array." },
    example: { tr: `Input:  ["eat","tea","tan","ate","nat","bat"]\nOutput: [["bat"],["nat","tan"],["ate","eat","tea"]]`, en: `Input:  ["eat","tea","tan","ate","nat","bat"]\nOutput: [["bat"],["nat","tan"],["ate","eat","tea"]]` },
    hint: "Her kelimeyi sort et → key yap. Object veya Map ile grupla.",
    solution: `function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}
// Time: O(n * k log k)  Space: O(n * k)`
  }
};
