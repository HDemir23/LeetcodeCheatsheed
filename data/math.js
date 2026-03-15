export default {
  id: "math", label: "Math", tag: "sayı / bit / modular", icon: "∑",
  intro: `JS'te Math objesi tüm matematiksel işlemlerin merkezi. LeetCode'da sayı teorisi, bit manipülasyonu ve modular aritmetik sık karşılaşılan konulardır.

<b>Yuvarlama tuzağı:</b> <code>Math.round(-2.5)</code> → -2 (bankacı yuvarlama değil, "round half up"). <code>Math.floor</code> her zaman aşağı, <code>Math.trunc</code> sıfıra doğru keser — negatif sayılarda fark var: <code>Math.floor(-1.5)</code> = -2, <code>Math.trunc(-1.5)</code> = -1.

<b>Bit manipülasyonu:</b> JS bit operatörleri sayıyı 32-bit signed integer'a çevirir — büyük sayılarda dikkat. XOR (<code>^</code>) ile "tek kalan eleman" bulunur. AND (<code>&</code>) ile çift/tek kontrolü. Shift (<code>>></code>) ile hızlı bölme.

<b>Modular aritmetik:</b> Büyük sayılarda overflow önlemek için <code>(a * b) % mod</code> yerine <code>((a % mod) * (b % mod)) % mod</code> kullan. JS'te negatif modulo: <code>-7 % 3</code> = -1 (matematiksel değil!) → <code>((n % m) + m) % m</code> ile düzelt.

<b>Number sınırları:</b> <code>Number.MAX_SAFE_INTEGER</code> = 2^53-1. Daha büyük sayılar için <code>BigInt</code> kullan.`,
  groups: [
    { label: "yuvarlama", methods: [
      { name: "Math.floor(x)", desc: "Aşağı yuvarla (−∞ yönü)", complexity: "O(1)", snippet: "Math.floor(4.9);  //  4\nMath.floor(-4.1); // -5  ← dikkat!\nMath.floor(-4.9); // -5" },
      { name: "Math.ceil(x)", desc: "Yukarı yuvarla (+∞ yönü)", complexity: "O(1)", snippet: "Math.ceil(4.1);  //  5\nMath.ceil(-4.9); // -4  ← dikkat!" },
      { name: "Math.round(x)", desc: ".5 ve üstü yukarı yuvarla", complexity: "O(1)", snippet: "Math.round(4.5);  //  5\nMath.round(-4.5); // -4  ← sıfıra doğru!" },
      { name: "Math.trunc(x)", desc: "Ondalık kısmı at (sıfıra doğru kes)", complexity: "O(1)", snippet: "Math.trunc(4.9);  //  4\nMath.trunc(-4.9); // -4  ← floor'dan farklı!\n// ~~x de aynı işi yapar (32-bit için)" },
      { name: "~~x", desc: "Hızlı trunc (bitwise, 32-bit safe)", complexity: "O(1)", snippet: "~~4.9;   //  4\n~~-4.9;  // -4\n// ⚠️ |x| > 2^31 ise yanlış sonuç!" },
      { name: "x | 0", desc: "Hızlı trunc (alternatif)", complexity: "O(1)", snippet: "4.9 | 0;   //  4\n-4.9 | 0;  // -4" },
      { name: "x.toFixed(n)", desc: "n ondalık basamağa yuvarla (string döner!)", complexity: "O(1)", snippet: "(3.14159).toFixed(2); // '3.14' — STRING!\nparseFloat((3.14159).toFixed(2)); // 3.14" },
      { name: "x.toPrecision(n)", desc: "n anlamlı basamak (string döner)", complexity: "O(1)", snippet: "(123.456).toPrecision(5); // '123.46'" },
    ]},
    { label: "min / max / abs", methods: [
      { name: "Math.max(a, b, ...)", desc: "En büyük değer", complexity: "O(n)", snippet: "Math.max(1, 5, 3);      // 5\nMath.max(...arr);        // spread ile array\n// ⚠️ Büyük array'de spread stack overflow!\n// Güvenli: arr.reduce((a,b) => Math.max(a,b))" },
      { name: "Math.min(a, b, ...)", desc: "En küçük değer", complexity: "O(n)", snippet: "Math.min(1, 5, 3);   // 1\nMath.min(...arr);     // spread ile\n// Sonsuz başlangıç: let min = Infinity;" },
      { name: "Math.abs(x)", desc: "Mutlak değer", complexity: "O(1)", snippet: "Math.abs(-5);  // 5\nMath.abs(5);   // 5\n// İki sayı arası fark: Math.abs(a - b)" },
      { name: "Math.sign(x)", desc: "-1 / 0 / 1 döner", complexity: "O(1)", snippet: "Math.sign(-7); // -1\nMath.sign(0);  //  0\nMath.sign(5);  //  1\n// Yön kontrolü için kullanışlı" },
      { name: "Math.clamp (yok ama pattern)", desc: "Değeri [min,max] aralığına sıkıştır", complexity: "O(1)", snippet: "// JS'te Math.clamp yok — elle yaz:\nconst clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));\nclamp(15, 0, 10); // 10\nclamp(-3, 0, 10); //  0" },
    ]},
    { label: "kuvvet / kök / log", methods: [
      { name: "Math.pow(x, y)", desc: "x üzeri y (** operatörü de kullanılabilir)", complexity: "O(1)", snippet: "Math.pow(2, 10); // 1024\n2 ** 10;         // 1024 — daha modern" },
      { name: "Math.sqrt(x)", desc: "Karekök", complexity: "O(1)", snippet: "Math.sqrt(16); // 4\nMath.sqrt(2);  // 1.4142...\n// ⚠️ Math.sqrt(-1) → NaN (kompleks yok)" },
      { name: "Math.cbrt(x)", desc: "Küp kök", complexity: "O(1)", snippet: "Math.cbrt(27);  // 3\nMath.cbrt(-8);  // -2" },
      { name: "Math.hypot(a, b)", desc: "√(a²+b²) — Pisagor", complexity: "O(n)", snippet: "Math.hypot(3, 4);    // 5\nMath.hypot(1, 1, 1); // √3 ≈ 1.732\n// 2D mesafe: Math.hypot(x2-x1, y2-y1)" },
      { name: "Math.log(x)", desc: "Doğal logaritma (ln)", complexity: "O(1)", snippet: "Math.log(Math.E); // 1\nMath.log(1);      // 0\n// log_b(x) = Math.log(x) / Math.log(b)" },
      { name: "Math.log2(x)", desc: "2 tabanında logaritma", complexity: "O(1)", snippet: "Math.log2(8);  // 3\nMath.log2(16); // 4\n// Bit sayısı: Math.floor(Math.log2(n)) + 1" },
      { name: "Math.log10(x)", desc: "10 tabanında logaritma", complexity: "O(1)", snippet: "Math.log10(1000); // 3\n// Basamak sayısı: Math.floor(Math.log10(n)) + 1" },
    ]},
    { label: "sabitler", methods: [
      { name: "Math.PI", desc: "π ≈ 3.14159...", complexity: "", snippet: "Math.PI;          // 3.141592653589793\n// Çevre: 2 * Math.PI * r\n// Alan: Math.PI * r * r" },
      { name: "Math.E", desc: "e ≈ 2.71828...", complexity: "", snippet: "Math.E;  // 2.718281828459045" },
      { name: "Math.SQRT2", desc: "√2 ≈ 1.41421...", complexity: "" },
      { name: "Infinity / -Infinity", desc: "Sonsuz değerler", complexity: "", snippet: "let max = -Infinity; // en büyük arama başlangıcı\nlet min =  Infinity; // en küçük arama başlangıcı\n1 / 0;               // Infinity\nNumber.isFinite(Infinity); // false" },
      { name: "Number.MAX_SAFE_INTEGER", desc: "2^53 - 1 = 9007199254740991", complexity: "", snippet: "Number.MAX_SAFE_INTEGER; // 9_007_199_254_740_991\nNumber.MIN_SAFE_INTEGER; // -9_007_199_254_740_991\n// Daha büyük: BigInt(n) veya n+'n'" },
      { name: "Number.MAX_VALUE", desc: "JS'te temsil edilebilen en büyük float", complexity: "" },
      { name: "Number.EPSILON", desc: "Float hassasiyet sınırı (~2.22e-16)", complexity: "", snippet: "// Float karşılaştırma:\nMath.abs(a - b) < Number.EPSILON\n// 0.1 + 0.2 === 0.3 → false (float bug!)" },
    ]},
    { label: "random / trigonometri", methods: [
      { name: "Math.random()", desc: "[0, 1) arası rastgele float", complexity: "O(1)", snippet: "Math.random();                        // 0.0 - 0.999...\nMath.floor(Math.random() * n);        // 0 - n-1\nMath.floor(Math.random() * (b-a)) + a; // a - b-1" },
      { name: "Math.sin(x) / Math.cos(x)", desc: "Trigonometrik fonksiyonlar (radyan)", complexity: "O(1)", snippet: "Math.sin(Math.PI / 2); // 1\nMath.cos(0);           // 1\n// Derece → radyan: deg * Math.PI / 180" },
      { name: "Math.atan2(y, x)", desc: "Açı (radyan) — atan'ın 4-quadrant versiyonu", complexity: "O(1)", snippet: "Math.atan2(1, 1);  // π/4 ≈ 0.785 (45°)\nMath.atan2(-1, 1); // -π/4" },
    ]},
    { label: "bit manipülasyonu", methods: [
      { name: "n & 1", desc: "Tek mi? (0=çift, 1=tek)", complexity: "O(1)", snippet: "5 & 1;  // 1 (tek)\n4 & 1;  // 0 (çift)\n// n % 2 === 0 yerine daha hızlı" },
      { name: "n >> 1", desc: "2'ye böl (floor), signed right shift", complexity: "O(1)", snippet: "10 >> 1;  // 5\n7 >> 1;   // 3  (floor(7/2))\n// Binary search mid: lo + ((hi-lo) >> 1)" },
      { name: "n << 1", desc: "2 ile çarp, left shift", complexity: "O(1)", snippet: "3 << 1;  // 6\n1 << 4;  // 16  (2^4)" },
      { name: "a ^ b (XOR)", desc: "Bit XOR — farklı bitleri 1 yapar", complexity: "O(1)", snippet: "// 'Tek kalan eleman' klasik LeetCode:\n[1,2,1,3,2].reduce((a,b) => a^b); // 3\n\n// Swap (temp olmadan):\na ^= b; b ^= a; a ^= b;\n\n// Aynı mı? a^b === 0" },
      { name: "a & b (AND)", desc: "Ortak bitler", complexity: "O(1)", snippet: "// 2'nin kuvveti mi?\nconst isPow2 = n => n > 0 && (n & (n-1)) === 0;\nisPow2(8);  // true\nisPow2(6);  // false" },
      { name: "a | b (OR)", desc: "En az birinde olan bitler", complexity: "O(1)", snippet: "// Flag kombinasyonu:\nconst READ  = 0b001;\nconst WRITE = 0b010;\nconst perm = READ | WRITE; // 0b011 = 3" },
      { name: "~n", desc: "Bitwise NOT — -(n+1)", complexity: "O(1)", snippet: "~5;   // -6\n~-1;  //  0\n// indexOf ile: if (~arr.indexOf(x)) { found }" },
      { name: "n.toString(2)", desc: "Binary string'e çevir", complexity: "O(log n)", snippet: "(10).toString(2);  // '1010'\n(255).toString(16); // 'ff'\n// Binary string → number:\nparseInt('1010', 2); // 10" },
      { name: "popcount (bit sayısı)", desc: "1 olan bitleri say", complexity: "O(log n)", snippet: "// Brian Kernighan algoritması:\nfunction countBits(n) {\n  let count = 0;\n  while (n) { n &= n - 1; count++; }\n  return count;\n}\n// Veya: n.toString(2).split('0').join('').length" },
    ]},
    { label: "sayı teorisi / LeetCode", methods: [
      { name: "GCD (EBOB)", desc: "Öklid algoritması", complexity: "O(log min)", snippet: "function gcd(a, b) {\n  return b === 0 ? a : gcd(b, a % b);\n}\ngcd(12, 8); // 4\n\n// LCM (EKOK):\nconst lcm = (a, b) => (a / gcd(a, b)) * b;" },
      { name: "modular aritmetik", desc: "Büyük sayılarda overflow önleme", complexity: "O(1)", snippet: "const MOD = 1e9 + 7;\n\n// Toplama:\n(a + b) % MOD\n\n// Çarpma (overflow güvenli):\n((a % MOD) * (b % MOD)) % MOD\n\n// Negatif mod düzeltme:\n((n % m) + m) % m" },
      { name: "asal sayı kontrolü", desc: "O(√n) primality test", complexity: "O(√n)", snippet: "function isPrime(n) {\n  if (n < 2) return false;\n  for (let i = 2; i * i <= n; i++)\n    if (n % i === 0) return false;\n  return true;\n}" },
      { name: "Sieve of Eratosthenes", desc: "n'e kadar tüm asallar — O(n log log n)", complexity: "O(n log log n)", snippet: "function sieve(n) {\n  const isPrime = new Array(n+1).fill(true);\n  isPrime[0] = isPrime[1] = false;\n  for (let i = 2; i*i <= n; i++)\n    if (isPrime[i])\n      for (let j = i*i; j <= n; j += i)\n        isPrime[j] = false;\n  return isPrime;\n}" },
      { name: "fast power (üs alma)", desc: "x^n → O(log n) — büyük üsler için", complexity: "O(log n)", snippet: "function fastPow(x, n, mod) {\n  let result = 1n;\n  x = BigInt(x); n = BigInt(n); mod = BigInt(mod);\n  while (n > 0n) {\n    if (n & 1n) result = result * x % mod;\n    x = x * x % mod;\n    n >>= 1n;\n  }\n  return Number(result);\n}" },
      { name: "dijital kök", desc: "Tekrar tekrar rakam topla → tek basamak", complexity: "O(1)", snippet: "// O(1) formül (9'un özelliği):\nfunction digitalRoot(n) {\n  return n === 0 ? 0 : 1 + (n - 1) % 9;\n}" },
      { name: "BigInt", desc: "2^53'ten büyük integer işlemleri", complexity: "", snippet: "const big = 9007199254740993n; // n suffix\nBigInt(Number.MAX_SAFE_INTEGER) + 1n;\n\n// ⚠️ BigInt ve Number karıştırılamaz:\n// 1n + 1 → TypeError\n// Number(bigInt) ile çevir" },
    ]},
  ],
  code: `// Bit manipülasyonu — Single Number (LeetCode 136)
// Tüm sayılar çift, sadece biri tek → XOR ile bul
function singleNumber(nums) {
  return nums.reduce((acc, n) => acc ^ n, 0);
  // XOR özelliği: a^a=0, a^0=a, sıra önemli değil
}

// Power of Two kontrolü
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
  // 8 = 1000, 7 = 0111 → AND = 0 ✓
}

// Modular exponentiation
function myPow(x, n) {
  if (n < 0) { x = 1 / x; n = -n; }
  let result = 1;
  while (n > 0) {
    if (n & 1) result *= x;
    x *= x;
    n >>= 1;
  }
  return result;
}`,
  question: {
    title: "Reverse Integer",
    difficulty: "medium",
    text: "32-bit signed integer x'i tersine çevir. Sonuç [-2^31, 2^31-1] dışındaysa 0 döndür.",
    example: `Input:  x = 123\nOutput: 321\n\nInput:  x = -120\nOutput: -21\n\nInput:  x = 1534236469\nOutput: 0  // overflow`,
    hint: "her iterasyonda x%10 al, rev = rev*10 + digit. Overflow kontrolü: |rev| > 2^31-1 ise dur",
    solution: `function reverse(x) {
  const MAX = 2 ** 31 - 1; // 2147483647
  const MIN = -(2 ** 31);  // -2147483648
  let rev = 0;
  while (x !== 0) {
    const digit = x % 10;
    x = Math.trunc(x / 10);
    rev = rev * 10 + digit;
    if (rev > MAX || rev < MIN) return 0;
  }
  return rev;
}
// Time: O(log x)  Space: O(1)`
  }
};
