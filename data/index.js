import array        from './array.js';
import string        from './string.js';
import hashmap       from './hashmap.js';
import stack         from './stack.js';
import binarysearch  from './binarysearch.js';
import slidingwindow from './slidingwindow.js';
import tree          from './tree.js';
import dp            from './dp.js';
import math          from './math.js';
import jssyntax      from './jssyntax.js';
import functions     from './functions.js';
import regex         from './regex.js';
import typescript    from './typescript.js';
import twopointers   from './twopointers.js';
import prefixsum     from './prefixsum.js';
import backtracking  from './backtracking.js';
import greedy        from './greedy.js';
import linkedlist    from './linkedlist.js';
import heap          from './heap.js';
import trie          from './trie.js';
import lrucache      from './lrucache.js';
import classes       from './classes.js';
import objectmethods from './objectmethods.js';
import iterators     from './iterators.js';
import datejson      from './datejson.js';
import complexity    from './complexity.js';
import patterns      from './patterns.js';

export const NAV_GROUPS = [
  {
    label: 'JS / TS Syntax',
    topics: [jssyntax, functions, classes, objectmethods, iterators, datejson, regex, math, typescript],
  },
  {
    label: 'Veri Yapıları',
    topics: [array, string, hashmap, stack, linkedlist],
  },
  {
    label: 'Core Algoritmalar',
    topics: [twopointers, slidingwindow, binarysearch, prefixsum, backtracking],
  },
  {
    label: 'İleri Seviye',
    topics: [tree, heap, trie, dp, greedy, lrucache],
  },
  {
    label: 'Referans',
    topics: [complexity, patterns],
  },
];

export const TOPICS = NAV_GROUPS.flatMap(g => g.topics);
