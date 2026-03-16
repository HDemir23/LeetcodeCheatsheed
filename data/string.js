export default {
  id: "string", label: "String", tag: { tr: "değişmez", en: "immutable" }, icon: "❝",
  intro: {
    tr: `String'ler JS'te immutable'dır — hiçbir metod orijinal string'i değiştirmez, hep yeni string döner. Bu LeetCode'da kritik bir performans noktasıdır.

<b>Ne zaman kullanılır?</b> Palindrome, anagram, substring arama, pattern matching. String soruları genellikle array metodlarıyla birlikte gelir.

<b>Temel düşünce:</b> String manipülasyonu gerekiyorsa önce .split('') ile array'e çevir, işle, sonra .join('') ile geri string yap. Döngü içinde string += yapmak O(n²) — array kullan sonra join'le.

<b>Sık karşılaşılan patternler:</b> Two pointer (palindrome), sliding window (substring), hashmap (anagram, frequency), ASCII math (char aritmetiği).`,
    en: `Strings in JS are immutable — no method modifies the original string, they always return a new string. This is a critical performance point in LeetCode.

<b>When to use?</b> Palindrome, anagram, substring search, pattern matching. String problems often come with array methods.

<b>Key insight:</b> If you need string manipulation, first convert to array with .split(''), process, then convert back to string with .join(''). Using string += in a loop is O(n²) — use array then join.

<b>Common patterns:</b> Two pointer (palindrome), sliding window (substring), hashmap (anagram, frequency), ASCII math (char arithmetic).`
  },
  groups: [
    { label: { tr: "parçalama / birleştirme", en: "splitting / joining" }, methods: [
      { name: ".split(sep)", desc: { tr: "String → array (''=>her karakter)", en: "String → array (''=>each char)" }, complexity: "O(n)", snippet: "'hello'.split(''); // ['h','e','l','l','o']\n'a-b-c'.split('-'); // ['a','b','c']" },
      { name: ".join(sep)", desc: { tr: "Array → string", en: "Array → string" }, complexity: "O(n)", snippet: "['a','b','c'].join('-'); // 'a-b-c'\n['h','i'].join(''); // 'hi'" },
      { name: "str + str2", desc: { tr: "Concatenation (döngüde arr+join kullan)", en: "Concatenation (use arr+join in loops)" }, complexity: "O(n)", snippet: "// ❌ Döngüde concat → O(n²)\nlet s = '';\nfor(let i=0;i<1000;i++) s += 'x';\n\n// ✅ Array + join → O(n)\nconst arr = [];\nfor(let i=0;i<1000;i++) arr.push('x');\nconst s2 = arr.join('');" },
      { name: "`.${x}`", desc: { tr: "Template literal ile birleştir", en: "Join with template literal" }, complexity: "O(n)" },
      { name: ".concat(s2)", desc: { tr: "String birleştir, yeni döner", en: "Concatenate strings, returns new" }, complexity: "O(n)" },
      { name: ".repeat(n)", desc: { tr: "n kez tekrarla", en: "Repeat n times" }, complexity: "O(n)", snippet: "'ab'.repeat(3); // 'ababab'" },
    ]},
    { label: { tr: "arama / kontrol", en: "search / check" }, methods: [
      { name: ".includes(s)", desc: { tr: "Alt string var mı bool", en: "Substring exists? bool" }, complexity: "O(n)" },
      { name: ".startsWith(s)", desc: { tr: "Prefix kontrolü", en: "Prefix check" }, complexity: "O(k)" },
      { name: ".endsWith(s)", desc: { tr: "Suffix kontrolü", en: "Suffix check" }, complexity: "O(k)" },
      { name: ".indexOf(s)", desc: { tr: "İlk konum, yoksa -1", en: "First position, -1 if not found" }, complexity: "O(n)" },
      { name: ".lastIndexOf(s)", desc: { tr: "Son konum, yoksa -1", en: "Last position, -1 if not found" }, complexity: "O(n)" },
      { name: ".search(regex)", desc: { tr: "Regex ile ilk eşleşme indexi", en: "First match index with regex" }, complexity: "O(n)" },
      { name: ".match(regex)", desc: { tr: "Eşleşen kısımları array döner", en: "Returns matched parts as array" }, complexity: "O(n)" },
      { name: ".matchAll(regex)", desc: { tr: "Tüm eşleşmeler iterator", en: "All matches iterator" }, complexity: "O(n)" },
    ]},
    { label: { tr: "dönüşüm", en: "transformation" }, methods: [
      { name: ".toLowerCase()", desc: { tr: "Küçük harfe çevir", en: "Convert to lowercase" }, complexity: "O(n)" },
      { name: ".toUpperCase()", desc: { tr: "Büyük harfe çevir", en: "Convert to uppercase" }, complexity: "O(n)" },
      { name: ".trim()", desc: { tr: "Baş-son boşluk sil", en: "Remove leading/trailing spaces" }, complexity: "O(n)" },
      { name: ".trimStart() / .trimEnd()", desc: { tr: "Tek taraf boşluk sil", en: "Remove spaces from one side" }, complexity: "O(n)" },
      { name: ".replace(p, r)", desc: { tr: "İlk eşleşmeyi değiştir", en: "Replace first match" }, complexity: "O(n)" },
      { name: ".replaceAll(p, r)", desc: { tr: "Tüm eşleşmeleri değiştir", en: "Replace all matches" }, complexity: "O(n)" },
      { name: ".normalize()", desc: { tr: "Unicode normalizasyonu", en: "Unicode normalization" }, complexity: "O(n)" },
    ]},
    { label: { tr: "erişim / dilim", en: "access / slice" }, methods: [
      { name: ".charAt(i)", desc: { tr: "i. karakteri al", en: "Get character at index i" }, complexity: "O(1)" },
      { name: "str[i]", desc: { tr: "Bracket notation ile erişim", en: "Access with bracket notation" }, complexity: "O(1)" },
      { name: ".slice(s, e)", desc: { tr: "Alt string kopyala (negatif index ok)", en: "Copy substring (negative index ok)" }, complexity: "O(n)", snippet: "'hello'.slice(1,3); // 'el'\n'hello'.slice(-2);  // 'lo'" },
      { name: ".substring(s, e)", desc: { tr: ".slice gibi ama negatif → 0", en: "Like .slice but negative → 0" }, complexity: "O(n)" },
      { name: ".at(i)", desc: { tr: "Negatif indexle de çalışır (.at(-1))", en: "Works with negative index (.at(-1))" }, complexity: "O(1)", snippet: "'hello'.at(-1); // 'o'\n'hello'.at(0);  // 'h'" },
      { name: ".padStart(n, c)", desc: { tr: "Başa c ekle, toplam n uzunluğa", en: "Pad start with c to length n" }, complexity: "O(n)", snippet: "'5'.padStart(3,'0'); // '005'" },
      { name: ".padEnd(n, c)", desc: { tr: "Sona c ekle", en: "Pad end with c" }, complexity: "O(n)" },
    ]},
    { label: { tr: "ascii / char dönüşüm", en: "ascii / char conversion" }, methods: [
      { name: ".charCodeAt(i)", desc: { tr: "i. karakterin ASCII/Unicode kodu", en: "ASCII/Unicode code of char at i" }, complexity: "O(1)", snippet: "'a'.charCodeAt(0); // 97\n'A'.charCodeAt(0); // 65\n'0'.charCodeAt(0); // 48" },
      { name: ".codePointAt(i)", desc: { tr: "Full Unicode code point", en: "Full Unicode code point" }, complexity: "O(1)" },
      { name: "String.fromCharCode(n)", desc: { tr: "ASCII kodu → karakter", en: "ASCII code → character" }, complexity: "O(1)", snippet: "String.fromCharCode(97); // 'a'\n// Harf sırası: charCode - 97 → 0='a', 1='b'..." },
      { name: "String.fromCodePoint(n)", desc: { tr: "Code point → karakter", en: "Code point → character" }, complexity: "O(1)" },
      { name: "c >= 'a' && c <= 'z'", desc: { tr: "Lowercase harf kontrolü", en: "Lowercase letter check" }, complexity: "O(1)" },
      { name: "/[a-z0-9]/i.test(c)", desc: { tr: "Alphanumeric regex kontrolü", en: "Alphanumeric regex check" }, complexity: "O(1)" },
    ]},
  ],
  code: `// Sliding window — longest substring without repeat
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0, max = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l)
      l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}`,
  question: {
    title: "Valid Palindrome",
    difficulty: "easy",
    text: {
      tr: "Sadece alfanumerik karakterleri dikkate al, büyük-küçük harf duyarsız. Palindrome mu?",
      en: "Consider only alphanumeric characters, case-insensitive. Is it a palindrome?"
    },
    example: {
      tr: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`,
      en: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`
    },
    hint: { tr: "temizle → two pointer baş + sondan", en: "clean → two pointer from start + end" },
    solution: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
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
