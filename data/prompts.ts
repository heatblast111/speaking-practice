// PROMPTS.ts

export type Prompt = {
  id: number;
  category: 'two-simple' | 'two-complex' | 'three-simple' | 'three-complex' | 'four-simple' | 'four-complex';
  text: string;
};

export const PROMPTS: Prompt[] = [
  // --- Two-liners with simple vocabulary (12) ---
  { id: 1, category: "two-simple", text: "The sun is shining brightly in the sky.\nBirds are singing happily in the trees." },
  { id: 2, category: "two-simple", text: "I enjoy reading books in the evening.\nThey help me relax after a busy day." },
  { id: 3, category: "two-simple", text: "The little cat is sleeping on the sofa.\nIt looks calm and comfortable." },
  { id: 4, category: "two-simple", text: "We went to the park yesterday afternoon.\nThe flowers were colorful and fresh." },
  { id: 5, category: "two-simple", text: "I like to drink tea in the morning.\nIt makes me feel warm and awake." },
  { id: 6, category: "two-simple", text: "The children are playing with a ball outside.\nTheir laughter fills the air." },
  { id: 7, category: "two-simple", text: "I took a walk by the river today.\nThe water was calm and peaceful." },
  { id: 8, category: "two-simple", text: "She is cooking dinner in the kitchen.\nThe smell of food is delicious." },
  { id: 9, category: "two-simple", text: "We sat together and watched a movie.\nIt was funny and enjoyable." },
  { id: 10, category: "two-simple", text: "The stars are bright in the night sky.\nThe moon looks full and round." },
  { id: 11, category: "two-simple", text: "He rides his bicycle to school every day.\nIt keeps him healthy and strong." },
  { id: 12, category: "two-simple", text: "The baby is smiling at her mother.\nEveryone around feels happy too." },

  // --- Two-liners with complex vocabulary (12) ---
  { id: 13, category: "two-complex", text: "The professor delivered a compelling lecture.\nHis words resonated with deep meaning." },
  { id: 14, category: "two-complex", text: "She demonstrated remarkable perseverance.\nHer determination inspired the entire team." },
  { id: 15, category: "two-complex", text: "The museum displayed exquisite paintings.\nEach piece represented a unique era of art." },
  { id: 16, category: "two-complex", text: "He spoke with profound clarity.\nHis arguments carried significant weight and logic." },
  { id: 17, category: "two-complex", text: "The architect designed an innovative structure.\nIts elegance reflected modern creativity." },
  { id: 18, category: "two-complex", text: "She articulated her opinion eloquently.\nHer thoughtful words impressed the audience." },
  { id: 19, category: "two-complex", text: "The scientist proposed an intriguing theory.\nIt challenged traditional understanding of physics." },
  { id: 20, category: "two-complex", text: "They celebrated a monumental achievement.\nTheir success symbolized years of dedication." },
  { id: 21, category: "two-complex", text: "His performance displayed extraordinary skill.\nEvery detail reflected careful preparation." },
  { id: 22, category: "two-complex", text: "The journalist wrote with exceptional precision.\nHer article conveyed truth with great balance." },
  { id: 23, category: "two-complex", text: "The lawyer presented a persuasive argument.\nHer reasoning highlighted critical evidence." },
  { id: 24, category: "two-complex", text: "He maintained remarkable composure under stress.\nHis calmness reassured those around him." },

  // --- Three-liners with simple vocabulary (12) ---
  { id: 25, category: "three-simple", text: "I woke up early this morning.\nThe air felt fresh and cool.\nI enjoyed a quiet walk in the park." },
  { id: 26, category: "three-simple", text: "The children played by the beach.\nThey built castles with sand.\nTheir laughter echoed in the distance." },
  { id: 27, category: "three-simple", text: "She baked a chocolate cake today.\nThe kitchen smelled sweet and warm.\nEveryone was excited to taste it." },
  { id: 28, category: "three-simple", text: "He planted flowers in the garden.\nBright colors filled the ground.\nThe bees flew around happily." },
  { id: 29, category: "three-simple", text: "We traveled to the countryside.\nThe fields were green and wide.\nThe calm scenery relaxed our minds." },
  { id: 30, category: "three-simple", text: "The bus arrived late again.\nPeople waited with patience.\nFinally, they boarded with relief." },
  { id: 31, category: "three-simple", text: "I love listening to soft music.\nIt makes me feel calm.\nI often play it before going to sleep." },
  { id: 32, category: "three-simple", text: "She opened a new book today.\nThe story caught her interest quickly.\nShe kept reading without a pause." },
  { id: 33, category: "three-simple", text: "The old man sat on the bench.\nHe watched children play around.\nTheir energy made him smile." },
  { id: 34, category: "three-simple", text: "We cooked dinner together tonight.\nEveryone helped in the kitchen.\nThe meal tasted better with teamwork." },
  { id: 35, category: "three-simple", text: "The rain started suddenly.\nPeople ran to find shelter.\nThe streets soon became wet and shiny." },
  { id: 36, category: "three-simple", text: "She bought fresh fruits at the market.\nThe apples looked red and sweet.\nThey were perfect for a snack." },

  // --- Three-liners with complex vocabulary (12) ---
  { id: 37, category: "three-complex", text: "The scientist presented his findings.\nThe data supported a novel perspective.\nMany colleagues praised the groundbreaking work." },
  { id: 38, category: "three-complex", text: "She displayed admirable confidence.\nHer speech flowed with remarkable eloquence.\nThe audience remained deeply engaged." },
  { id: 39, category: "three-complex", text: "The engineer designed a new bridge.\nIts structure blended innovation with strength.\nExperts admired the architectural brilliance." },
  { id: 40, category: "three-complex", text: "The author released her new novel.\nThe plot combined mystery and philosophy.\nCritics described it as profoundly insightful." },
  { id: 41, category: "three-complex", text: "He managed the crisis calmly.\nHis decisions reflected careful judgment.\nThe company recovered from the setback quickly." },
  { id: 42, category: "three-complex", text: "The doctor explained the treatment plan.\nShe used precise but simple language.\nThe patient understood and felt reassured." },
  { id: 43, category: "three-complex", text: "The artist exhibited his masterpiece.\nThe painting combined color with emotion.\nViewers admired the work for hours." },
  { id: 44, category: "three-complex", text: "The lawyer built her argument strongly.\nEach point was supported with evidence.\nThe jury listened with great attention." },
  { id: 45, category: "three-complex", text: "The speech was remarkably powerful.\nIt blended logic with deep emotion.\nListeners gave a standing ovation." },
  { id: 46, category: "three-complex", text: "The student wrote an excellent essay.\nHis ideas were clear and persuasive.\nThe teacher praised his originality." },
  { id: 47, category: "three-complex", text: "The team developed a bold strategy.\nThey analyzed risks with precision.\nTheir efforts led to outstanding results." },
  { id: 48, category: "three-complex", text: "The musician performed a new piece.\nThe harmony reflected both skill and passion.\nThe crowd admired the creativity." },

  // --- Four-liners with simple vocabulary (18) ---
  { id: 49, category: "four-simple", text: "We visited the zoo last weekend.\nThe animals looked happy and active.\nChildren laughed and clapped with joy.\nIt was a wonderful family day." },
  { id: 50, category: "four-simple", text: "I helped my mother in the garden.\nWe watered the plants together.\nThe flowers smelled fresh and nice.\nIt made me feel peaceful." },
  { id: 51, category: "four-simple", text: "The sun rose early today.\nThe sky turned pink and golden.\nBirds started singing sweetly.\nIt was a beautiful morning." },
  { id: 52, category: "four-simple", text: "We went shopping in the city.\nThe streets were crowded and noisy.\nWe bought clothes and shoes.\nLater, we ate dinner at a café." },
  { id: 53, category: "four-simple", text: "The teacher told us a story.\nEveryone listened quietly.\nThe story had a good lesson.\nIt made us think deeply." },
  { id: 54, category: "four-simple", text: "The children played football in the ground.\nTheir energy was endless.\nParents watched with pride and smiles.\nIt was a joyful scene." },
  { id: 55, category: "four-simple", text: "We traveled by train last night.\nThe seats were comfortable and soft.\nOutside, the stars shone brightly.\nThe trip felt calm and smooth." },
  { id: 56, category: "four-simple", text: "She made lemonade on a hot day.\nThe drink was cold and sweet.\nEveryone enjoyed the refreshment.\nIt cooled us down quickly." },
  { id: 57, category: "four-simple", text: "I visited my grandparents today.\nThey told me old stories.\nTheir house felt warm and cozy.\nI love spending time with them." },
  { id: 58, category: "four-simple", text: "The rain fell gently on the roof.\nWe sat inside with hot tea.\nThe smell of snacks filled the air.\nIt was a perfect evening." },
  { id: 59, category: "four-simple", text: "We played cards together last night.\nEveryone laughed and had fun.\nTime passed very quickly.\nWe promised to play again soon." },
  { id: 60, category: "four-simple", text: "The dog barked loudly at the gate.\nA stranger was passing by.\nSoon the dog calmed down.\nEverything became quiet again." },
  { id: 61, category: "four-simple", text: "She sang a sweet song on stage.\nThe hall was full of people.\nEveryone clapped at the end.\nHer smile showed she was happy." },
  { id: 62, category: "four-simple", text: "The farmer worked hard in the field.\nThe sun was shining brightly.\nHe planted seeds with care.\nHe hoped for a good harvest." },
  { id: 63, category: "four-simple", text: "We watched the stars at night.\nThe sky was clear and dark.\nShooting stars crossed above us.\nWe made silent wishes." },
  { id: 64, category: "four-simple", text: "She painted a picture today.\nThe colors were bright and pretty.\nHer friends admired the art.\nShe felt proud of her work." },
  { id: 65, category: "four-simple", text: "We played music in the evening.\nThe guitar sounded beautiful.\nEveryone sang along happily.\nIt was a fun night." },
  { id: 66, category: "four-simple", text: "The market was full of people.\nFresh fruits were everywhere.\nVendors called out their prices.\nWe bought apples and bananas." },

  // --- Four-liners with complex vocabulary (18) ---
  { id: 67, category: "four-complex", text: "The diplomat delivered a persuasive speech.\nHis tone balanced authority with humility.\nListeners admired his choice of words.\nThe event ended with applause and respect." },
  { id: 68, category: "four-complex", text: "The scientist introduced a groundbreaking theory.\nHer explanation was detailed yet clear.\nThe audience asked insightful questions.\nThe discussion continued for hours." },
  { id: 69, category: "four-complex", text: "The entrepreneur pitched his startup idea.\nHis presentation was sharp and concise.\nInvestors appreciated his confidence.\nThey showed interest in funding." },
  { id: 70, category: "four-complex", text: "The professor explained a complex concept.\nHe used charts and real-world examples.\nStudents listened with great focus.\nThe lecture was both deep and inspiring." },
  { id: 71, category: "four-complex", text: "The lawyer defended her client skillfully.\nHer reasoning was sharp and logical.\nThe jury admired her clarity.\nThe verdict favored her argument." },
  { id: 72, category: "four-complex", text: "The writer published a remarkable essay.\nIt combined history with philosophy.\nCritics praised its depth of thought.\nIt became widely quoted in journals." }
];
