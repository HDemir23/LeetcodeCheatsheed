export default {
  id: "twopointers", label: "Two Pointers", tag: "O(n) / in-place", icon: "⇔",
  intro: `İki pointer tekniği, array veya linked list problemlerinde O(n²) brute force'u O(n)'e indirir. Temel fikir: iki index'i koşula göre hareket ettirerek gereksiz iterasyonu ortadan kaldır.

<b>Zıt yönlü (opposite ends):</b> Sol ve sağ başlayıp ortaya doğru yaklaş. Sorted array'de pair sum, palindrome kontrolü, container with most water. <b>Şart:</b> array sorted veya koşul monotonic olmalı.

<b>Aynı yönlü (same direction):</b> Yavaş ve hızlı pointer. Yavaş "yazma" pozisyonunu, hızlı "okuma" pozisyonunu tutar. Remove duplicates, move zeroes, partition gibi in-place soruları.

<b>Fast/Slow (Floyd):</b> Hızlı pointer 2x ilerler. Linked list'te cycle detection, orta nokta bulma, kth from end. Cycle varsa hızlı ve yavaş mutlaka buluşur.

<b>Ne zaman kullan?</b> "Sorted array'de iki eleman bul", "in-place array düzenle", "linked list'te cycle/middle" sinyalleri gelince.`,
  groups: [
    { label: "zıt yönlü (↔)", methods: [
      { name: "l=0, r=n-1; while(l<r)", desc: "Klasik zıt pointer başlangıcı", complexity: "O(n)", snippet: "let l = 0, r = arr.length - 1;\nwhile (l < r) {\n  // koşula göre l++ veya r--\n  if (condition) l++;\n  else r--;\n}" },
      { name: "sum < target → l++", desc: "Sorted pair sum — yetersizse solu artır", complexity: "O(n)", snippet: "// Two Sum II (sorted array)\nwhile (l < r) {\n  const sum = nums[l] + nums[r];\n  if (sum === target) return [l, r];\n  if (sum < target) l++;\n  else r--;\n}" },
      { name: "sum > target → r--", desc: "Sorted pair sum — fazlaysa sağı azalt", complexity: "O(n)" },
      { name: "palindrome check", desc: "Baş ve sondan eşleşmeyi kontrol et", complexity: "O(n)", snippet: "let l = 0, r = s.length - 1;\nwhile (l < r) {\n  if (s[l] !== s[r]) return false;\n  l++; r--;\n}\nreturn true;" },
      { name: "max area pattern", desc: "Yüksekliklerde max alan — küçüğü hareket ettir", complexity: "O(n)", snippet: "// Container With Most Water\nlet max = 0;\nwhile (l < r) {\n  max = Math.max(max, Math.min(h[l], h[r]) * (r - l));\n  if (h[l] < h[r]) l++; else r--;\n}" },
      { name: "3Sum → sort + fix + two ptr", desc: "Üç eleman: dışı fix, içi two pointer", complexity: "O(n²)", snippet: "nums.sort((a,b) => a-b);\nfor (let i = 0; i < nums.length - 2; i++) {\n  if (i > 0 && nums[i] === nums[i-1]) continue; // skip dup\n  let l = i+1, r = nums.length-1;\n  while (l < r) { /* two sum logic */ }\n}" },
    ]},
    { label: "aynı yönlü (→→)", methods: [
      { name: "slow/fast write pattern", desc: "Yavaş=yaz, hızlı=oku (in-place filter)", complexity: "O(n)", snippet: "// Remove Duplicates in-place\nlet slow = 1;\nfor (let fast = 1; fast < nums.length; fast++) {\n  if (nums[fast] !== nums[fast-1]) {\n    nums[slow++] = nums[fast];\n  }\n}\nreturn slow; // yeni uzunluk" },
      { name: "move zeroes", desc: "Sıfırları sona, sırayı koru", complexity: "O(n)", snippet: "let slow = 0;\nfor (let fast = 0; fast < nums.length; fast++) {\n  if (nums[fast] !== 0) {\n    [nums[slow], nums[fast]] = [nums[fast], nums[slow]];\n    slow++;\n  }\n}" },
      { name: "sliding window expand", desc: "Koşul bozulunca slow ilerle", complexity: "O(n)" },
      { name: "partition (pivot)", desc: "Pivot'tan küçükleri sola topla", complexity: "O(n)", snippet: "// Dutch National Flag / Quick Select base\nlet lo = 0;\nfor (let i = 0; i < nums.length; i++) {\n  if (nums[i] < pivot) {\n    [nums[lo], nums[i]] = [nums[i], nums[lo]];\n    lo++;\n  }\n}" },
    ]},
    { label: "fast / slow (Floyd)", methods: [
      { name: "middle of linked list", desc: "Fast 2x → mid'e ulaşır", complexity: "O(n)", snippet: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n}\n// slow artık ortada" },
      { name: "cycle detection", desc: "Buluşurlarsa cycle var", complexity: "O(n)", snippet: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow === fast) return true; // cycle!\n}\nreturn false;" },
      { name: "cycle start (entry point)", desc: "Buluştuktan sonra birini head'e al, yürü", complexity: "O(n)", snippet: "// Cycle başlangıcını bul:\n// 1. slow=fast bulundu\n// 2. slow'u head'e al, ikisi 1'er adım\nlet slow = head;\nwhile (slow !== fast) {\n  slow = slow.next;\n  fast = fast.next;\n}\n// slow === fast === cycle start" },
      { name: "kth from end", desc: "Fast k adım önde, sonra birlikte yürü", complexity: "O(n)", snippet: "let fast = head, slow = head;\n// fast'i k adım ilerlet\nfor (let i = 0; i < k; i++) fast = fast.next;\n// birlikte ilerle\nwhile (fast) { slow = slow.next; fast = fast.next; }\n// slow artık sondan k. node" },
      { name: "happy number", desc: "Cycle yoksa 1'e ulaşır", complexity: "O(log n)" },
    ]},
    { label: "ipuçları", methods: [
      { name: "sorted görürsen → two pointer düşün", desc: "Binary search veya two pointer", complexity: "" },
      { name: "duplicate skip: nums[i]===nums[i-1]", desc: "3Sum/4Sum'da duplicate atla", complexity: "" },
      { name: "swap ile in-place", desc: "[a,b]=[b,a] destructuring swap", complexity: "" },
      { name: "slow pointer = 'temiz bölge sonu'", desc: "Write pointer mantığı", complexity: "" },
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
    text: "Toplamı 0 olan tüm üçlüleri bul (duplicate yok). nums = [-1,0,1,2,-1,-4]",
    example: `Input:  [-1, 0, 1, 2, -1, -4]\nOutput: [[-1,-1,2], [-1,0,1]]`,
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
