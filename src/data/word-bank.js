// Prompt sources are kept separate so each practice mode can be composed below.
const commonWords = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "I",
  "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
  "this", "but", "his", "by", "from", "they", "we", "say", "her", "she",
  "or", "an", "will", "my", "one", "all", "would", "there", "their", "what",
  "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
  "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
  "people", "into", "year", "your", "good", "some", "could", "them", "see", "other",
  "than", "then", "now", "look", "only", "come", "its", "over", "think", "also",
  "back", "after", "use", "two", "how", "our", "work", "first", "well", "way",
  "even", "new", "want", "because", "any", "these", "give", "day", "most", "us",
  "is", "are", "was", "were", "been", "has", "had", "did", "done", "should",
  "could", "would", "may", "might", "can", "must", "shall", "going", "where", "why",
  "who", "when", "what", "which", "how", "very", "much", "many", "such", "those",
  "here", "there", "often", "always", "never", "sometimes", "usually", "really", "almost", "every",
  "down", "left", "right", "center", "find", "found", "feel", "felt", "keep", "kept",
  "try", "tried", "call", "called", "ask", "asked", "need", "needed", "seem", "seemed",
  "help", "helped", "show", "showed", "play", "played", "move", "moved", "live", "lived",
  "believe", "believed", "write", "wrote", "read", "start", "started", "begin", "began", "talk",
  "talked", "turn", "turned", "learn", "learned", "offer", "offered", "consider", "considered", "appear",
  "appeared", "buy", "bought", "include", "included", "thank", "thanked", "open", "opened", "remember"
];

const punctuationWords = [
  "it's", "don't", "can't", "that's", "I'm", "you're", "they're", "we're", "he's", "she's",
  "what's", "where's", "who's", "how's", "there's", "here's", "wasn't", "weren't", "haven't", "hasn't",
  "wouldn't", "couldn't", "shouldn't", "didn't", "isn't", "aren't", "won't", "doesn't", "let's", "that'll",
  "you'll", "they'll", "we'll", "he'll", "she'll", "I'll", "it'll", "who'll", "what'll", "where'll",
  "you've", "they've", "we've", "I've", "it's", "who've", "should've", "would've", "could've", "might've",
  "I'd", "you'd", "he'd", "she'd", "we'd", "they'd", "it'd", "what'd", "when'd", "how'd",
  "why?", "how?", "what?", "where?", "when?", "who?", "which?", "whose?", "yes!", "no!",
  "well...", "hmm...", "oh!", "ah!", "ugh!", "wow!", "hey!", "hi!", "hello!", "bye!",
  "good!", "great!", "awesome!", "nice!", "cool!", "fantastic!", "wonderful!", "amazing!", "excellent!", "perfect!",
  "oops!", "sorry!", "excuse!", "please!", "thanks!", "thank!", "why!", "really?", "seriously?", "actually!",
  "indeed!", "absolutely!", "certainly!", "definitely!", "obviously!", "clearly!", "of course!", "perhaps?", "maybe?", "possibly?",
  "probably?", "surely?", "actually,", "finally,", "however,", "meanwhile,", "nevertheless,", "otherwise,", "therefore,", "thus,",
  "also,", "besides,", "furthermore,", "moreover,", "similarly,", "consequently,", "instead,", "namely,", "specifically,", "afterward,"
];

const numberWords = [
  "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
  "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand", "million",
  "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th",
  "100%", "75%", "50%", "25%", "10%", "1%", "99%", "80%", "60%", "40%",
  "$100", "$50", "$20", "$10", "$5", "$1", "$1000", "$500", "$250", "$2",
  "1.0", "2.5", "3.14", "0.5", "1.5", "10.0", "100.0", "1000.0", "0.01", "0.1",
  "24/7", "9/11", "1/2", "1/4", "3/4", "1/3", "2/3", "4/5", "3/5", "2/5",
  "100+", "200+", "500+", "1000+", "10+", "20+", "50+", "5+", "1+", "2+",
  "10x", "2x", "3x", "4x", "5x", "100x", "1000x", "0x", "1x", "20x"
];

/** Return a random prompt made from the selected practice mode. */
function getRandomWords(count = 50, type = 'words') {
  let wordSource;
  
  switch (type) {
    case 'punctuation':
      wordSource = [...commonWords, ...punctuationWords];
      break;
    case 'numbers':
      wordSource = [...commonWords, ...numberWords];
      break;
    default:
      wordSource = commonWords;
  }
  
  const randomWords = [];
  
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * wordSource.length);
    randomWords.push(wordSource[randomIndex]);
  }
  
  return randomWords;
}

export { getRandomWords };