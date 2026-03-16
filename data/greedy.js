export default {
  id: "greedy", label: "Greedy", tag: { tr: "lokal optimal → global", en: "local optimal → global" }, icon: "↗",
  intro: {
    tr: `Greedy algoritması her adımda lokal olarak en iyi seçimi yapar ve bu seçimlerin global optimale ulaşacağını varsayar. DP'den hızlıdır ama her problem için doğru değildir.

<b>Ne zaman greedy işe yarar?</b>
1. <b>Greedy choice property:</b> Lokal optimal seçim global optimuma götürür.
2. <b>Optimal substructure:</b> Alt problemlerin optimal çözümü büyük problemi çözer.

<b>Interval problemleri:</b> LeetCode'un en sık greedy kategorisi. Tipik olarak <b>bitiş zamanına göre sırala</b> → en erken biten intervali seç. Bu stratejik sıralama seçimi çoğu interval sorusunu çözer.

<b>Greedy vs DP:</b> Greedy O(n log n) veya O(n), DP genellikle O(n²) veya O(n*m). Greedy'yi önce dene — kanıtlayabiliyorsan kullan, kanıtlayamıyorsan DP'ye geç.

<b>Exchange argument:</b> Greedy'nin doğruluğunu kanıtlama yöntemi: "Greedy seçimini değiştirirsen sonuç kötüleşir mi?" göster.`,
    en: `Greedy algorithm makes the locally optimal choice at each step, assuming these choices lead to a global optimum. Faster than DP but not correct for every problem.

<b>When does greedy work?</b>
1. <b>Greedy choice property:</b> Local optimal choice leads to global optimum.
2. <b>Optimal substructure:</b> Optimal solutions to subproblems solve the larger problem.

<b>Interval problems:</b> LeetCode's most frequent greedy category. Typically <b>sort by end time</b> → select earliest ending interval. This strategic sorting choice solves most interval questions.

<b>Greedy vs DP:</b> Greedy O(n log n) or O(n), DP usually O(n²) or O(n*m). Try greedy first — use it if you can prove it, switch to DP if you can't.

<b>Exchange argument:</b> Method to prove greedy correctness: show "If you change the greedy choice, does the result worsen?"`
  },
  groups: [
    { label: { tr: "interval pattern'leri", en: "interval patterns" }, methods: [
      { name: "bitiş zamanına göre sort", desc: { tr: "Activity selection, meeting rooms", en: "Activity selection, meeting rooms" }, complexity: "O(n log n)", snippet: "// En erken biten intervali önce al\nintervals.sort((a, b) => a[1] - b[1]);" },
      { name: "başlangıç zamanına göre sort", desc: { tr: "Merge intervals, insert interval", en: "Merge intervals, insert interval" }, complexity: "O(n log n)", snippet: "intervals.sort((a, b) => a[0] - b[0]);" },
      { name: "activity selection (max non-overlap)", desc: { tr: "En fazla çakışmayan interval seç", en: "Select max non-overlapping intervals" }, complexity: "O(n log n)", snippet: "intervals.sort((a, b) => a[1] - b[1]); // bitiş sırası\nlet count = 0, end = -Infinity;\nfor (const [s, e] of intervals) {\n  if (s >= end) { // çakışmıyor\n    count++;\n    end = e;\n  }\n}" },
      { name: "min intervals to remove", desc: { tr: "n - max_non_overlapping", en: "n - max_non_overlapping" }, complexity: "O(n log n)", snippet: "// Non-Overlapping Intervals:\n// Silme sayısı = toplam - max çakışmayan\nreturn intervals.length - maxNonOverlap(intervals);" },
      { name: "meeting rooms (min rooms)", desc: { tr: "Min oda = max aynı anda çakışan", en: "Min rooms = max simultaneous overlaps" }, complexity: "O(n log n)", snippet: "// Min Heap yaklaşımı veya event sweep:\nconst events = [];\nfor (const [s, e] of intervals) {\n  events.push([s, 1], [e, -1]); // start=+1, end=-1\n}\nevents.sort((a,b) => a[0]-b[0] || a[1]-b[1]);\nlet rooms = 0, max = 0;\nfor (const [, delta] of events) max = Math.max(max, rooms += delta);\nreturn max;" },
      { name: "merge intervals", desc: { tr: "Çakışanları birleştir", en: "Merge overlapping intervals" }, complexity: "O(n log n)", snippet: "intervals.sort((a,b) => a[0]-b[0]);\nconst res = [intervals[0]];\nfor (const [s, e] of intervals.slice(1)) {\n  const last = res.at(-1);\n  if (s <= last[1]) last[1] = Math.max(last[1], e);\n  else res.push([s, e]);\n}" },
    ]},
    { label: { tr: "klasik greedy", en: "classic greedy" }, methods: [
      { name: "jump game (reach)", desc: { tr: "Her adımda max erişim mesafesini güncelle", en: "Update max reach distance at each step" }, complexity: "O(n)", snippet: "// Jump Game I — erişebilir misin?\nlet reach = 0;\nfor (let i = 0; i <= reach; i++) {\n  reach = Math.max(reach, i + nums[i]);\n  if (reach >= nums.length - 1) return true;\n}\nreturn false;" },
      { name: "jump game II (min jumps)", desc: { tr: "Mevcut pencerede max ulaşımı takip et", en: "Track max reach within current window" }, complexity: "O(n)", snippet: "let jumps = 0, curEnd = 0, farthest = 0;\nfor (let i = 0; i < nums.length - 1; i++) {\n  farthest = Math.max(farthest, i + nums[i]);\n  if (i === curEnd) { // pencere bitti, sıçra\n    jumps++;\n    curEnd = farthest;\n  }\n}\nreturn jumps;" },
      { name: "gas station", desc: { tr: "Total >= 0 ise çözüm var. Tank < 0 ise başlangıcı ilerlet", en: "If total >= 0, solution exists. If tank < 0, advance start" }, complexity: "O(n)", snippet: "let total = 0, tank = 0, start = 0;\nfor (let i = 0; i < gas.length; i++) {\n  const diff = gas[i] - cost[i];\n  total += diff;\n  tank  += diff;\n  if (tank < 0) { start = i + 1; tank = 0; }\n}\nreturn total >= 0 ? start : -1;" },
      { name: "candy (iki geçiş)", desc: { tr: "Sol → sağ, sonra sağ → sol geçiş", en: "Left → right, then right → left pass" }, complexity: "O(n)", snippet: "const candy = new Array(n).fill(1);\n// Sola göre\nfor (let i = 1; i < n; i++)\n  if (ratings[i] > ratings[i-1]) candy[i] = candy[i-1] + 1;\n// Sağa göre\nfor (let i = n-2; i >= 0; i--)\n  if (ratings[i] > ratings[i+1]) candy[i] = Math.max(candy[i], candy[i+1]+1);\nreturn candy.reduce((a,b)=>a+b);" },
      { name: "assign cookies", desc: { tr: "Sort her ikisini, en küçük yeter olan ver", en: "Sort both, give smallest that satisfies" }, complexity: "O(n log n)" },
      { name: "partition labels", desc: { tr: "Son görülen index'i takip, aralık genişlet", en: "Track last seen index, extend interval" }, complexity: "O(n)", snippet: "const last = {};\nfor (let i = 0; i < s.length; i++) last[s[i]] = i;\nconst res = [];\nlet start = 0, end = 0;\nfor (let i = 0; i < s.length; i++) {\n  end = Math.max(end, last[s[i]]);\n  if (i === end) { res.push(end - start + 1); start = i + 1; }\n}\nreturn res;" },
    ]},
    { label: { tr: "greedy doğrulama", en: "greedy verification" }, methods: [
      { name: "exchange argument", desc: { tr: "Greedy seçimi değiştirmek kötüleştirir mi?", en: "Does changing greedy choice worsen result?" }, complexity: "" },
      { name: "counterexample ara", desc: { tr: "Küçük örneklerde greedy yanlışlanır mı?", en: "Can greedy be disproven on small examples?" }, complexity: "" },
      { name: "greedy yoksa DP dene", desc: { tr: "Knapsack greedy çalışmaz — DP lazım", en: "Knapsack greedy doesn't work — need DP" }, complexity: "" },
    ]},
  ],
  code: `// Merge Intervals — klasik greedy
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (const [s, e] of intervals.slice(1)) {
    const last = res.at(-1);
    if (s <= last[1]) last[1] = Math.max(last[1], e); // genişlet
    else res.push([s, e]);                             // yeni interval
  }
  return res;
}

// Jump Game II — min jumps
function jump(nums) {
  let jumps = 0, curEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === curEnd) {
      jumps++;
      curEnd = farthest;
    }
  }
  return jumps;
}`,
  question: {
    title: "Non-overlapping Intervals",
    difficulty: "medium",
    text: {
      tr: "Çakışmayan en fazla interval'i tutmak için kaç interval silmek gerekir?",
      en: "How many intervals must be removed to keep the maximum non-overlapping intervals?"
    },
    example: {
      tr: `Input:  [[1,2],[2,3],[3,4],[1,3]]
Output: 1  // [1,3] sil`,
      en: `Input:  [[1,2],[2,3],[3,4],[1,3]]
Output: 1  // remove [1,3]`
    },
    hint: {
      tr: "bitiş zamanına göre sort → greedy olarak en erken biteni seç, çakışanı say",
      en: "sort by end time → greedily select earliest ending, count overlaps"
    },
    solution: `function eraseOverlapIntervals(intervals) {
  intervals.sort((a, b) => a[1] - b[1]); // bitiş sırasına göre
  let count = 0, end = -Infinity;
  for (const [s, e] of intervals) {
    if (s >= end) {
      end = e; // bu interval'i al
    } else {
      count++; // çakışıyor, sil
    }
  }
  return count;
}
// Time: O(n log n)  Space: O(1)`
  }
};
