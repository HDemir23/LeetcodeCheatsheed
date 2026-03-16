export default {
  id: "regex", label: "Regex", tag: { tr: "pattern matching", en: "pattern matching" }, icon: "◈",
  intro: {
    tr: `Regular Expressions (Regex) — metin içinde pattern bulma ve dönüştürme için kullanılır. LeetCode'da string validasyon, temizleme, parse etme işlemlerinde çıkar.

<b>Regex yaz:</b> <code>/pattern/flags</code> literal veya <code>new RegExp(str, flags)</code>. Dinamik pattern için RegExp constructor kullan.

<b>Flags:</b> <code>g</code> tüm eşleşmeler, <code>i</code> case-insensitive, <code>m</code> multiline (^ ve $ satır başı/sonu), <code>s</code> dot all (. newline'ı da yakalar).

<b>Greedy vs Lazy:</b> <code>*</code> greedy (mümkün olduğunca fazla), <code>*?</code> lazy (mümkün olduğunca az). <code>&lt;.+&gt;</code> → tüm tag'ı yakalar. <code>&lt;.+?&gt;</code> → tek tag.

<b>LeetCode'da sık kullanım:</b> Alfanumerik olmayanları sil (<code>/[^a-z0-9]/g</code>), rakamları bul (<code>/\\d+/g</code>), boşlukları normalleştir (<code>/\\s+/g</code>).`,
    en: `Regular Expressions (Regex) — used for finding and transforming patterns in text. Appears in LeetCode for string validation, cleaning, and parsing operations.

<b>Write regex:</b> <code>/pattern/flags</code> literal or <code>new RegExp(str, flags)</code>. Use RegExp constructor for dynamic patterns.

<b>Flags:</b> <code>g</code> all matches, <code>i</code> case-insensitive, <code>m</code> multiline (^ and $ match line start/end), <code>s</code> dot all (. matches newline too).

<b>Greedy vs Lazy:</b> <code>*</code> greedy (as much as possible), <code>*?</code> lazy (as little as possible). <code>&lt;.+&gt;</code> → captures entire tag. <code>&lt;.+?&gt;</code> → single tag.

<b>Common in LeetCode:</b> Remove non-alphanumeric (<code>/[^a-z0-9]/g</code>), find digits (<code>/\\d+/g</code>), normalize whitespace (<code>/\\s+/g</code>).`
  },
  groups: [
    { label: { tr: "syntax temelleri", en: "syntax basics" }, methods: [
      { name: "/pattern/flags", desc: { tr: "Regex literal", en: "Regex literal" }, complexity: "", snippet: "const re = /hello/i;      // case-insensitive\nconst re2 = /\\d+/g;       // tüm rakam grupları\nconst re3 = new RegExp(str, 'i'); // dinamik pattern" },
      { name: "^ $", desc: { tr: "Başlangıç / bitiş anchor", en: "Start / end anchor" }, complexity: "", snippet: "/^hello/.test('hello world'); // true\n/world$/.test('hello world'); // true\n/^hello$/.test('hello');      // true (sadece 'hello')" },
      { name: ". * + ? {n,m}", desc: { tr: "Quantifier'lar", en: "Quantifiers" }, complexity: "", snippet: ".      // herhangi 1 karakter (newline hariç)\n*      // 0 veya daha fazla\n+      // 1 veya daha fazla\n?      // 0 veya 1 (opsiyonel)\n{3}    // tam 3 tane\n{2,5}  // 2 ile 5 arası\n{2,}   // en az 2" },
      { name: "greedy vs lazy (*?  +?)", desc: { tr: "Lazy: mümkün olduğunca az eşleş", en: "Lazy: match as little as possible" }, complexity: "", snippet: "'<a><b>'.match(/<.+>/)[0];  // '<a><b>' — greedy\n'<a><b>'.match(/<.+?>/)[0]; // '<a>'   — lazy" },
      { name: "| (OR)", desc: { tr: "Alternation", en: "Alternation" }, complexity: "", snippet: "/cat|dog/.test('I have a dog'); // true\n/(cat|dog)s?/.test('cats');     // true" },
      { name: "\\ (escape)", desc: { tr: "Özel karakteri escape et", en: "Escape special character" }, complexity: "", snippet: "/\\./.test('3.14');  // true (gerçek nokta)\n/\\./.test('314');   // false" },
    ]},
    { label: { tr: "karakter sınıfları", en: "character classes" }, methods: [
      { name: "[abc]", desc: { tr: "a, b veya c'den biri", en: "one of a, b, or c" }, complexity: "", snippet: "/[aeiou]/.test('hello'); // true (vowel var)" },
      { name: "[^abc]", desc: { tr: "a, b, c dışında herhangi biri", en: "any character except a, b, c" }, complexity: "", snippet: "'hello!'.replace(/[^a-z]/g, ''); // 'hello'" },
      { name: "[a-z] [A-Z] [0-9]", desc: { tr: "Aralık tanımı", en: "Range definition" }, complexity: "", snippet: "/[a-zA-Z0-9]/.test('a'); // true\n/[a-z]/i.test('A');      // true (case-insensitive)" },
      { name: "\\d \\D", desc: { tr: "Rakam / rakam olmayan ([0-9] / [^0-9])", en: "Digit / non-digit ([0-9] / [^0-9])" }, complexity: "", snippet: "'a1b2c3'.match(/\\d/g);  // ['1','2','3']\n'a1b2'.match(/\\D/g);    // ['a','b']" },
      { name: "\\w \\W", desc: { tr: "Word char / non-word ([a-zA-Z0-9_])", en: "Word char / non-word ([a-zA-Z0-9_])" }, complexity: "", snippet: "'hello_123!'.match(/\\w+/g); // ['hello_123']" },
      { name: "\\s \\S", desc: { tr: "Whitespace / non-whitespace", en: "Whitespace / non-whitespace" }, complexity: "", snippet: "'a b\\tc'.split(/\\s+/); // ['a','b','c']\n'  hi  '.trim();       // alternatif" },
      { name: "\\b \\B", desc: { tr: "Word boundary / non-boundary", en: "Word boundary / non-boundary" }, complexity: "", snippet: "/\\bcat\\b/.test('the cat sat'); // true\n/\\bcat\\b/.test('concatenate');  // false" },
    ]},
    { label: { tr: "gruplar / yakalama", en: "groups / capturing" }, methods: [
      { name: "(abc) — capturing group", desc: { tr: "Eşleşen kısmı yakala", en: "Capture the matched part" }, complexity: "", snippet: "'2024-03-15'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\n// full match + 3 capture group" },
      { name: "(?:abc) — non-capturing", desc: { tr: "Grupla ama yakalama", en: "Group but don't capture" }, complexity: "", snippet: "'color color'.match(/(?:color)/g); // ['color','color']" },
      { name: "(?<name>abc) — named group", desc: { tr: "İsimli yakalama grubu", en: "Named capture group" }, complexity: "", snippet: "const m = '2024-03-15'.match(\n  /(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/\n);\nm.groups.year;  // '2024'\nm.groups.month; // '03'" },
      { name: "(?=abc) — lookahead", desc: { tr: "Arkasında abc var ama eşleşmeye dahil etme", en: "Followed by abc but don't include in match" }, complexity: "", snippet: "'100px 200em'.match(/\\d+(?=px)/g); // ['100']" },
      { name: "(?!abc) — negative lookahead", desc: { tr: "Arkasında abc yoksa eşleş", en: "Match if not followed by abc" }, complexity: "", snippet: "'100px 200em'.match(/\\d+(?!px)/g); // ['200']" },
      { name: "\\1 \\2 — backreference", desc: { tr: "Daha önceki group'u referans al", en: "Reference a previously captured group" }, complexity: "", snippet: "// Tekrar eden kelimeyi bul\n/\\b(\\w+) \\1\\b/.test('the the'); // true" },
    ]},
    { label: { tr: "JS regex metodları", en: "JS regex methods" }, methods: [
      { name: "regex.test(str)", desc: { tr: "Eşleşme var mı? bool döner", en: "Is there a match? Returns bool" }, complexity: "O(n)", snippet: "/^\\d+$/.test('123');  // true\n/^\\d+$/.test('12a');  // false" },
      { name: "str.match(regex)", desc: { tr: "Eşleşmeleri array döner", en: "Returns matches as array" }, complexity: "O(n)", snippet: "// g flag yok: ilk eşleşme + groups\n'hello'.match(/e(l+)o/); // ['ello','ll']\n\n// g flag var: tüm eşleşmeler (groups yok!)\n'a1b2c3'.match(/\\d/g);   // ['1','2','3']" },
      { name: "str.matchAll(regex)", desc: { tr: "Tüm eşleşmeler + gruplar (g flag şart)", en: "All matches + groups (g flag required)" }, complexity: "O(n)", snippet: "const re = /(\\d+)/g;\nfor (const m of 'a12b34'.matchAll(re)) {\n  console.log(m[0], m[1]); // full match, group 1\n}" },
      { name: "str.replace(regex, str)", desc: { tr: "Eşleşmeyi değiştir", en: "Replace the match" }, complexity: "O(n)", snippet: "'hello world'.replace(/o/g, '0'); // 'hell0 w0rld'\n\n// $1, $2 ile group kullan:\n'Hakan Bey'.replace(/(\\w+) (\\w+)/, '$2 $1');\n// 'Bey Hakan'" },
      { name: "str.replace(regex, fn)", desc: { tr: "Fonksiyon ile dinamik replace", en: "Dynamic replace with function" }, complexity: "O(n)", snippet: "'hello world'.replace(/\\b\\w/g, c => c.toUpperCase());\n// 'Hello World'" },
      { name: "str.split(regex)", desc: { tr: "Regex ile böl", en: "Split by regex" }, complexity: "O(n)", snippet: "'a1b2c3'.split(/\\d/);   // ['a','b','c','']\n'  hello   world '.split(/\\s+/); // ['','hello','world','']" },
      { name: "str.search(regex)", desc: { tr: "İlk eşleşme indexi, yoksa -1", en: "First match index, or -1 if not found" }, complexity: "O(n)", snippet: "'hello'.search(/l+/); // 2" },
    ]},
    { label: { tr: "LeetCode sık pattern'leri", en: "Common LeetCode patterns" }, methods: [
      { name: "/[^a-z0-9]/gi", desc: { tr: "Alfanumerik olmayanları sil", en: "Remove non-alphanumeric characters" }, complexity: "", snippet: "// Valid Palindrome temizliği\nconst clean = s.replace(/[^a-z0-9]/gi, '').toLowerCase();" },
      { name: "/\\d+/g", desc: { tr: "Tüm rakam gruplarını bul", en: "Find all digit groups" }, complexity: "", snippet: "'abc123def456'.match(/\\d+/g); // ['123','456']" },
      { name: "/\\s+/g", desc: { tr: "Birden fazla boşluğu normalleştir", en: "Normalize multiple whitespaces" }, complexity: "", snippet: "'  hello   world  '.trim().split(/\\s+/);\n// ['hello', 'world']" },
      { name: "/^[a-z]+$/i", desc: { tr: "Sadece harf mi?", en: "Only letters?" }, complexity: "" },
      { name: "/^\\d+$/", desc: { tr: "Sadece rakam mı?", en: "Only digits?" }, complexity: "" },
      { name: "/^-?\\d+(\\.\\d+)?$/", desc: { tr: "Geçerli sayı mı? (optional ondalık)", en: "Valid number? (optional decimal)" }, complexity: "", snippet: "/^-?\\d+(\\.\\d+)?$/.test('3.14');  // true\n/^-?\\d+(\\.\\d+)?$/.test('-7');    // true\n/^-?\\d+(\\.\\d+)?$/.test('12.3.4');// false" },
    ]},
  ],
  code: `// Regex ile string parsing — LeetCode stili
function extractEmails(text) {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}/g;
  return text.match(emailRegex) ?? [];
}

// Kelime sayısı (boşlukla ayrılmış)
function wordCount(s) {
  return s.trim() === '' ? 0 : s.trim().split(/\\s+/).length;
}

// Camel case → snake case
function toSnakeCase(str) {
  return str.replace(/([A-Z])/g, '_$1').toLowerCase();
  // 'helloWorld' → 'hello_world'
}`,
  question: {
    title: "Valid Palindrome (Regex versiyonu)",
    difficulty: "easy",
    text: {
      tr: "Sadece alfanumerik karakterleri dikkate al, büyük-küçük harf duyarsız. Palindrome mu? Bu sefer regex kullanarak temizle.",
      en: "Consider only alphanumeric characters, case-insensitive. Is it a palindrome? This time, clean using regex."
    },
    example: {
      tr: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`,
      en: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`
    },
    hint: "/[^a-z0-9]/gi ile temizle → two pointer",
    solution: `function isPalindrome(s) {
  const clean = s.replace(/[^a-z0-9]/gi, '').toLowerCase();
  let l = 0, r = clean.length - 1;
  while (l < r) {
    if (clean[l] !== clean[r]) return false;
    l++; r--;
  }
  return true;
}
// Time: O(n)  Space: O(n)`
  }
};
