export default {
  id: "greedy", label: "Greedy", tag: "lokal optimal → global", icon: "↗",
  intro: `Greedy algoritması her adımda lokal olarak en iyi seçimi yapar ve bu seçimlerin global optimale ulaşacağını varsayar. DP'den hızlıdır ama her problem için doğru değildir.

<b>Ne zaman greedy işe yarar?</b>
1. <b>Greedy choice property:</b> Lokal optimal seçim global optimale götürür.
2. <b>Optimal substructure:</b> Alt problemlerin optimal çözümü büyük problemi çözer.

<b>Interval problemleri:</b> LeetCode'un en sık greedy kategorisi. Tipik olarak <b>bitiş zamanına göre sırala</b> → en erken biten intervali seç. Bu stratejik sıralama seçimi çoğu interval sorusunu çözer.

<b>Greedy vs DP:</b> Greedy O(n log n) veya O(n), DP genellikle O(n²) veya O(n*m). Greedy'yi önce dene — kanıtlayabiliyorsan kullan, kanıtlayamıyorsan DP'ye geç.

<b>Exchange argument:</b> Greedy'nin doğruluğunu kanıtlama yöntemi: "Greedy seçimini değiştirirsen sonuç kötüleşir mi?" göster.`,
  groups: [
    { label: "interval pattern'leri", methods: [
      { name: "bitiş zamanına göre sort", desc: "Activity selection, meeting rooms", complexity: "O(n log n)", snippet: "// En erken biten intervali önce al\nintervals.sort((a, b) => a[1] - b[1]);" },
      { name: "başlangıç zamanına göre sort", desc: "Merge intervals, insert interval", complexity: "O(n log n)", snippet: "intervals.sort((a, b) => a[0] - b[0]);" },
      { name: "activity selection (max non-overlap)", desc: "En fazla çakışmayan interval seç", complexity: "O(n log n)", snippet: "intervals.sort((a, b) => a[1] - b[1]); // bitiş sırası\nlet count = 0, end = -Infinity;\nfor (const [s, e] of intervals) {\n  if (s >= end) { // çakışmıyor\n    count++;\n    end = e;\n  }\n}" },
      { name: "min intervals to remove", desc: "n - max_non_overlapping", complexity: "O(n log n)", snippet: "// Non-Overlapping Intervals:\n// Silme sayısı = toplam - max çakışmayan\nreturn intervals.length - maxNonOverlap(intervals);" },
      { name: "meeting rooms (min rooms)", desc: "Min oda = max aynı anda çakışan", complexity: "O(n log n)", snippet: "// Min Heap yaklaşımı veya event sweep:\nconst events = [];\nfor (const [s, e] of intervals) {\n  events.push([s, 1], [e, -1]); // start=+1, end=-1\n}\nevents.sort((a,b) => a[0]-b[0] || a[1]-b[1]);\nlet rooms = 0, max = 0;\nfor (const [, delta] of events) max = Math.max(max, rooms += delta);\nreturn max;" },
      { name: "merge intervals", desc: "Çakışanları birleştir", complexity: "O(n log n)", snippet: "intervals.sort((a,b) => a[0]-b[0]);\nconst res = [intervals[0]];\nfor (const [s, e] of intervals.slice(1)) {\n  const last = res.at(-1);\n  if (s <= last[1]) last[1] = Math.max(last[1], e);\n  else res.push([s, e]);\n}" },
    ]},
    { label: "klasik greedy", methods: [
      { name: "jump game (reach)", desc: "Her adımda max erişim mesafesini güncelle", complexity: "O(n)", snippet: "// Jump Game I — erişebilir misin?\nlet reach = 0;\nfor (let i = 0; i <= reach; i++) {\n  reach = Math.max(reach, i + nums[i]);\n  if (reach >= nums.length - 1) return true;\n}\nreturn false;" },
      { name: "jump game II (min jumps)", desc: "Mevcut pencerede max ulaşımı takip et", complexity: "O(n)", snippet: "let jumps = 0, curEnd = 0, farthest = 0;\nfor (let i = 0; i < nums.length - 1; i++) {\n  farthest = Math.max(farthest, i + nums[i]);\n  if (i === curEnd) { // pencere bitti, sıçra\n    jumps++;\n    curEnd = farthest;\n  }\n}\nreturn jumps;" },
      { name: "gas station", desc: "Total >= 0 ise çözüm var. Tank < 0 ise başlangıcı ilerlet", complexity: "O(n)", snippet: "let total = 0, tank = 0, start = 0;\nfor (let i = 0; i < gas.length; i++) {\n  const diff = gas[i] - cost[i];\n  total += diff;\n  tank  += diff;\n  if (tank < 0) { start = i + 1; tank = 0; }\n}\nreturn total >= 0 ? start : -1;" },
      { name: "candy (iki geçiş)", desc: "Sol → sağ, sonra sağ → sol geçiş", complexity: "O(n)", snippet: "const candy = new Array(n).fill(1);\n// Sola göre\nfor (let i = 1; i < n; i++)\n  if (ratings[i] > ratings[i-1]) candy[i] = candy[i-1] + 1;\n// Sağa göre\nfor (let i = n-2; i >= 0; i--)\n  if (ratings[i] > ratings[i+1]) candy[i] = Math.max(candy[i], candy[i+1]+1);\nreturn candy.reduce((a,b)=>a+b);" },
      { name: "assign cookies", desc: "Sort her ikisini, en küçük yeter olan ver", complexity: "O(n log n)" },
      { name: "partition labels", desc: "Son görülen index'i takip, aralık genişlet", complexity: "O(n)", snippet: "const last = {};\nfor (let i = 0; i < s.length; i++) last[s[i]] = i;\nconst res = [];\nlet start = 0, end = 0;\nfor (let i = 0; i < s.length; i++) {\n  end = Math.max(end, last[s[i]]);\n  if (i === end) { res.push(end - start + 1); start = i + 1; }\n}\nreturn res;" },
    ]},
    { label: "greedy doğrulama", methods: [
      { name: "exchange argument", desc: "Greedy seçimi değiştirmek kötüleştirir mi?", complexity: "" },
      { name: "counterexample ara", desc: "Küçük örneklerde greedy yanlışlanır mı?", complexity: "" },
      { name: "greedy yoksa DP dene", desc: "Knapsack greedy çalışmaz — DP lazım", complexity: "" },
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
    text: "Çakışmayan en fazla interval'i tutmak için kaç interval silmek gerekir?",
    example: `Input:  [[1,2],[2,3],[3,4],[1,3]]\nOutput: 1  // [1,3] sil`,
    hint: "bitiş zamanına göre sort → greedy olarak en erken biteni seç, çakışanı say",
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
