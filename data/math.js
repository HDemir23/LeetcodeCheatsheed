export default {
  id: "math", label: "Math", tag: { tr: "sayı / bit / modular", en: "number / bit / modular" }, icon: "∑",
  intro: { tr: `JS'te Math objesi tüm matematiksel işlemlerin merkezi. LeetCode'da sayı teorisi, bit manipülasyonu ve modular aritmetik sık karşılaşılan konulardır.

<b>Yuvarlama tuzağı:</b> <code>Math.round(-2.5)</code> → -2 (bankacı yuvarlama değil, "round half up"). <code>Math.floor</code> her zaman aşağı, <code>Math.trunc</code> sıfıra doğru keser — negatif sayılarda fark var: <code>Math.floor(-1.5)</code> = -2, <code>Math.trunc(-1.5)</code> = -1.

<b>Bit manipülasyonu:</b> JS bit operatörleri sayıyı 32-bit signed integer'a çevirir — büyük sayılarda dikkat. XOR (<code>^</code>) ile "tek kalan eleman" bulunur. AND (<code>&</code>) ile çift/tek kontrolü. Shift (<code>>></code>) ile hızlı bölme.

<b>Modular aritmetik:</b> Büyük sayılarda overflow önlemek için <code>(a * b) % mod</code> yerine <code>((a % mod) * (b % mod)) % mod</code> kullan. JS'te negatif modulo: <code>-7 % 3</code> = -1 (matematiksel değil!) → <code>((n % m) + m) % m</code> ile düzelt.

<b>Number sınırları:</b> <code>Number.MAX_SAFE_INTEGER</code> = 2^53-1. Daha büyük sayılar için <code>BigInt</code> kullan.`,
    en: `The Math object in JS is the hub for all mathematical operations. Number theory, bit manipulation, and modular arithmetic are common topics in LeetCode.

<b>Rounding pitfall:</b> <code>Math.round(-2.5)</code> → -2 (not banker's rounding, "round half up"). <code>Math.floor</code> always rounds down, <code>Math.trunc</code> truncates toward zero — difference with negatives: <code>Math.floor(-1.5)</code> = -2, <code>Math.trunc(-1.5)</code> = -1.

<b>Bit manipulation:</b> JS bitwise operators convert numbers to 32-bit signed integers — be careful with large numbers. XOR (<code>^</code>) finds "the single remaining element". AND (<code>&</code>) for even/odd check. Shift (<code>>></code>) for fast division.

<b>Modular arithmetic:</b> To prevent overflow with large numbers, use <code>((a % mod) * (b % mod)) % mod</code> instead of <code>(a * b) % mod</code>. JS negative modulo: <code>-7 % 3</code> = -1 (not mathematical!) → fix with <code>((n % m) + m) % m</code>.

<b>Number limits:</b> <code>Number.MAX_SAFE_INTEGER</code> = 2^53-1. Use <code>BigInt</code> for larger numbers.`
  },
  groups: [
    { label: { tr: "yuvarlama", en: "rounding" }, methods: [
      { name: "Math.floor(x)", desc: { tr: "Aşağı yuvarla (−∞ yönü)", en: "Round down (toward −∞)" }, complexity: "O(1)", snippet: "Math.floor(4.9);  //  4\nMath.floor(-4.1); // -5  ← dikkat!\nMath.floor(-4.9); // -5" },
      { name: "Math.ceil(x)", desc: { tr: "Yukarı yuvarla (+∞ yönü)", en: "Round up (toward +∞)" }, complexity: "O(1)", snippet: "Math.ceil(4.1);  //  5\nMath.ceil(-4.9); // -4  ← dikkat!" },
      { name: "Math.round(x)", desc: { tr: ".5 ve üstü yukarı yuvarla", en: "Round .5 and above up" }, complexity: "O(1)", snippet: "Math.round(4.5);  //  5\nMath.round(-4.5); // -4  ← sıfıra doğru!" },
      { name: "Math.trunc(x)", desc: { tr: "Ondalık kısmı at (sıfıra doğru kes)", en: "Truncate decimal (toward zero)" }, complexity: "O(1)", snippet: "Math.trunc(4.9);  //  4\nMath.trunc(-4.9); // -4  ← floor'dan farklı!\n// ~~x de aynı işi yapar (32-bit için)" },
      { name: "~~x", desc: { tr: "Hızlı trunc (bitwise, 32-bit safe)", en: "Fast trunc (bitwise, 32-bit safe)" }, complexity: "O(1)", snippet: "~~4.9;   //  4\n~~-4.9;  // -4\n// ⚠️ |x| > 2^31 ise yanlış sonuç!" },
      { name: "x | 0", desc: { tr: "Hızlı trunc (alternatif)", en: "Fast trunc (alternative)" }, complexity: "O(1)", snippet: "4.9 | 0;   //  4\n-4.9 | 0;  // -4" },
      { name: "x.toFixed(n)", desc: { tr: "n ondalık basamağa yuvarla (string döner!)", en: "Round to n decimals (returns string!)" }, complexity: "O(1)", snippet: "(3.14159).toFixed(2); // '3.14' — STRING!\nparseFloat((3.14159).toFixed(2)); // 3.14" },
      { name: "x.toPrecision(n)", desc: { tr: "n anlamlı basamak (string döner)", en: "n significant digits (returns string)" }, complexity: "O(1)", snippet: "(123.456).toPrecision(5); // '123.46'" },
    ]},
    { label: { tr: "min / max / abs", en: "min / max / abs" }, methods: [
      { name: "Math.max(a, b, ...)", desc: { tr: "En büyük değer", en: "Maximum value" }, complexity: "O(n)", snippet: "Math.max(1, 5, 3);      // 5\nMath.max(...arr);        // spread ile array\n// ⚠️ Büyük array'de spread stack overflow!\n// Güvenli: arr.reduce((a,b) => Math.max(a,b))" },
      { name: "Math.min(a, b, ...)", desc: { tr: "En küçük değer", en: "Minimum value" }, complexity: "O(n)", snippet: "Math.min(1, 5, 3);   // 1\nMath.min(...arr);     // spread ile\n// Sonsuz başlangıç: let min = Infinity;" },
      { name: "Math.abs(x)", desc: { tr: "Mutlak değer", en: "Absolute value" }, complexity: "O(1)", snippet: "Math.abs(-5);  // 5\nMath.abs(5);   // 5\n// İki sayı arası fark: Math.abs(a - b)" },
      { name: "Math.sign(x)", desc: { tr: "-1 / 0 / 1 döner", en: "Returns -1 / 0 / 1" }, complexity: "O(1)", snippet: "Math.sign(-7); // -1\nMath.sign(0);  //  0\nMath.sign(5);  //  1\n// Yön kontrolü için kullanışlı" },
      { name: "Math.clamp (yok ama pattern)", desc: { tr: "Değeri [min,max] aralığına sıkıştır", en: "Clamp value to [min,max] range" }, complexity: "O(1)", snippet: "// JS'te Math.clamp yok — elle yaz:\nconst clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));\nclamp(15, 0, 10); // 10\nclamp(-3, 0, 10); //  0" },
    ]},
    { label: { tr: "kuvvet / kök / log", en: "power / root / log" }, methods: [
      { name: "Math.pow(x, y)", desc: { tr: "x üzeri y", en: "x to the power of y" }, complexity: "O(1)", snippet: "Math.pow(2, 10);  // 1024\n2 ** 10;           // 1024 — aynı şey" },
      { name: "Math.sqrt(x)", desc: { tr: "Karekök", en: "Square root" }, complexity: "O(1)", snippet: "Math.sqrt(16);  // 4\nMath.sqrt(2);   // 1.414..." },
      { name: "Math.cbrt(x)", desc: { tr: "Küp kök", en: "Cube root" }, complexity: "O(1)", snippet: "Math.cbrt(27);  // 3\nMath.cbrt(-8);  // -2" },
      { name: "Math.log(x)", desc: { tr: "Doğal logaritma (ln)", en: "Natural logarithm (ln)" }, complexity: "O(1)", snippet: "Math.log(Math.E);  // 1\nMath.log(10);      // 2.302..." },
      { name: "Math.log10(x)", desc: { tr: "10 tabanında log", en: "Base 10 logarithm" }, complexity: "O(1)", snippet: "Math.log10(100);  // 2\nMath.log10(1000); // 3" },
      { name: "Math.log2(x)", desc: { tr: "2 tabanında log", en: "Base 2 logarithm" }, complexity: "O(1)", snippet: "Math.log2(8);   // 3\nMath.log2(1024); // 10" },
      { name: "Math.exp(x)", desc: { tr: "e^x (Math.E ** x)", en: "e^x (Math.E ** x)" }, complexity: "O(1)" },
    ]},
    { label: { tr: "rastgele / trigonometri", en: "random / trigonometry" }, methods: [
      { name: "Math.random()", desc: { tr: "[0, 1) rastgele sayı", en: "Random number in [0, 1)" }, complexity: "O(1)", snippet: "Math.random();              // 0.xxx\nMath.floor(Math.random() * n); // 0..n-1\nMath.floor(Math.random() * (max - min + 1)) + min; // min..max" },
      { name: "Math.sin / cos / tan", desc: { tr: "Trigonometrik fonksiyonlar (radyan!)", en: "Trigonometric functions (radians!)" }, complexity: "O(1)", snippet: "Math.sin(0);            // 0\nMath.sin(Math.PI / 2);  // 1\n// Derece → radyan: deg * Math.PI / 180" },
      { name: "Math.asin / acos / atan", desc: { tr: "Ters trigonometrik (radyan döner)", en: "Inverse trigonometric (returns radians)" }, complexity: "O(1)" },
      { name: "Math.atan2(y, x)", desc: { tr: "Açıyı (radyan) döndür", en: "Return angle (radians)" }, complexity: "O(1)", snippet: "// 0,0'dan x,y'ye açı\nMath.atan2(1, 1);  // 0.785 (45°)" },
      { name: "Math.PI, Math.E, ...", desc: { tr: "Matematik sabitleri", en: "Mathematical constants" }, complexity: "O(1)", snippet: "Math.PI       // 3.14159...\nMath.E        // 2.71828...\nMath.SQRT2    // 1.414..." },
    ]},
    { label: { tr: "bit operatörleri", en: "bitwise operators" }, methods: [
      { name: "& (AND)", desc: { tr: "Her iki bit 1 ise 1", en: "1 if both bits are 1" }, complexity: "O(1)", snippet: "5 & 3;  // 0101 & 0011 = 0001 = 1\n// Çift/tek kontrolü: (n & 1) === 0" },
      { name: "| (OR)", desc: { tr: "En az biri 1 ise 1", en: "1 if at least one bit is 1" }, complexity: "O(1)", snippet: "5 | 3;  // 0101 | 0011 = 0111 = 7" },
      { name: "^ (XOR)", desc: { tr: "Sadece biri 1 ise 1", en: "1 if exactly one bit is 1" }, complexity: "O(1)", snippet: "5 ^ 3;  // 0101 ^ 0011 = 0110 = 6\n// Tek kalan eleman: [a,a,b,b,c].reduce((x,y)=>x^y) → c" },
      { name: "~ (NOT)", desc: { tr: "Bitleri ters çevir", en: "Flip all bits" }, complexity: "O(1)", snippet: "~5;  // -6 (32-bit signed)\n// ~~x = trunc(x)" },
      { name: "<< (left shift)", desc: { tr: "Sola kaydır = 2^n ile çarp", en: "Left shift = multiply by 2^n" }, complexity: "O(1)", snippet: "5 << 1;  // 10 (5 * 2)\n5 << 2;  // 20 (5 * 4)" },
      { name: ">> (right shift)", desc: { tr: "Sağa kaydır = 2^n ile böl (sign preserved)", en: "Right shift = divide by 2^n (sign preserved)" }, complexity: "O(1)", snippet: "10 >> 1;  // 5 (10 / 2)\n-10 >> 1;  // -5 (sign preserved)" },
      { name: ">>> (unsigned right shift)", desc: { tr: "Sağa kaydır (sign bit sıfırlanır)", en: "Right shift (sign bit zeroed)" }, complexity: "O(1)", snippet: "-1 >>> 0;  // 4294967295 (max uint32)\n// unsigned 32-bit değeri almak için" },
    ]},
    { label: { tr: "sayı kontrolü / dönüşüm", en: "number check / conversion" }, methods: [
      { name: "Number.isFinite(x)", desc: { tr: "Sınırlı sayı mı?", en: "Is finite number?" }, complexity: "O(1)", snippet: "Number.isFinite(5);      // true\nNumber.isFinite(Infinity); // false\nNumber.isFinite(NaN);     // false" },
      { name: "Number.isInteger(x)", desc: { tr: "Tam sayı mı?", en: "Is integer?" }, complexity: "O(1)", snippet: "Number.isInteger(5);   // true\nNumber.isInteger(5.0); // true\nNumber.isInteger(5.1); // false" },
      { name: "Number.isNaN(x)", desc: { tr: "Gerçekten NaN mı?", en: "Is really NaN?" }, complexity: "O(1)", snippet: "Number.isNaN(NaN);     // true\nNumber.isNaN('hello'); // false\n// global isNaN() coerce eder — güvenli değil!" },
      { name: "Number.isSafeInteger(x)", desc: { tr: "Güvenli tam sayı aralığında mı?", en: "Is within safe integer range?" }, complexity: "O(1)", snippet: "Number.isSafeInteger(2**53 - 1);  // true\nNumber.isSafeInteger(2**53);      // false" },
      { name: "parseInt(s, radix)", desc: { tr: "String'i integer'a çevir", en: "Convert string to integer" }, complexity: "O(n)", snippet: "parseInt('42');      // 42\nparseInt('1010', 2); // 10 (binary)\nparseInt('ff', 16);  // 255 (hex)" },
      { name: "parseFloat(s)", desc: { tr: "String'i float'a çevir", en: "Convert string to float" }, complexity: "O(n)", snippet: "parseFloat('3.14');  // 3.14\nparseFloat('3.14abc'); // 3.14 (stops at non-digit)" },
      { name: "x.toString(radix)", desc: { tr: "Sayıyı string'e (farklı tabanda)", en: "Number to string (in different base)" }, complexity: "O(log x)", snippet: "(10).toString(2);   // '1010'\n(255).toString(16); // 'ff'" },
      { name: "BigInt(x)", desc: { tr: "Sınırsız boyutlu integer", en: "Unlimited size integer" }, complexity: "O(n)", snippet: "BigInt(9007199254740993);  // 9007199254740993n\n10n + 20n;  // 30n\n// ⚠️ Number ile karışık işlem yapılmaz!" },
    ]},
  ],
  code: `// Tek kalan elemanı bul (XOR)
function singleNumber(nums) {
  return nums.reduce((a, b) => a ^ b);
}

// Basamak toplamı
function digitSum(n) {
  let sum = 0;
  while (n > 0) {
    sum += n % 10;
    n = Math.floor(n / 10);
  }
  return sum;
}`,
  question: {
    title: "Reverse Integer",
    difficulty: "medium",
    text: { tr: "32-bit signed integer veriliyor. Sayıyı ters çevir. Ters çevrilmiş sayı 32-bit aralığının dışına çıkarsa 0 döndür.", en: "Given a 32-bit signed integer, reverse its digits. If the reversed number overflows 32-bit range, return 0." },
    example: { tr: `Input:  123\nOutput: 321\n\nInput:  -123\nOutput: -321\n\nInput:  1534236469\nOutput: 0  // overflow!`, en: `Input:  123\nOutput: 321\n\nInput:  -123\nOutput: -321\n\nInput:  1534236469\nOutput: 0  // overflow!` },
    hint: "modulo 10 ile son basamağı al,Math.trunc(n/10) ile bir basamak kaydır",
    solution: `function reverse(x) {
  const INT_MAX = 2 ** 31 - 1;
  const INT_MIN = -(2 ** 31);
  
  let rev = 0;
  while (x !== 0) {
    const pop = x % 10;
    x = Math.trunc(x / 10);
    
    if (rev > INT_MAX / 10 || (rev === INT_MAX / 10 && pop > 7)) return 0;
    if (rev < INT_MIN / 10 || (rev === INT_MIN / 10 && pop < -8)) return 0;
    
    rev = rev * 10 + pop;
  }
  return rev;
}
// Time: O(log n)  Space: O(1)`
  }
};
