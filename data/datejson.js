export default {
  id: "datejson", label: "Date & JSON", tag: { tr: "Date, JSON.parse/stringify", en: "Date, JSON.parse/stringify" }, icon: "⏱",
  intro: { tr: `Date ve JSON, JavaScript'in yerleşik veri serileştirme ve zaman işleme araçlarıdır. LeetCode'da nadiren doğrudan sorulmasa da sistem tasarımı ve gerçek dünya uygulamalarında kritiktir.

<b>Date:</b> Epoch (1 Ocak 1970 UTC) milisaniyesi üzerine kurulu. <code>Date.now()</code> en hızlı timestamp yöntemi. Timezone karmaşıklığını önlemek için UTC metodlarını tercih et.

<b>JSON:</b> JavaScript Object Notation. <code>stringify</code> ile serialize, <code>parse</code> ile deserialize. Replacer/reviver ile özel dönüşüm yapılabilir. Circular reference ve Function/undefined değerleri serialize edilemez.`, en: `Date and JSON are JavaScript's built-in data serialization and time handling tools. Though rarely asked directly in LeetCode, they are critical in system design and real-world applications.

<b>Date:</b> Built on Epoch milliseconds (January 1, 1970 UTC). <code>Date.now()</code> is the fastest timestamp method. Prefer UTC methods to avoid timezone complexity.

<b>JSON:</b> JavaScript Object Notation. Serialize with <code>stringify</code>, deserialize with <code>parse</code>. Custom transformations possible with replacer/reviver. Circular references and Function/undefined values cannot be serialized.` },
  groups: [
    { label: { tr: "Date temel", en: "Date basics" }, methods: [
      { name: "Date oluşturma", desc: { tr: "Farklı yollarla Date oluştur", en: "Create Date in different ways" }, complexity: "", snippet: "new Date()                    // şu an\nnew Date(0)                   // epoch: 1970-01-01\nnew Date('2024-01-15')        // ISO string\nnew Date(2024, 0, 15)         // yıl, ay(0-indexed!), gün\nnew Date(2024, 0, 15, 10, 30) // + saat, dakika\nDate.now()                    // ms timestamp (en hızlı)" },
      { name: "Date okuma metodları", desc: { tr: "Tarih bileşenlerini al", en: "Get date components" }, complexity: "", snippet: "const d = new Date('2024-03-15T10:30:00');\nd.getFullYear(); // 2024\nd.getMonth();    // 2 (0-indexed! Mart = 2)\nd.getDate();     // 15 (1-indexed)\nd.getDay();      // 5 (0=Pazar, 5=Cuma)\nd.getHours();    // 10\nd.getMinutes();  // 30\nd.getTime();     // ms timestamp" },
      { name: "Date string formatları", desc: { tr: "ISO, locale, custom format", en: "ISO, locale, custom format" }, complexity: "", snippet: "const d = new Date();\nd.toISOString();         // '2024-03-15T10:30:00.000Z'\nd.toLocaleDateString();  // '15/3/2024' (locale)\nd.toLocaleTimeString();  // '10:30:00'\nd.toLocaleString('tr-TR'); // '15 Mart 2024 10:30:00'\n\n// Padding ile custom:\nconst pad = n => String(n).padStart(2, '0');\n`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;" },
      { name: "Date aritmetiği", desc: { tr: "Tarihler arası hesap", en: "Calculations between dates" }, complexity: "", snippet: "const now   = new Date();\nconst later = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // +7 gün\n\n// Fark:\nconst diff  = later - now; // ms fark\nconst days  = diff / (1000 * 60 * 60 * 24);\n\n// Karşılaştırma:\ndate1 < date2; // timestamp karşılaştırması\ndate1.getTime() === date2.getTime(); // eşitlik" },
    ]},
    { label: { tr: "JSON", en: "JSON" }, methods: [
      { name: "JSON.stringify(value, replacer, space)", desc: { tr: "Objeyi JSON string'e çevir", en: "Convert object to JSON string" }, complexity: "O(n)", snippet: "const obj = { name: 'Ali', age: 25, scores: [90, 85] };\n\nJSON.stringify(obj);\n// '{\"name\":\"Ali\",\"age\":25,\"scores\":[90,85]}'\n\n// Güzel format:\nJSON.stringify(obj, null, 2);\n\n// Replacer — belirli key'leri dahil et:\nJSON.stringify(obj, ['name', 'age']);\n// '{\"name\":\"Ali\",\"age\":25}'\n\n// ⚠️ Kayıplar:\nJSON.stringify({ fn: () => {}, u: undefined, s: Symbol() });\n// '{}'  — hepsi atılır!" },
      { name: "JSON.parse(text, reviver)", desc: { tr: "JSON string'i objeye çevir", en: "Convert JSON string to object" }, complexity: "O(n)", snippet: "const json = '{\"name\":\"Ali\",\"born\":\"2000-01-15\"}';\nconst obj  = JSON.parse(json);\n// obj.born — string, Date değil!\n\n// Reviver ile Date dönüştür:\nconst withDate = JSON.parse(json, (key, val) => {\n  if (key === 'born') return new Date(val);\n  return val;\n});\n// withDate.born instanceof Date === true" },
      { name: "toJSON() metodu", desc: { tr: "Serialize edilirken özel format", en: "Custom format during serialization" }, complexity: "", snippet: "class Money {\n  constructor(amount, currency) {\n    this.amount   = amount;\n    this.currency = currency;\n  }\n\n  toJSON() {\n    return `${this.amount} ${this.currency}`;\n  }\n}\n\nJSON.stringify(new Money(100, 'TRY')); // '\"100 TRY\"'" },
      { name: "deep clone ile JSON", desc: { tr: "Hızlı derin kopya (function/Date kayıplı)", en: "Fast deep copy (lossy for function/Date)" }, complexity: "O(n)", snippet: "// Hızlı ama kayıplı:\nconst clone = JSON.parse(JSON.stringify(original));\n\n// Daha güvenli:\nconst clone2 = structuredClone(original);" },
    ]},
    { label: { tr: "pratik pattern'ler", en: "practical patterns" }, methods: [
      { name: "localStorage ile JSON", desc: { tr: "Tarayıcıda veri saklama", en: "Store data in browser" }, complexity: "", snippet: "// Kaydet:\nlocalStorage.setItem('user', JSON.stringify(user));\n\n// Oku:\nconst saved = localStorage.getItem('user');\nconst user  = saved ? JSON.parse(saved) : null;" },
      { name: "API response parse", desc: { tr: "fetch + JSON pipeline", en: "fetch + JSON pipeline" }, complexity: "", snippet: "const data = await fetch('/api/users')\n  .then(r => r.json()); // otomatik JSON.parse\n\n// Manuel:\nconst text = await response.text();\nconst data = JSON.parse(text);" },
      { name: "circular reference handle", desc: { tr: "Döngüsel referans stringify hatası", en: "Circular reference stringify error" }, complexity: "", snippet: "// Hata fırlatır:\n// const a = {}; a.self = a;\n// JSON.stringify(a); // TypeError: circular\n\n// Çözüm: replacer ile seen set:\nfunction safeStringify(obj) {\n  const seen = new WeakSet();\n  return JSON.stringify(obj, (k, v) => {\n    if (typeof v === 'object' && v !== null) {\n      if (seen.has(v)) return '[Circular]';\n      seen.add(v);\n    }\n    return v;\n  });\n}" },
    ]},
  ],
  code: `// Date utility fonksiyonları
function formatDate(date, locale = 'tr-TR') {
  return date.toLocaleDateString(locale, {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

function daysBetween(d1, d2) {
  const ms = Math.abs(d2 - d1);
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

function addDays(date, n) {
  return new Date(date.getTime() + n * 86_400_000);
}

// JSON ile type-safe serialize/deserialize
function serialize(data) {
  return JSON.stringify(data, (key, val) => {
    if (val instanceof Date) return { __type: 'Date', value: val.toISOString() };
    if (val instanceof Map)  return { __type: 'Map',  value: [...val] };
    if (val instanceof Set)  return { __type: 'Set',  value: [...val] };
    return val;
  });
}

function deserialize(str) {
  return JSON.parse(str, (key, val) => {
    if (val?.__type === 'Date') return new Date(val.value);
    if (val?.__type === 'Map')  return new Map(val.value);
    if (val?.__type === 'Set')  return new Set(val.value);
    return val;
  });
}`,
  question: {
    title: "Time Based Key-Value Store (LeetCode 981)",
    difficulty: "medium",
    text: { tr: "Timestamp ile değer sakla. set(key, val, ts) ve get(key, ts) — en son ts'den küçük değeri döndür.", en: "Store values with timestamps. set(key, val, ts) and get(key, ts) — return value with largest timestamp <= ts." },
    example: { tr: `set("foo", "bar", 1)\nget("foo", 1)  → "bar"\nget("foo", 3)  → "bar"\nset("foo", "bar2", 4)\nget("foo", 4)  → "bar2"\nget("foo", 5)  → "bar2"`, en: `set("foo", "bar", 1)\nget("foo", 1)  → "bar"\nget("foo", 3)  → "bar"\nset("foo", "bar2", 4)\nget("foo", 4)  → "bar2"\nget("foo", 5)  → "bar2"` },
    hint: { tr: "Her key için [timestamp, value] array'i tut. get'te binary search ile en büyük ts ≤ target'ı bul.", en: "Store [timestamp, value] array for each key. Use binary search in get to find largest ts <= target." },
    solution: `class TimeMap {
  constructor() { this.store = new Map(); }

  set(key, value, timestamp) {
    if (!this.store.has(key)) this.store.set(key, []);
    this.store.get(key).push([timestamp, value]);
  }

  get(key, timestamp) {
    const arr = this.store.get(key) || [];
    let lo = 0, hi = arr.length - 1, res = '';
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid][0] <= timestamp) {
        res = arr[mid][1];
        lo  = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return res;
  }
}
// Time: O(log n) get, O(1) set  Space: O(n)`
  }
};
