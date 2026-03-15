export default {
  id: "string", label: "String", tag: "immutable", icon: "❝",
  intro: `String'ler JS'te immutable'dır — hiçbir metod orijinal string'i değiştirmez, hep yeni string döner. Bu LeetCode'da kritik bir performans noktasıdır.

<b>Ne zaman kullanılır?</b> Palindrome, anagram, substring arama, pattern matching. String soruları genellikle array metodlarıyla birlikte gelir.

<b>Temel düşünce:</b> String manipülasyonu gerekiyorsa önce .split('') ile array'e çevir, işle, sonra .join('') ile geri string yap. Döngü içinde string += yapmak O(n²) — array kullan sonra join'le.

<b>Sık karşılaşılan patternler:</b> Two pointer (palindrome), sliding window (substring), hashmap (anagram, frequency), ASCII math (char aritmetiği).`,
  groups: [
    { label: "parçalama / birleştirme", methods: [
      { name: ".split(sep)", desc: "String → array (''=>her karakter)", complexity: "O(n)", snippet: "'hello'.split(''); // ['h','e','l','l','o']\n'a-b-c'.split('-'); // ['a','b','c']" },
      { name: ".join(sep)", desc: "Array → string", complexity: "O(n)", snippet: "['a','b','c'].join('-'); // 'a-b-c'\n['h','i'].join(''); // 'hi'" },
      { name: "str + str2", desc: "Concatenation (döngüde arr+join kullan)", complexity: "O(n)", snippet: "// ❌ Döngüde concat → O(n²)\nlet s = '';\nfor(let i=0;i<1000;i++) s += 'x';\n\n// ✅ Array + join → O(n)\nconst arr = [];\nfor(let i=0;i<1000;i++) arr.push('x');\nconst s2 = arr.join('');" },
      { name: "`.${x}`", desc: "Template literal ile birleştir", complexity: "O(n)" },
      { name: ".concat(s2)", desc: "String birleştir, yeni döner", complexity: "O(n)" },
      { name: ".repeat(n)", desc: "n kez tekrarla", complexity: "O(n)", snippet: "'ab'.repeat(3); // 'ababab'" },
    ]},
    { label: "arama / kontrol", methods: [
      { name: ".includes(s)", desc: "Alt string var mı bool", complexity: "O(n)" },
      { name: ".startsWith(s)", desc: "Prefix kontrolü", complexity: "O(k)" },
      { name: ".endsWith(s)", desc: "Suffix kontrolü", complexity: "O(k)" },
      { name: ".indexOf(s)", desc: "İlk konum, yoksa -1", complexity: "O(n)" },
      { name: ".lastIndexOf(s)", desc: "Son konum, yoksa -1", complexity: "O(n)" },
      { name: ".search(regex)", desc: "Regex ile ilk eşleşme indexi", complexity: "O(n)" },
      { name: ".match(regex)", desc: "Eşleşen kısımları array döner", complexity: "O(n)" },
      { name: ".matchAll(regex)", desc: "Tüm eşleşmeler iterator", complexity: "O(n)" },
    ]},
    { label: "dönüşüm", methods: [
      { name: ".toLowerCase()", desc: "Küçük harfe çevir", complexity: "O(n)" },
      { name: ".toUpperCase()", desc: "Büyük harfe çevir", complexity: "O(n)" },
      { name: ".trim()", desc: "Baş-son boşluk sil", complexity: "O(n)" },
      { name: ".trimStart() / .trimEnd()", desc: "Tek taraf boşluk sil", complexity: "O(n)" },
      { name: ".replace(p, r)", desc: "İlk eşleşmeyi değiştir", complexity: "O(n)" },
      { name: ".replaceAll(p, r)", desc: "Tüm eşleşmeleri değiştir", complexity: "O(n)" },
      { name: ".normalize()", desc: "Unicode normalizasyonu", complexity: "O(n)" },
    ]},
    { label: "erişim / dilim", methods: [
      { name: ".charAt(i)", desc: "i. karakteri al", complexity: "O(1)" },
      { name: "str[i]", desc: "Bracket notation ile erişim", complexity: "O(1)" },
      { name: ".slice(s, e)", desc: "Alt string kopyala (negatif index ok)", complexity: "O(n)", snippet: "'hello'.slice(1,3); // 'el'\n'hello'.slice(-2);  // 'lo'" },
      { name: ".substring(s, e)", desc: ".slice gibi ama negatif → 0", complexity: "O(n)" },
      { name: ".at(i)", desc: "Negatif indexle de çalışır (.at(-1))", complexity: "O(1)", snippet: "'hello'.at(-1); // 'o'\n'hello'.at(0);  // 'h'" },
      { name: ".padStart(n, c)", desc: "Başa c ekle, toplam n uzunluğa", complexity: "O(n)", snippet: "'5'.padStart(3,'0'); // '005'" },
      { name: ".padEnd(n, c)", desc: "Sona c ekle", complexity: "O(n)" },
    ]},
    { label: "ascii / char dönüşüm", methods: [
      { name: ".charCodeAt(i)", desc: "i. karakterin ASCII/Unicode kodu", complexity: "O(1)", snippet: "'a'.charCodeAt(0); // 97\n'A'.charCodeAt(0); // 65\n'0'.charCodeAt(0); // 48" },
      { name: ".codePointAt(i)", desc: "Full Unicode code point", complexity: "O(1)" },
      { name: "String.fromCharCode(n)", desc: "ASCII kodu → karakter", complexity: "O(1)", snippet: "String.fromCharCode(97); // 'a'\n// Harf sırası: charCode - 97 → 0='a', 1='b'..." },
      { name: "String.fromCodePoint(n)", desc: "Code point → karakter", complexity: "O(1)" },
      { name: "c >= 'a' && c <= 'z'", desc: "Lowercase harf kontrolü", complexity: "O(1)" },
      { name: "/[a-z0-9]/i.test(c)", desc: "Alphanumeric regex kontrolü", complexity: "O(1)" },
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
    text: "Sadece alfanumerik karakterleri dikkate al, büyük-küçük harf duyarsız. Palindrome mu?",
    example: `Input:  "A man, a plan, a canal: Panama"\nOutput: true\n\nInput:  "race a car"\nOutput: false`,
    hint: "temizle → two pointer baş + sondan",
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
