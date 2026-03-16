export default {
  id: "twopointers", label: "Two Pointers", tag: { tr: "O(n) / in-place", en: "O(n) / in-place" }, icon: "⇔",
  intro: { tr: `İki pointer tekniği, array veya linked list problemlerinde O(n²) brute force'u O(n)'e indirir. Temel fikir: iki index'i koşula göre hareket ettirerek gereksiz iterasyonu ortadan kaldır.

<b>Zıt yönlü (opposite ends):</b> Sol ve sağ başlayıp ortaya doğru yaklaş. Sorted array'de pair sum, palindrome kontrolü, container with most water. <b>Şart:</b> array sorted veya koşul monotonic olmalı.

<b>Aynı yönlü (same direction):</b> Yavaş ve hızlı pointer. Yavaş "yazma" pozisyonunu, hızlı "okuma" pozisyonunu tutar. Remove duplicates, move zeroes, partition gibi in-place soruları.

<b>Fast/Slow (Floyd):</b> Hızlı pointer 2x ilerler. Linked list'te cycle detection, orta nokta bulma, kth from end. Cycle varsa hızlı ve yavaş mutlaka buluşur.

<b>Ne zaman kullan?</b> "Sorted array'de iki eleman bul", "in-place array düzenle", "linked list'te cycle/middle" sinyalleri gelince.`, en: `The two pointer technique reduces O(n²) brute force to O(n) in array or linked list problems. Core idea: move two indices according to conditions to eliminate unnecessary iteration.

<b>Opposite ends:</b> Start from left and right, converge toward center. Use for pair sum in sorted arrays, palindrome checks, container with most water. <b>Requirement:</b> array must be sorted or condition must be monotonic.

<b>Same direction:</b> Slow and fast pointers. Slow holds the "write" position, fast holds the "read" position. Used for in-place problems like remove duplicates, move zeroes, partition.

<b>Fast/Slow (Floyd):</b> Fast pointer moves 2x. Used for cycle detection in linked lists, finding middle node, kth from end. If a cycle exists, fast and slow will always meet.

<b>When to use?</b> Look for signals like "find two elements in sorted array", "modify array in-place", "cycle/middle in linked list".` },
  groups: [
    { label: { tr: "zıt yönlü (↔)", en: "opposite direction (↔)" }, methods: [
      { name: "l=0, r=n-1; while(l<r)", desc: { tr: "Klasik zıt pointer başlangıcı", en: "Classic opposite pointer setup" }, complexity: "O(n)", snippet: "let l = 0, r = arr.length - 1;\nwhile (l < r) {\n  // koşula göre l++ veya r--\n  if (condition) l++;\n  else r--;\n}" },
      { name: "sum < target → l++", desc: { tr: "Sorted pair sum — yetersizse solu artır", en: "Sorted pair sum — increase left if insufficient" }, complexity: "O(n)", snippet: "// Two Sum II (sorted array)\nwhile (l < r) {\n  const sum = nums[l] + nums[r];\n  if (sum === target) return [l, r];\n  if (sum < target) l++;\n  else r--;\n}" },
      { name: "sum > target → r--", desc: { tr: "Sorted pair sum — fazlaysa sağı azalt", en: "Sorted pair sum — decrease right if excess" }, complexity: "O(n)" },
      { name: "palindrome check", desc: { tr: "Baş ve sondan eşleşmeyi kontrol et", en: "Check matching from start and end" }, complexity: "O(n)", snippet: "let l = 0, r = s.length - 1;\nwhile (l < r) {\n  if (s[l] !== s[r]) return false;\n  l++; r--;\n}\nreturn true;" },
      { name: "max area pattern", desc: { tr: "Yüksekliklerde max alan — küçüğü hareket ettir", en: "Max area from heights — move the smaller one" }, complexity: "O(n)", snippet: "// Container With Most Water\nlet max = 0;\nwhile (l < r) {\n  max = Math.max(max, Math.min(h[l], h[r]) * (r - l));\n  if (h[l] < h[r]) l++; else r--;\n}" },
      { name: "3Sum → sort + fix + two ptr", desc: { tr: "Üç eleman: dışı fix, içi two pointer", en: "Three elements: outer fixed, inner two pointer" }, complexity: "O(n²)", snippet: "nums.sort((a,b) => a-b);\nfor (let i = 0; i < nums.length - 2; i++) {\n  if (i > 0 && nums[i] === nums[i-1]) continue; // skip dup\n  let l = i+1, r = nums.length-1;\n  while (l < r) { /* two sum logic */ }\n}" },
    ]},
    { label: { tr: "aynı yönlü (→→)", en: "same direction (→→)" }, methods: [
      { name: "slow/fast write pattern", desc: { tr: "Yavaş=yaz, hızlı=oku (in-place filter)", en: "Slow=write, fast=read (in-place filter)" }, complexity: "O(n)", snippet: "// Remove Duplicates in-place\nlet slow = 1;\nfor (let fast = 1; fast < nums.length; fast++) {\n  if (nums[fast] !== nums[fast-1]) {\n    nums[slow++] = nums[fast];\n  }\n}\nreturn slow; // yeni uzunluk" },
      { name: "move zeroes", desc: { tr: "Sıfırları sona, sırayı koru", en: "Move zeros to end, preserve order" }, complexity: "O(n)", snippet: "let slow = 0;\nfor (let fast = 0; fast < nums.length; fast++) {\n  if (nums[fast] !== 0) {\n    [nums[slow], nums[fast]] = [nums[fast], nums[slow]];\n    slow++;\n  }\n}" },
      { name: "sliding window expand", desc: { tr: "Koşul bozulunca slow ilerle", en: "Move slow when condition breaks" }, complexity: "O(n)" },
      { name: "partition (pivot)", desc: { tr: "Pivot'tan küçükleri sola topla", en: "Gather elements smaller than pivot to left" }, complexity: "O(n)", snippet: "// Dutch National Flag / Quick Select base\nlet lo = 0;\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] < pivot) {\n    [nums[lo], nums[i]] = [nums[i], nums[lo]];\n    lo++;\n  }\n}" },
    ]},
    { label: { tr: "fast / slow (Floyd)", en: "fast / slow (Floyd)" }, methods: [
      { name: "middle of linked list", desc: { tr: "Fast 2x → mid'e ulaşır", en: "Fast 2x → reaches mid" }, complexity: "O(n)", snippet: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n}\n// slow artık ortada" },
      { name: "cycle detection", desc: { tr: "Buluşurlarsa cycle var", en: "If they meet, cycle exists" }, complexity: "O(n)", snippet: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow === fast) return true; // cycle!\n}\nreturn false;" },
      { name: "cycle start (entry point)", desc: { tr: "Buluştuktan sonra birini head'e al, yürü", en: "After meeting, reset one to head, walk together" }, complexity: "O(n)", snippet: "// Cycle başlangıcını bul:\n// 1. slow=fast bulundu\n// 2. slow'u head'e al, ikisi 1'er adım\nlet slow = head;\nwhile (slow !== fast) {\n  slow = slow.next;\n  fast = fast.next;\n}\n// slow === fast === cycle start" },
      { name: "kth from end", desc: { tr: "Fast k adım önde, sonra birlikte yürü", en: "Fast k steps ahead, then walk together" }, complexity: "O(n)", snippet: "let fast = head, slow = head;\n// fast'i k adım ilerlet\nfor (let i = 0; i < k; i++) fast = fast.next;\n// birlikte ilerle\nwhile (fast) { slow = slow.next; fast = fast.next; }\n// slow artık sondan k. node" },
      { name: "happy number", desc: { tr: "Cycle yoksa 1'e ulaşır", en: "If no cycle, reaches 1" }, complexity: "O(log n)" },
    ]},
    { label: { tr: "ipuçları", en: "tips" }, methods: [
      { name: "sorted görürsen → two pointer düşün", desc: { tr: "Binary search veya two pointer", en: "Binary search or two pointer" }, complexity: "" },
      { name: "duplicate skip: nums[i]===nums[i-1]", desc: { tr: "3Sum/4Sum'da duplicate atla", en: "Skip duplicates in 3Sum/4Sum" }, complexity: "" },
      { name: "swap ile in-place", desc: { tr: "[a,b]=[b,a] destructuring swap", en: "[a,b]=[b,a] destructuring swap" }, complexity: "" },
      { name: "slow pointer = 'temiz bölge sonu'", desc: { tr: "Write pointer mantığı", en: "Write pointer logic" }, complexity: "" },
    ]},
  ],
  code: `// Container With Most Water — zıt pointer
function maxArea(height) {
  let l = 0, r = height.length - 1, max = 0;
  while (l < r) {
    max = Math.max(max, Math.min(height[l], height[r]) * (r - l));
    // kısa tarafı hareket ettir — uzun tarafı hareket ettirmek kötüleştirir
    if (height[l] < height[r]) l++;
    else r--;
  }
  return max;
}

// Remove Duplicates (sorted) — aynı yönlü
function removeDuplicates(nums) {
  let slow = 1;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow - 1]) nums[slow++] = nums[fast];
  }
  return slow;
}`,
  question: {
    title: "3Sum",
    difficulty: "medium",
    text: { tr: "Toplamı 0 olan tüm üçlüleri bul (duplicate yok). nums = [-1,0,1,2,-1,-4]", en: "Find all triplets that sum to 0 (no duplicates). nums = [-1,0,1,2,-1,-4]" },
    example: { tr: `Input:  [-1, 0, 1, 2, -1, -4]\nOutput: [[-1,-1,2], [-1,0,1]]`, en: `Input:  [-1, 0, 1, 2, -1, -4]\nOutput: [[-1,-1,2], [-1,0,1]]` },
    hint: "sort → dış döngü fix, iç two pointer. Her adımda duplicate'leri atla",
    solution: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i-1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l+1]) l++;
        while (l < r && nums[r] === nums[r-1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}
// Time: O(n²)  Space: O(1)`
  }
};
