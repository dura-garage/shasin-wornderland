import type { Text } from "./types";

export const ui = {
  home: ["Home", "गृहपृष्ठ"], play: ["Play", "खेलौँ"], explore: ["Explore", "अन्वेषण"], rewards: ["My Rewards", "मेरा पुरस्कार"],
  progress: ["My Progress", "मेरो प्रगति"], parents: ["Parents", "अभिभावक"], hello: ["Hello", "नमस्ते"],
  ready: ["Ready for a new adventure?", "नयाँ यात्राका लागि तयार छौ?"], next: ["Continue your adventure", "यात्रा जारी राख"],
  worlds: ["Explore worlds", "संसारहरू घुम"], start: ["Start Playing", "खेल सुरु गरौँ"], locked: ["Finish the game before this one", "अघिल्लो खेल पहिले पूरा गर"],
  great: ["Great job!", "स्याबास!"], tryAgain: ["Good try! Have another go.", "राम्रो प्रयास! फेरि गर।"], cont: ["Next", "अर्को"],
  done: ["You did it!", "तिमीले गर्‍यौ!"], first: ["right on the first try", "पहिलो प्रयासमै सही"], replay: ["Play again", "फेरि खेल"],
  exit: ["Back", "पछाडि"], hint: ["Hint", "सङ्केत"], undo: ["Undo", "मेटाऊ"], stars: ["Stars", "तारा"], games: ["Games finished", "पूरा भएका खेल"],
  badges: ["Badges", "ब्याज"], recent: ["Recently played", "भर्खर खेलिएको"], none: ["Nothing yet. Play a game!", "अहिलेसम्म केही छैन। एउटा खेल खेल!"],
  practice: ["Could use more practice", "थप अभ्यास गर्न सकिने"], noPractice: ["Nothing flagged so far.", "अहिलेसम्म केही देखिएको छैन।"],
  gate: ["Grown-ups only. What is", "ठूलाका लागि मात्र। कति हुन्छ"], enter: ["Enter", "भित्र जाऊ"], name: ["Nickname", "उपनाम"],
  add: ["Add player", "खेलाडी थप"], level: ["Learning level", "सिकाइ तह"], little: ["Little Explorer (4–5)", "सानो अन्वेषक (४–५)"],
  curious: ["Curious Explorer (6–7)", "जिज्ञासु अन्वेषक (६–७)"], young: ["Young Scientist (8–9)", "युवा वैज्ञानिक (८–९)"],
  sound: ["Sound effects", "ध्वनि"], reset: ["Reset this player's progress", "यस खेलाडीको प्रगति मेट"],
  confirm: ["Erase all progress for this player?", "यस खेलाडीको सबै प्रगति मेट्ने?"],
  local: ["Progress is saved only on this device. Clearing browser data removes it.", "प्रगति यही यन्त्रमा मात्र सुरक्षित हुन्छ। ब्राउजर डेटा मेटाउँदा हराउँछ।"],
  experiments: ["Experiments", "प्रयोगहरू"], water: ["Water Cycle", "जल चक्र"], plant: ["Grow a Plant", "बिरुवा हुर्काऊ"],
  addWater: ["Add water", "पानी हाल"], addSun: ["Give sunlight", "घाम देऊ"], restart: ["Start again", "फेरि सुरु गर"],
  notFound: ["This path leads nowhere.", "यो बाटो कतै जाँदैन।"],
} satisfies Record<string, Text>;
