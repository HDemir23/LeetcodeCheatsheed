export default {
  id: "trie", label: "Trie", tag: "prefix tree", icon: "⊤",
  intro: `Trie (prefix tree veya radix tree), string'leri karakter karakter saklayan ağaç veri yapısıdır. Her node bir karakteri temsil eder; root boştur.

<b>Ne zaman Trie?</b> "Prefix ile başlayan kelimeler var mı?", "autocomplete", "word search in grid", "replace words with prefix". HashMap ile yapılamaz çünkü prefix sorgusu O(k*n) olur — Trie O(k).

<b>TrieNode yapısı:</b> Her node 26 child (a-z) + isEnd flag tutar. Map kullanırsan herhangi bir karakter seti için genelleşir.

<b>LeetCode Trie soruları:</b> Implement Trie (208), Add and Search Word (211), Word Search II (212), Replace Words (648), Longest Word (720). Hepsi aynı temel yapıyı kullanır.

<b>Space:</b> En kötü O(ALPHABET * MAX_KEY_LEN * N). Uygulamada çok daha az çünkü prefix paylaşımı var.`,
  groups: [
    { label: "implementasyon", methods: [
      { name: "class TrieNode", desc: "26 child + isEnd flag", complexity: "", snippet: "class TrieNode {\n  constructor() {\n    this.children = {}; // veya new Array(26).fill(null)\n    this.isEnd = false;\n  }\n}" },
      { name: "class Trie", desc: "Root node + insert/search/startsWith", complexity: "", snippet: "class Trie {\n  constructor() {\n    this.root = new TrieNode();\n  }\n\n  insert(word) {\n    let node = this.root;\n    for (const c of word) {\n      if (!node.children[c]) node.children[c] = new TrieNode();\n      node = node.children[c];\n    }     node.isEnd = true;\n  }\n}" },
      { name: "insert(word)", desc: "Her karakter için node yarat (yoksa)", complexity: "O(k)", snippet: "insert(word) {\n  let node = this.root;\n  for (const c of word) {\n    if (!node.children[c])\n      node.children[c] = new TrieNode();\n    node = node.children[c];\n  }\n  node.isEnd = true;\n}" },
      { name: "search(word)", desc: "Kelime tam olarak var mı?", complexity: "O(k)", snippet: "search(word) {\n  let node = this.root;\n  for (const c of word) {\n    if (!node.children[c]) return false;\n    node = node.children[c];\n  }\n  return node.isEnd; // tam kelime mi?\n}" },
      { name: "startsWith(prefix)", desc: "Bu prefix ile başlayan kelime var mı?", complexity: "O(k)", snippet: "startsWith(prefix) {\n  let node = this.root;\n  for (const c of prefix) {\n    if (!node.children[c]) return false;\n    node = node.children[c];\n  }\n  return true; // isEnd kontrolü yok!\n}" },
      { name: "_traverse(prefix)", desc: "Prefix'e git, node döndür", complexity: "O(k)", snippet: "_getNode(prefix) {\n  let node = this.root;\n  for (const c of prefix) {\n    if (!node.children[c]) return null;\n    node = node.children[c];\n  }\n  return node;\n}" },
    ]},
    { label: "gelişmiş metodlar", methods: [
      { name: "delete(word)", desc: "Kelimeyi sil (isEnd temizle, boş node'ları sil)", complexity: "O(k)", snippet: "delete(word) {\n  function _del(node, word, i) {\n    if (i === word.length) {\n      if (!node.isEnd) return false;\n      node.isEnd = false;\n      return Object.keys(node.children).length === 0;\n    }\n    const c = word[i];\n    if (!node.children[c]) return false;\n    const shouldDelete = _del(node.children[c], word, i+1);\n    if (shouldDelete) delete node.children[c];\n    return !node.isEnd && Object.keys(node.children).length === 0;\n  }\n  _del(this.root, word, 0);\n}" },
      { name: "autocomplete(prefix)", desc: "Prefix ile başlayan tüm kelimeleri bul", complexity: "O(k + output)", snippet: "autocomplete(prefix) {\n  const node = this._getNode(prefix);\n  if (!node) return [];\n  const results = [];\n  function dfs(n, path) {\n    if (n.isEnd) results.push(path);\n    for (const [c, child] of Object.entries(n.children))\n      dfs(child, path + c);\n  }\n  dfs(node, prefix);\n  return results;\n}" },
      { name: "count words with prefix", desc: "Prefix ile başlayan kelime sayısı", complexity: "O(k)" },
      { name: "longest common prefix", desc: "Tüm string'lerin ortak prefixi", complexity: "O(total chars)", snippet: "// Trie'ye ekle, root'tan tek child + isEnd=false\n// olan path'i takip et" },
    ]},
    { label: "wildcard / regex trie", methods: [
      { name: "search with '.' wildcard", desc: "Nokta = herhangi karakter → DFS tüm child'lar", complexity: "O(26^k worst)", snippet: "search(word) {\n  function dfs(node, i) {\n    if (i === word.length) return node.isEnd;\n    const c = word[i];\n    if (c === '.') {\n      for (const child of Object.values(node.children))\n        if (dfs(child, i+1)) return true;\n      return false;\n    }\n    return node.children[c] ? dfs(node.children[c], i+1) : false;\n  }\n  return dfs(this.root, 0);\n}" },
      { name: "word search II (board)", desc: "Grid DFS + Trie pruning — O(mn * 4^k)", complexity: "O(mn * 4^k)", snippet: "// Trie'ye tüm kelimeleri ekle\n// Grid'de her hücreden DFS başlat\n// Trie'de yol yoksa DFS'i kes (pruning!)\n// isEnd'e ulaşınca kelimeyi kaydet" },
    ]},
    { label: "bit trie", methods: [
      { name: "XOR maximize (bit trie)", desc: "32-bit sayılardan max XOR bul", complexity: "O(32n)", snippet: "// Her sayıyı 31'den 0'a bit bit Trie'ye ekle\n// Her sorgu için greedy: zıt bit varsa o yöne git\n// → Max XOR in O(32) per query" },
    ]},
  ],
  code: `// Trie — LeetCode 208
class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd    = false;
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const c of word) {
      if (!node.children[c]) node.children[c] = new TrieNode();
      node = node.children[c];
    }
    node.isEnd = true;
  }

  search(word) {
    const node = this._walk(word);
    return !!node && node.isEnd;
  }

  startsWith(prefix) {
    return !!this._walk(prefix);
  }

  _walk(str) {
    let node = this.root;
    for (const c of str) {
      if (!node.children[c]) return null;
      node = node.children[c];
    }
    return node;
  }
}`,
  question: {
    title: "Replace Words",
    difficulty: "medium",
    text: "Dictionary'deki root'larla cümledeki kelimeleri en kısa prefix ile değiştir.",
    example: `Input:  dictionary=["cat","bat","rat"], sentence="the cattle was rattled by the battery"\nOutput: "the cat was rat by the bat"`,
    hint: "Trie'ye tüm root'ları ekle. Her kelimeyi Trie'de ara — ilk isEnd'e çarptığında dur.",
    solution: `function replaceWords(dictionary, sentence) {
  const trie = new Trie();
  for (const root of dictionary) trie.insert(root);

  return sentence.split(' ').map(word => {
    let node = trie.root;
    let prefix = '';
    for (const c of word) {
      if (!node.children[c]) break;   // prefix yok
      prefix += c;
      node = node.children[c];
      if (node.isEnd) return prefix;  // en kısa root bulundu
    }
    return word; // root bulunamadı
  }).join(' ');
}
// Time: O(total chars)  Space: O(dict chars)`
  }
};
