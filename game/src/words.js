// The dictionary VOWELPOOL grades against: common English words a player
// can plausibly build on the puzzle skeletons. A filled row that is in this
// set counts as a real word (green when it also matches the row's clue,
// amber when it is a different real word); anything else is not a word
// (red). The set is deliberately made of everyday words only, so a red row
// never feels like the game cheated.

export const WORDS = new Set([
  // Puzzle skeletons, every real filling (targets and near misses alike)
  'cat', 'cot', 'cut', 'bat', 'bet', 'bit', 'bot', 'but', 'map', 'mop',
  'dog', 'dig', 'dug', 'fox', 'fax', 'fix', 'frog', 'top', 'tap', 'tip',
  'bed', 'bad', 'bid', 'bud', 'egg', 'net', 'nat', 'nit', 'not', 'nut',
  'bee', 'boo', 'bio', 'baa',
  'cake', 'coke', 'tape', 'game',
  'home', 'bone', 'bane', 'nose', 'rose',
  'lion', 'lien', 'iron', 'dino', 'dine', 'pig', 'pug', 'peg', 'fish',
  'bear', 'beer', 'boar', 'pear', 'peer', 'seal',
  'leaf', 'flea', 'flee', 'elk', 'nest',
  'banana', 'papaya', 'panda', 'salsa',
  // More everyday words, so valid surprises on future boards count too
  'sun', 'bus', 'cup', 'hat', 'hen', 'jam', 'jet', 'key', 'leg', 'log',
  'mud', 'nap', 'owl', 'pen', 'pie', 'rat', 'red', 'run', 'sad', 'sea',
  'sky', 'tea', 'ten', 'toy', 'van', 'web', 'wet', 'win', 'zip', 'zoo',
  'ant', 'arm', 'art', 'ash', 'ask', 'ate', 'awe', 'axe', 'bag', 'ban',
  'bar', 'bay', 'big', 'bin', 'cab', 'can', 'cap', 'car', 'cod', 'cop',
  'cow', 'cry', 'cub', 'dam', 'day', 'dew', 'did', 'die', 'dim', 'dip',
  'dot', 'dry', 'ear', 'eat', 'eel', 'elf', 'elk', 'end', 'eve', 'eye',
  'fan', 'far', 'fat', 'fed', 'fee', 'few', 'fig', 'fin', 'fit', 'flu',
  'fly', 'fog', 'fur', 'gap', 'gas', 'gem', 'get', 'gum', 'gun', 'gut',
  'gym', 'ham', 'hay', 'hen', 'hid', 'hip', 'hit', 'hog', 'hop', 'hot',
  'how', 'hub', 'hue', 'hug', 'hut', 'ice', 'ill', 'ink', 'inn', 'ivy',
  'jar', 'jaw', 'job', 'jog', 'joy', 'jug', 'kid', 'kit', 'lab', 'lad',
  'lag', 'lap', 'law', 'lay', 'led', 'let', 'lid', 'lie', 'lip', 'lot',
  'low', 'mad', 'man', 'mat', 'may', 'men', 'met', 'mix', 'mob', 'mom',
  'moo', 'nag', 'new', 'nod', 'now', 'nun', 'oak', 'oar', 'oat', 'odd',
  'off', 'oil', 'old', 'one', 'our', 'out', 'owe', 'own', 'pad', 'pal',
  'pan', 'pat', 'paw', 'pay', 'pea', 'pet', 'pin', 'pit', 'pop', 'pot',
  'pub', 'pun', 'pup', 'put', 'rag', 'ram', 'ran', 'rap', 'raw', 'ray',
  'rib', 'rid', 'rig', 'rim', 'rip', 'rob', 'rod', 'rot', 'row', 'rub',
  'rug', 'rum', 'rut', 'rye', 'sap', 'sat', 'saw', 'say', 'see', 'set',
  'sew', 'she', 'shy', 'sin', 'sip', 'sir', 'sit', 'six', 'ski', 'sly',
  'sob', 'son', 'sow', 'soy', 'spa', 'spy', 'sub', 'sue', 'sum', 'sup',
  'tab', 'tag', 'tan', 'tax', 'tie', 'tin', 'toe', 'ton', 'too', 'tor',
  'tow', 'try', 'tub', 'tug', 'urn', 'use', 'vat', 'vet', 'via', 'vow',
  'wad', 'wag', 'wan', 'war', 'was', 'wax', 'way', 'wed', 'wee', 'who',
  'why', 'wig', 'won', 'woo', 'yak', 'yam', 'yap', 'yaw', 'yen', 'yep',
  'yes', 'yet', 'yew', 'yin', 'yip', 'yod', 'yon', 'you', 'yow', 'yum',
  'yup',
]);

export function isWord(text) {
  return WORDS.has(text.toLowerCase());
}
