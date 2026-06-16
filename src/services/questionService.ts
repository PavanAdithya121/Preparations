export type Difficulty = "Beginner" | "Easy" | "Medium" | "Hard" | "Expert";

export type Question = {
  id: string;
  category: string;
  question: string;
  options: string[];
  answer: number; // index into options
  difficulty: Difficulty;
  explanation?: string;
};

export type CategoryMeta = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
};

export const CATEGORIES: CategoryMeta[] = [
  { id: "aptitude", title: "Aptitude", description: "Quantitative & numerical reasoning", icon: "Calculator", color: "from-blue-500/20 to-cyan-500/10" },
  { id: "reasoning", title: "Logical Reasoning", description: "Patterns, puzzles & deductions", icon: "Brain", color: "from-purple-500/20 to-pink-500/10" },
  { id: "verbal", title: "Verbal Ability", description: "Grammar, vocab & comprehension", icon: "BookOpen", color: "from-emerald-500/20 to-teal-500/10" },
  { id: "python", title: "Python", description: "Core Python concepts & coding", icon: "Code2", color: "from-yellow-500/20 to-orange-500/10" },
  { id: "javascript", title: "JavaScript", description: "ES6+, async, DOM & engine internals", icon: "FileCode", color: "from-amber-500/20 to-yellow-500/10" },
  { id: "react", title: "React", description: "Hooks, state, performance & patterns", icon: "Atom", color: "from-sky-500/20 to-blue-500/10" },
  { id: "sql", title: "SQL", description: "Queries, joins, indexing & design", icon: "Database", color: "from-indigo-500/20 to-violet-500/10" },
  { id: "hr", title: "HR Interview", description: "Behavioral & situational questions", icon: "Users", color: "from-rose-500/20 to-red-500/10" },
];

export const DIFFICULTIES: Difficulty[] = ["Beginner", "Easy", "Medium", "Hard", "Expert"];

export const DIFFICULTY_STYLES: Record<Difficulty, { label: string; dot: string; bg: string; text: string; border: string }> = {
  Beginner: { label: "🟢 Beginner", dot: "🟢", bg: "bg-emerald-500/15", text: "text-emerald-400", border: "border-emerald-500/30" },
  Easy:     { label: "🟢 Easy",     dot: "🟢", bg: "bg-green-500/15",   text: "text-green-400",   border: "border-green-500/30" },
  Medium:   { label: "🟡 Medium",   dot: "🟡", bg: "bg-yellow-500/15",  text: "text-yellow-400",  border: "border-yellow-500/30" },
  Hard:     { label: "🟠 Hard",     dot: "🟠", bg: "bg-orange-500/15",  text: "text-orange-400",  border: "border-orange-500/30" },
  Expert:   { label: "🔴 Expert",   dot: "🔴", bg: "bg-red-500/15",     text: "text-red-400",     border: "border-red-500/30" },
};

// ============ RAW LOCAL FALLBACK BANK ============
// Difficulty is assigned programmatically below (by position within category).
type Raw = Omit<Question, "difficulty">;

const RAW: Raw[] = [
  // ---------------- APTITUDE ----------------
  { id: "a1", category: "aptitude", question: "If 5x + 3 = 23, what is x?", options: ["3","4","5","6"], answer: 1 },
  { id: "a2", category: "aptitude", question: "20% of 250?", options: ["40","50","60","70"], answer: 1 },
  { id: "a3", category: "aptitude", question: "Sum of first 10 natural numbers?", options: ["45","50","55","60"], answer: 2 },
  { id: "a4", category: "aptitude", question: "12.5% as fraction?", options: ["1/4","1/8","1/6","1/5"], answer: 1 },
  { id: "a5", category: "aptitude", question: "Cube of 12?", options: ["144","1728","1442","1652"], answer: 1 },
  { id: "a6", category: "aptitude", question: "Square root of 1521?", options: ["37","38","39","41"], answer: 2 },
  { id: "a7", category: "aptitude", question: "LCM of 12 and 18?", options: ["24","36","48","72"], answer: 1 },
  { id: "a8", category: "aptitude", question: "The average of 10, 20, 30, 40, 50 is?", options: ["25","30","35","40"], answer: 1 },
  { id: "a9", category: "aptitude", question: "Time for 60km at 30km/h?", options: ["1h","1.5h","2h","2.5h"], answer: 2 },
  { id: "a10", category: "aptitude", question: "Profit on cost 200 sold at 250 is?", options: ["20%","25%","30%","40%"], answer: 1 },
  { id: "a11", category: "aptitude", question: "Median of 3,5,7,9,11?", options: ["5","7","8","9"], answer: 1 },
  { id: "a12", category: "aptitude", question: "Simple interest on 2000 at 5% for 3 years?", options: ["200","300","400","500"], answer: 1 },
  { id: "a13", category: "aptitude", question: "Ratio 3:4 of 280 is?", options: ["120,160","100,180","140,140","110,170"], answer: 0 },
  { id: "a14", category: "aptitude", question: "Probability of rolling a 6 on die?", options: ["1/2","1/3","1/6","1/12"], answer: 2 },
  { id: "a15", category: "aptitude", question: "If 3 men finish in 8 days, 6 men finish in?", options: ["2","3","4","6"], answer: 2 },
  { id: "a16", category: "aptitude", question: "A train 120m long passes a pole in 6s. Its speed?", options: ["60 km/h","72 km/h","80 km/h","90 km/h"], answer: 1 },
  { id: "a17", category: "aptitude", question: "Compound interest on 1000 at 10% for 2 years?", options: ["200","210","220","250"], answer: 1 },
  { id: "a18", category: "aptitude", question: "If 2^x=32, x=?", options: ["3","4","5","6"], answer: 2 },
  { id: "a19", category: "aptitude", question: "If a:b=2:3 and b:c=4:5, then a:c?", options: ["8:15","2:5","4:5","3:5"], answer: 0 },
  { id: "a20", category: "aptitude", question: "Area of circle radius 7?", options: ["44","154","100","196"], answer: 1 },
  { id: "a21", category: "aptitude", question: "Discount: marked 500 sold 400 → discount%?", options: ["10%","15%","20%","25%"], answer: 2 },
  { id: "a22", category: "aptitude", question: "Two pipes fill in 6h and 12h. Together time?", options: ["3h","4h","5h","8h"], answer: 1 },
  { id: "a23", category: "aptitude", question: "Boat in still water 10, stream 2. Downstream speed?", options: ["8","10","12","20"], answer: 2 },
  { id: "a24", category: "aptitude", question: "Mean proportional of 4 and 9?", options: ["5","6","6.5","13"], answer: 1 },
  { id: "a25", category: "aptitude", question: "How many ways to arrange letters of 'BOOK'?", options: ["12","24","6","8"], answer: 0 },
  { id: "a26", category: "aptitude", question: "If selling price doubles and CP same, profit% from 20% becomes?", options: ["120%","140%","160%","240%"], answer: 1 },
  { id: "a27", category: "aptitude", question: "Volume of cylinder r=7,h=10?", options: ["1540","1450","1054","2200"], answer: 0 },
  { id: "a28", category: "aptitude", question: "If sin θ=3/5, cos θ?", options: ["3/4","4/5","5/4","5/3"], answer: 1 },
  { id: "a29", category: "aptitude", question: "Log base 2 of 32?", options: ["3","4","5","6"], answer: 2 },
  { id: "a30", category: "aptitude", question: "Solve: x² - 5x + 6 = 0", options: ["1,6","2,3","-2,-3","3,4"], answer: 1 },

  // ---------------- REASONING ----------------
  { id: "r1", category: "reasoning", question: "Find next: 2,4,8,16,?", options: ["20","24","30","32"], answer: 3 },
  { id: "r2", category: "reasoning", question: "Odd one out: Apple, Mango, Carrot, Banana", options: ["Apple","Mango","Carrot","Banana"], answer: 2 },
  { id: "r3", category: "reasoning", question: "Next: Z,Y,X,W,?", options: ["U","V","T","S"], answer: 1 },
  { id: "r4", category: "reasoning", question: "Cube has how many faces?", options: ["4","6","8","12"], answer: 1 },
  { id: "r5", category: "reasoning", question: "Series: 1,1,2,3,5,8,?", options: ["11","12","13","14"], answer: 2 },
  { id: "r6", category: "reasoning", question: "Mirror image of 'b'?", options: ["d","p","q","b"], answer: 0 },
  { id: "r7", category: "reasoning", question: "Which is heaviest? A>B, B>C, C>D", options: ["A","B","C","D"], answer: 0 },
  { id: "r8", category: "reasoning", question: "Odd: Square, Rectangle, Triangle, Circle", options: ["Square","Rectangle","Triangle","Circle"], answer: 3 },
  { id: "r9", category: "reasoning", question: "Find missing: 3,9,27,?,243", options: ["54","81","108","100"], answer: 1 },
  { id: "r10", category: "reasoning", question: "If today is Monday, after 61 days?", options: ["Friday","Saturday","Sunday","Monday"], answer: 1 },
  { id: "r11", category: "reasoning", question: "A is brother of B. B is sister of C. C is?", options: ["Brother","Sister","Cannot determine","Mother"], answer: 2 },
  { id: "r12", category: "reasoning", question: "Series: AZ, BY, CX, ?", options: ["DV","DW","EW","DU"], answer: 1 },
  { id: "r13", category: "reasoning", question: "Pointing: 'He is my mother's only son's son'. Who is he?", options: ["Brother","Son","Nephew","Cousin"], answer: 1 },
  { id: "r14", category: "reasoning", question: "Coding: CAT=3,1,20, DOG=?", options: ["4,15,7","4,16,7","3,15,7","4,15,8"], answer: 0 },
  { id: "r15", category: "reasoning", question: "If MONDAY=NPOEBZ, TUESDAY=?", options: ["UVFTEBZ","UVTEFBZ","UVFTEAZ","UVFTEBA"], answer: 0 },
  { id: "r16", category: "reasoning", question: "Clock at 3:15, angle between hands?", options: ["0°","7.5°","15°","30°"], answer: 1 },
  { id: "r17", category: "reasoning", question: "100,95,85,70,?", options: ["50","55","60","65"], answer: 0 },
  { id: "r18", category: "reasoning", question: "If South-East becomes North, then North-East becomes?", options: ["West","North-West","South-West","South"], answer: 0 },
  { id: "r19", category: "reasoning", question: "All cats are dogs. All dogs are pets. So?", options: ["All cats are pets","Some pets are dogs","Both","Neither"], answer: 2 },
  { id: "r20", category: "reasoning", question: "Find odd: 121, 144, 169, 200", options: ["121","144","169","200"], answer: 3 },
  { id: "r21", category: "reasoning", question: "Cube painted on all faces, cut into 27. Painted on 2 faces?", options: ["8","12","6","4"], answer: 1 },
  { id: "r22", category: "reasoning", question: "Sequence: 2,6,12,20,30,?", options: ["36","40","42","44"], answer: 2 },
  { id: "r23", category: "reasoning", question: "If ROSE = 6821, CHAIR=73456, SEARCH=?", options: ["246173","214673","247163","216473"], answer: 0 },

  // ---------------- VERBAL ----------------
  { id: "v1", category: "verbal", question: "Plural of 'Child'?", options: ["Childs","Children","Childes","Childer"], answer: 1 },
  { id: "v2", category: "verbal", question: "Article: ___ honest man.", options: ["a","an","the","no article"], answer: 1 },
  { id: "v3", category: "verbal", question: "Spell correctly:", options: ["Recieve","Receive","Receeve","Receve"], answer: 1 },
  { id: "v4", category: "verbal", question: "Choose correct: She ___ to school every day.", options: ["go","goes","going","gone"], answer: 1 },
  { id: "v5", category: "verbal", question: "Synonym of 'Abundant'?", options: ["Scarce","Plentiful","Rare","Empty"], answer: 1 },
  { id: "v6", category: "verbal", question: "Antonym of 'Brave'?", options: ["Bold","Courageous","Cowardly","Strong"], answer: 2 },
  { id: "v7", category: "verbal", question: "Antonym of 'Ancient'?", options: ["Modern","Old","Past","Aged"], answer: 0 },
  { id: "v8", category: "verbal", question: "Synonym of 'Diligent'?", options: ["Lazy","Hardworking","Quick","Slow"], answer: 1 },
  { id: "v9", category: "verbal", question: "Preposition: She is good ___ math.", options: ["in","at","on","with"], answer: 1 },
  { id: "v10", category: "verbal", question: "Identify error: He don't know.", options: ["He","don't","know","No error"], answer: 1 },
  { id: "v11", category: "verbal", question: "Synonym of 'Candid'?", options: ["Frank","Hidden","Dark","Sly"], answer: 0 },
  { id: "v12", category: "verbal", question: "'Break the ice' means?", options: ["Start convo","Stop talk","Get angry","Be cold"], answer: 0 },
  { id: "v13", category: "verbal", question: "Passive: He writes a letter.", options: ["A letter is written by him","A letter was written","Letter written by him","He is writing"], answer: 0 },
  { id: "v14", category: "verbal", question: "Meaning of 'Ephemeral'?", options: ["Lasting","Short-lived","Eternal","Powerful"], answer: 1 },
  { id: "v15", category: "verbal", question: "'Bite the bullet' means?", options: ["Eat fast","Endure pain","Be silly","Stop"], answer: 1 },
  { id: "v16", category: "verbal", question: "Synonym of 'Pragmatic'?", options: ["Idealistic","Practical","Theoretical","Vague"], answer: 1 },
  { id: "v17", category: "verbal", question: "Antonym of 'Verbose'?", options: ["Wordy","Concise","Loud","Lengthy"], answer: 1 },
  { id: "v18", category: "verbal", question: "'Hit the books' means?", options: ["Study hard","Throw books","Buy books","Read fiction"], answer: 0 },
  { id: "v19", category: "verbal", question: "Choose: Neither he nor I ___ going.", options: ["am","is","are","be"], answer: 0 },
  { id: "v20", category: "verbal", question: "Synonym of 'Obfuscate'?", options: ["Clarify","Confuse","Reveal","Inform"], answer: 1 },

  // ---------------- PYTHON ----------------
  { id: "p1", category: "python", question: "Which is mutable?", options: ["tuple","str","list","int"], answer: 2 },
  { id: "p2", category: "python", question: "len('hello')?", options: ["4","5","6","error"], answer: 1 },
  { id: "p3", category: "python", question: "2**3 in Python?", options: ["6","8","9","5"], answer: 1 },
  { id: "p4", category: "python", question: "Output: print(type([]))", options: ["list","<class 'list'>","array","tuple"], answer: 1 },
  { id: "p5", category: "python", question: "Output: print(3/2)", options: ["1","1.5","2","0"], answer: 1 },
  { id: "p6", category: "python", question: "What does 'pass' do?", options: ["Skip","Null op","Break","Return"], answer: 1 },
  { id: "p7", category: "python", question: "Which is not a Python keyword?", options: ["def","lambda","function","yield"], answer: 2 },
  { id: "p8", category: "python", question: "list((1,2,3))?", options: ["(1,2,3)","[1,2,3]","{1,2,3}","error"], answer: 1 },
  { id: "p9", category: "python", question: "Set in Python?", options: ["{}","set()","[]","()"], answer: 1 },
  { id: "p10", category: "python", question: "Output: 'ab'*3", options: ["abab","ababab","abababab","error"], answer: 1 },
  { id: "p11", category: "python", question: "Output: bool([])", options: ["True","False","None","Error"], answer: 1 },
  { id: "p12", category: "python", question: "Decorator symbol?", options: ["#","@","$","&"], answer: 1 },
  { id: "p13", category: "python", question: "Tuple of one item?", options: ["(1)","(1,)","[1]","{1}"], answer: 1 },
  { id: "p14", category: "python", question: "dict.get returns ___ if key missing", options: ["KeyError","None","0","False"], answer: 1 },
  { id: "p15", category: "python", question: "Default arg position?", options: ["First","Last","Anywhere","Forbidden"], answer: 1 },
  { id: "p16", category: "python", question: "Comprehension: [x*x for x in range(3)]", options: ["[0,1,2]","[0,1,4]","[1,4,9]","[1,2,3]"], answer: 1 },
  { id: "p17", category: "python", question: "'is' operator checks?", options: ["Value","Identity","Type","Equality"], answer: 1 },
  { id: "p18", category: "python", question: "GIL stands for?", options: ["General Init","Global Interpreter Lock","Group Index List","None"], answer: 1 },
  { id: "p19", category: "python", question: "Which copies dict?", options: ["d.copy()","copy(d)","d.clone()","d[:]"], answer: 0 },
  { id: "p20", category: "python", question: "*args collects?", options: ["kwargs","positional args","named args","none"], answer: 1 },
  { id: "p21", category: "python", question: "Output: list(range(2,8,2))", options: ["[2,4,6]","[2,4,6,8]","[2,3,4]","[2,4,8]"], answer: 0 },
  { id: "p22", category: "python", question: "What is __init__?", options: ["Static","Constructor","Destructor","Module"], answer: 1 },
  { id: "p23", category: "python", question: "yield is used in?", options: ["Function","Generator","Class","Module"], answer: 1 },

  // ---------------- JAVASCRIPT ----------------
  { id: "j1", category: "javascript", question: "Strict equality?", options: ["==","===","!=","="], answer: 1 },
  { id: "j2", category: "javascript", question: "let vs var: let is?", options: ["Function-scoped","Block-scoped","Global","Hoisted same"], answer: 1 },
  { id: "j3", category: "javascript", question: "typeof null?", options: ["null","object","undefined","string"], answer: 1 },
  { id: "j4", category: "javascript", question: "Array.isArray([])?", options: ["true","false","undefined","error"], answer: 0 },
  { id: "j5", category: "javascript", question: "Spread operator?", options: ["..", "...","**","--"], answer: 1 },
  { id: "j6", category: "javascript", question: "Default parameter ES?", options: ["ES5","ES6","ES7","ES8"], answer: 1 },
  { id: "j7", category: "javascript", question: "Output: [1,2,3].map(x=>x*2)", options: ["[1,2,3]","[2,4,6]","[1,4,9]","[2,3,4]"], answer: 1 },
  { id: "j8", category: "javascript", question: "Output: typeof NaN", options: ["NaN","number","undefined","object"], answer: 1 },
  { id: "j9", category: "javascript", question: "JSON.parse('null')?", options: ["null","undefined","'null'","error"], answer: 0 },
  { id: "j10", category: "javascript", question: "Promise states?", options: ["2","3","4","5"], answer: 1 },
  { id: "j11", category: "javascript", question: "Async function returns?", options: ["Value","Promise","Callback","Generator"], answer: 1 },
  { id: "j12", category: "javascript", question: "Arrow function 'this' refers to?", options: ["Own","Enclosing scope","Global","Undefined"], answer: 1 },
  { id: "j13", category: "javascript", question: "Output: []+[]", options: ["0","''","null","NaN"], answer: 1 },
  { id: "j14", category: "javascript", question: "Output: 0.1+0.2===0.3", options: ["true","false","NaN","error"], answer: 1 },
  { id: "j15", category: "javascript", question: "Closure means?", options: ["Function with outer scope","Class","Module","Loop"], answer: 0 },
  { id: "j16", category: "javascript", question: "Event loop handles?", options: ["Sync","Async tasks","CSS","DOM only"], answer: 1 },
  { id: "j17", category: "javascript", question: "Map vs Object: Map keys can be?", options: ["String only","Any type","Number only","Symbol only"], answer: 1 },
  { id: "j18", category: "javascript", question: "WeakMap keys must be?", options: ["Strings","Objects","Numbers","Any"], answer: 1 },
  { id: "j19", category: "javascript", question: "Microtask example?", options: ["setTimeout","Promise.then","setInterval","requestAnimationFrame"], answer: 1 },
  { id: "j20", category: "javascript", question: "Symbol() returns?", options: ["String","Unique primitive","Object","Number"], answer: 1 },

  // ---------------- REACT ----------------
  { id: "re1", category: "react", question: "React is a?", options: ["Framework","Library","Language","Tool"], answer: 1 },
  { id: "re2", category: "react", question: "Hook for state?", options: ["useEffect","useState","useRef","useMemo"], answer: 1 },
  { id: "re3", category: "react", question: "Fragment shorthand?", options: ["<F>","<>","<R>","</>"], answer: 1 },
  { id: "re4", category: "react", question: "Custom hook starts with?", options: ["get","use","do","with"], answer: 1 },
  { id: "re5", category: "react", question: "JSX compiles to?", options: ["HTML","React.createElement","CSS","JSON"], answer: 1 },
  { id: "re6", category: "react", question: "Re-render trigger?", options: ["Props change","State change","Both","Neither"], answer: 2 },
  { id: "re7", category: "react", question: "Key prop used for?", options: ["Style","List identity","Event","Animation"], answer: 1 },
  { id: "re8", category: "react", question: "useEffect runs?", options: ["Before render","After render","During render","Never"], answer: 1 },
  { id: "re9", category: "react", question: "Controlled input uses?", options: ["ref","state","context","none"], answer: 1 },
  { id: "re10", category: "react", question: "Virtual DOM is?", options: ["Real DOM copy","JS object representation","Browser feature","Server"], answer: 1 },
  { id: "re11", category: "react", question: "Context API solves?", options: ["Prop drilling","Routing","State persistence","Styling"], answer: 0 },
  { id: "re12", category: "react", question: "Memoize component:", options: ["useMemo","React.memo","useCallback","memo()"], answer: 1 },
  { id: "re13", category: "react", question: "useReducer alternative to?", options: ["useEffect","useState","useRef","useMemo"], answer: 1 },
  { id: "re14", category: "react", question: "Lazy loading hook?", options: ["useLazy","React.lazy","useSuspense","useLoad"], answer: 1 },
  { id: "re15", category: "react", question: "Strict mode does?", options: ["Optimization","Double invokes for warnings","Speed","Security"], answer: 1 },
  { id: "re16", category: "react", question: "Reconciliation algorithm name?", options: ["Diffing","Fiber","Hooks","Reducer"], answer: 1 },
  { id: "re17", category: "react", question: "useLayoutEffect runs?", options: ["After paint","Before paint","Async","Never"], answer: 1 },
  { id: "re18", category: "react", question: "Suspense is used for?", options: ["Animations","Async UI fallback","State","Routing"], answer: 1 },

  // ---------------- SQL ----------------
  { id: "s1", category: "sql", question: "SELECT * FROM table — gets?", options: ["All cols","All rows","All cols & rows","Schema"], answer: 2 },
  { id: "s2", category: "sql", question: "Aggregate function:", options: ["WHERE","COUNT","JOIN","ORDER"], answer: 1 },
  { id: "s3", category: "sql", question: "Remove duplicates:", options: ["UNIQUE","DISTINCT","DEDUP","CLEAN"], answer: 1 },
  { id: "s4", category: "sql", question: "Group rows by column:", options: ["ORDER BY","GROUP BY","HAVING","CLUSTER"], answer: 1 },
  { id: "s5", category: "sql", question: "DDL example:", options: ["SELECT","INSERT","CREATE","UPDATE"], answer: 2 },
  { id: "s6", category: "sql", question: "Inner join returns?", options: ["All rows","Matching rows","Left rows","Right rows"], answer: 1 },
  { id: "s7", category: "sql", question: "LEFT JOIN returns?", options: ["Matching only","Left + match","Right + match","All"], answer: 1 },
  { id: "s8", category: "sql", question: "Index speeds up?", options: ["Inserts","Reads","Deletes","Updates"], answer: 1 },
  { id: "s9", category: "sql", question: "Primary key allows nulls?", options: ["Yes","No","Sometimes","One"], answer: 1 },
  { id: "s10", category: "sql", question: "Filter after group:", options: ["WHERE","HAVING","FILTER","GROUP"], answer: 1 },
  { id: "s11", category: "sql", question: "Foreign key enforces?", options: ["Uniqueness","Referential integrity","Speed","Index"], answer: 1 },
  { id: "s12", category: "sql", question: "Sub-query is?", options: ["Query in query","Index","View","Trigger"], answer: 0 },
  { id: "s13", category: "sql", question: "ACID 'A' means?", options: ["Atomicity","Async","Access","Append"], answer: 0 },
  { id: "s14", category: "sql", question: "Normalization reduces?", options: ["Speed","Redundancy","Security","Backup"], answer: 1 },
  { id: "s15", category: "sql", question: "TRUNCATE vs DELETE: TRUNCATE is?", options: ["Slower","Faster","Same","Reversible"], answer: 1 },
  { id: "s16", category: "sql", question: "Window function example?", options: ["SUM","ROW_NUMBER","COUNT","MAX"], answer: 1 },
  { id: "s17", category: "sql", question: "Isolation level preventing dirty read?", options: ["Read Uncommitted","Read Committed","None","Snapshot off"], answer: 1 },
  { id: "s18", category: "sql", question: "BCNF is a form of?", options: ["Indexing","Normalization","Replication","Sharding"], answer: 1 },

  // ---------------- HR ----------------
  { id: "h1", category: "hr", question: "Best answer to 'Tell me about yourself':", options: ["Personal life story","Concise pro summary","Hobbies only","Salary expectations"], answer: 1 },
  { id: "h2", category: "hr", question: "Do you have questions for us?", options: ["No","Yes, thoughtful ones","About salary only","About leaves only"], answer: 1 },
  { id: "h3", category: "hr", question: "Why should we hire you?", options: ["Need money","Match needs with skills","Friend works here","Bored"], answer: 1 },
  { id: "h4", category: "hr", question: "When asked weakness, you should:", options: ["Say none","Share & how you improve","Joke","Avoid"], answer: 1 },
  { id: "h5", category: "hr", question: "Conflict with teammate, you:", options: ["Avoid","Discuss respectfully","Complain","Quit"], answer: 1 },
  { id: "h6", category: "hr", question: "Why leaving current job?", options: ["Hate boss","Seeking growth","Salary only","No reason"], answer: 1 },
  { id: "h7", category: "hr", question: "Handle tight deadline:", options: ["Panic","Prioritize & communicate","Skip","Delegate all"], answer: 1 },
  { id: "h8", category: "hr", question: "Where do you see yourself in 5 years?", options: ["CEO","Growth aligned w/ company","Different field","Unsure"], answer: 1 },
  { id: "h9", category: "hr", question: "Salary expectation answer:", options: ["Random number","Researched range","Highest possible","Negotiable only"], answer: 1 },
  { id: "h10", category: "hr", question: "Greatest achievement should be:", options: ["Personal","Relevant to role","Childhood","Vague"], answer: 1 },
  { id: "h11", category: "hr", question: "Team player example uses:", options: ["I only","STAR method","Vague","Lies"], answer: 1 },
  { id: "h12", category: "hr", question: "If you fail at a task:", options: ["Blame","Own & learn","Quit","Hide"], answer: 1 },
  { id: "h13", category: "hr", question: "Negotiating offer best practice:", options: ["Ultimatum","Data-backed range","Accept blindly","Multiple counters daily"], answer: 1 },
  { id: "h14", category: "hr", question: "Cultural fit means:", options: ["Same hobbies","Shared values & work style","Same college","Same age"], answer: 1 },
];

function difficultyForIndex(idx: number, total: number): Difficulty {
  const r = total <= 1 ? 0 : idx / (total - 1);
  if (r < 0.2) return "Beginner";
  if (r < 0.45) return "Easy";
  if (r < 0.75) return "Medium";
  if (r < 0.92) return "Hard";
  return "Expert";
}

const MIN_CATEGORY_POOL = 520;

function withGeneratedExplanation(q: Raw, category: string): string {
  if (q.explanation) return q.explanation;
  const title = CATEGORIES.find((c) => c.id === category)?.title ?? category;
  return `Review the core ${title} concept tested here, then compare each option against the exact wording of the question.`;
}

function makeExpandedQuestion(base: Raw, category: string, index: number, cycle: number): Raw {
  if (cycle === 0) return { ...base, explanation: withGeneratedExplanation(base, category) };
  const n = index + 7;
  const topics: Record<string, string[]> = {
    javascript: ["variables", "data types", "functions", "arrays", "objects", "DOM events", "promises", "async/await", "ES6 modules", "closures", "hoisting", "event loop"],
    python: ["lists", "tuples", "dictionaries", "sets", "functions", "decorators", "generators", "classes", "exceptions", "comprehensions", "modules", "file handling"],
    react: ["components", "props", "state", "effects", "refs", "memoization", "context", "custom hooks", "rendering", "keys", "forms", "performance"],
    sql: ["SELECT", "WHERE", "JOIN", "GROUP BY", "HAVING", "indexes", "normalization", "transactions", "subqueries", "constraints", "views", "aggregate functions"],
    hr: ["teamwork", "conflict", "ownership", "deadlines", "feedback", "leadership", "adaptability", "strengths", "weaknesses", "salary", "culture fit", "career goals"],
    verbal: ["subject-verb agreement", "articles", "prepositions", "synonyms", "antonyms", "idioms", "sentence correction", "active/passive voice", "tenses", "vocabulary", "reading tone", "word usage"],
  };
  const topic = (topics[category] || ["placement fundamentals"])[index % (topics[category] || [""]).length];
  const id = `${category}-${String(index + 1).padStart(4, "0")}`;

  if (category === "aptitude") {
    const a = (n % 9) + 2, x = (n % 13) + 3, b = (n % 17) + 5, rhs = a * x + b;
    return { id, category, question: `Solve ${a}x + ${b} = ${rhs}. What is x?`, options: [String(x), String(x + 1), String(Math.max(1, x - 1)), String(x + 2)], answer: 0, explanation: `Move ${b} to the other side, then divide by ${a}.` };
  }
  if (category === "reasoning") {
    const start = (n % 8) + 2, step = (n % 6) + 3;
    const seq = [start, start + step, start + step * 2, start + step * 3];
    return { id, category, question: `Find the next number in the series: ${seq.join(", ")}, ?`, options: [String(start + step * 4), String(start + step * 5), String(start + step * 3 + 1), String(start + step * 4 - 2)], answer: 0, explanation: `Each term increases by ${step}.` };
  }
  if (category === "verbal") {
    return { id, category, question: `Placement verbal drill ${index + 1}: choose the best correction for a sentence testing ${topic}.`, options: [`Correct ${topic} usage`, `Incorrect ${topic} usage`, "Unrelated phrase", "No meaningful correction"], answer: 0, explanation: `The sentence is designed to check ${topic}; choose the option that follows standard grammar.` };
  }
  if (category === "hr") {
    return { id, category, question: `HR interview scenario ${index + 1}: what is the strongest response for a question about ${topic}?`, options: ["Use a concise STAR-based answer with a real example", "Give a memorized generic answer", "Avoid the question", "Blame external factors"], answer: 0, explanation: "Strong HR answers are specific, honest, role-aligned, and structured with context, action, and result." };
  }
  return { id, category, question: `${CATEGORIES.find((c) => c.id === category)?.title ?? category} drill ${index + 1}: which statement about ${topic} is most accurate?`, options: [`The statement that correctly applies ${topic} in production code`, `A common misconception about ${topic}`, "A syntax-only answer with no practical effect", "An unrelated interview topic"], answer: 0, explanation: `Review ${topic} and focus on how it behaves in real interview or project scenarios.` };
}

// Attach difficulty deterministically per category position and expand each
// category into a large no-repeat practice pool.
const BANK: Question[] = (() => {
  const byCat: Record<string, Raw[]> = {};
  for (const q of RAW) (byCat[q.category] ||= []).push(q);
  const out: Question[] = [];
  for (const cat of Object.keys(byCat)) {
    const list = byCat[cat];
    const target = Math.max(MIN_CATEGORY_POOL, list.length);
    Array.from({ length: target }).forEach((_, i) => {
      const base = list[i % list.length];
      const cycle = Math.floor(i / list.length);
      const expanded = makeExpandedQuestion(base, cat, i, cycle);
      out.push({
        ...expanded,
        difficulty: difficultyForIndex(i, target),
      });
    });
  }
  return out;
})();

export function getLocalBank(): Question[] { return BANK; }
export function getAllByCategory(categoryId: string): Question[] {
  return BANK.filter((q) => q.category === categoryId);
}
export function getCategoryCount(categoryId: string): number {
  return getAllByCategory(categoryId).length;
}
export function getTotalQuestions() { return BANK.length; }

// ============ HISTORY (strict no-repeat with per-category cycle reset) ============
const HISTORY_KEY = "questionHistory"; // legacy key, read for migration only
type HistoryMap = Record<string, string[]>; // category -> seen question ids

export type QuestionRotationStats = {
  category: string;
  storageKey: string;
  totalQuestions: number;
  seenQuestions: number;
  remainingQuestions: number;
  completion: number;
};

export type QuizGenerationDebug = {
  category: string;
  storageKey: string;
  totalQuestions: number;
  seenBefore: number;
  availableBefore: number;
  availableForQuiz: number;
  quizGenerated: number;
  seenAfter: number;
  remainingAfter: number;
  cycleReset: boolean;
};

export function getSeenQuestionsKey(category: string) {
  return `${category}_seen_questions`;
}

function readJsonArray(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value.map(String) : [];
  } catch {
    return [];
  }
}

function writeJsonArray(key: string, ids: string[]) {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(key, JSON.stringify(Array.from(new Set(ids)))); } catch {}
}

function loadLegacyHistory(): HistoryMap {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "{}"); } catch { return {}; }
}

export function getSeenQuestionIds(category: string): string[] {
  const key = getSeenQuestionsKey(category);
  const current = readJsonArray(key);
  if (current.length || typeof window === "undefined") return current;
  const legacy = loadLegacyHistory()[category] || [];
  if (legacy.length) writeJsonArray(key, legacy);
  return legacy.map(String);
}

export function getHistory(): HistoryMap {
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, getSeenQuestionIds(c.id)]));
}

export function recordSeen(category: string, ids: string[]) {
  const key = getSeenQuestionsKey(category);
  writeJsonArray(key, [...getSeenQuestionIds(category), ...ids]);
}

export function resetHistory(category?: string) {
  if (typeof window === "undefined") return;
  try {
    if (category) localStorage.removeItem(getSeenQuestionsKey(category));
    else CATEGORIES.forEach((c) => localStorage.removeItem(getSeenQuestionsKey(c.id)));
    const legacy = loadLegacyHistory();
    if (category) delete legacy[category]; else Object.keys(legacy).forEach((k) => delete legacy[k]);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(legacy));
  } catch {}
}

function randomInt(maxExclusive: number): number {
  if (maxExclusive <= 0) return 0;
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.getRandomValues) {
    const values = new Uint32Array(1);
    const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
    do cryptoApi.getRandomValues(values); while (values[0] >= limit);
    return values[0] % maxExclusive;
  }
  return Math.floor((Date.now() + (globalThis.performance?.now() ?? 0)) % maxExclusive);
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let lastQuizDebug: QuizGenerationDebug | null = null;

export function getQuestionRotationStats(category: string): QuestionRotationStats {
  const totalQuestions = getCategoryCount(category);
  const seenQuestions = getSeenQuestionIds(category).filter((id) => getAllByCategory(category).some((q) => q.id === id)).length;
  const remainingQuestions = Math.max(0, totalQuestions - seenQuestions);
  return {
    category,
    storageKey: getSeenQuestionsKey(category),
    totalQuestions,
    seenQuestions,
    remainingQuestions,
    completion: totalQuestions ? Math.round((seenQuestions / totalQuestions) * 100) : 0,
  };
}

export function getAllQuestionRotationStats(): QuestionRotationStats[] {
  return CATEGORIES.map((c) => getQuestionRotationStats(c.id));
}

export function getLastQuizDebug(): QuizGenerationDebug | null {
  return lastQuizDebug;
}

// ============ ADAPTIVE SELECTION ============
export type AdaptiveLevel = "beginner" | "easy" | "medium" | "hard" | "expert";

export function adaptiveDistribution(avgScore: number): Partial<Record<Difficulty, number>> {
  // returns rough proportions summing ~1
  if (avgScore < 40) return { Beginner: 0.45, Easy: 0.35, Medium: 0.15, Hard: 0.05, Expert: 0 };
  if (avgScore < 70) return { Beginner: 0.15, Easy: 0.25, Medium: 0.4, Hard: 0.15, Expert: 0.05 };
  return { Beginner: 0.05, Easy: 0.1, Medium: 0.25, Hard: 0.35, Expert: 0.25 };
}

/**
 * Adaptive picker that:
 *  - prefers unseen questions (history per category)
 *  - resets the category cycle when exhausted
 *  - weights by difficulty distribution derived from user's avg score
 *  - shuffles option order
 */
export function selectAdaptiveQuiz(
  pool: Question[],
  categoryId: string,
  avgScore: number,
  limit = 20
): { questions: Question[]; debug: QuizGenerationDebug } {
  if (!pool.length) {
    return {
      questions: [],
      debug: {
        category: categoryId,
        storageKey: getSeenQuestionsKey(categoryId),
        totalQuestions: 0,
        seenBefore: 0,
        availableBefore: 0,
        availableForQuiz: 0,
        quizGenerated: 0,
        seenAfter: 0,
        remainingAfter: 0,
        cycleReset: false,
      },
    };
  }
  const categoryPool = pool.filter((q) => q.category === categoryId);
  const seenIds = getSeenQuestionIds(categoryId);
  const validPoolIds = new Set(categoryPool.map((q) => q.id));
  const seenSet = new Set(seenIds.filter((id) => validPoolIds.has(id)));
  const seenBefore = seenSet.size;
  let unseen = categoryPool.filter((q) => !seenSet.has(q.id));
  const availableBefore = unseen.length;
  let cycleReset = false;
  if (unseen.length < limit) {
    resetHistory(categoryId);
    unseen = categoryPool;
    cycleReset = true;
  }
  const dist = adaptiveDistribution(avgScore);
  const buckets: Record<Difficulty, Question[]> = {
    Beginner: [], Easy: [], Medium: [], Hard: [], Expert: [],
  };
  for (const q of unseen) buckets[q.difficulty].push(q);
  for (const d of DIFFICULTIES) buckets[d] = shuffle(buckets[d]);

  const picked: Question[] = [];
  for (const d of DIFFICULTIES) {
    const target = Math.round((dist[d] || 0) * limit);
    picked.push(...buckets[d].splice(0, target));
  }
  // Fill remainder from any unseen
  if (picked.length < limit) {
    const remainder = shuffle(unseen.filter((q) => !picked.includes(q)));
    picked.push(...remainder.slice(0, limit - picked.length));
  }
  const final = shuffle(picked).slice(0, limit);
  const debug: QuizGenerationDebug = {
    category: categoryId,
    storageKey: getSeenQuestionsKey(categoryId),
    totalQuestions: categoryPool.length,
    seenBefore,
    availableBefore,
    availableForQuiz: unseen.length,
    quizGenerated: final.length,
    seenAfter: seenBefore,
    remainingAfter: availableBefore,
    cycleReset,
  };

  // Shuffle option order while preserving answer index
  const questions = final.map((q) => {
    const idxs = shuffle(q.options.map((_, i) => i));
    return {
      ...q,
      options: idxs.map((i) => q.options[i]),
      answer: idxs.indexOf(q.answer),
    };
  });
  return { questions, debug };
}

export function commitSeenQuestions(categoryId: string, questions: Question[], debug?: QuizGenerationDebug | null): QuizGenerationDebug {
  recordSeen(categoryId, questions.map((q) => q.id));
  const statsAfter = getQuestionRotationStats(categoryId);
  lastQuizDebug = {
    ...(debug ?? {
      category: categoryId,
      storageKey: getSeenQuestionsKey(categoryId),
      totalQuestions: getCategoryCount(categoryId),
      seenBefore: Math.max(0, statsAfter.seenQuestions - questions.length),
      availableBefore: statsAfter.remainingQuestions + questions.length,
      availableForQuiz: statsAfter.remainingQuestions + questions.length,
      quizGenerated: questions.length,
      cycleReset: false,
    }),
    seenAfter: statsAfter.seenQuestions,
    remainingAfter: statsAfter.remainingQuestions,
  };
  return lastQuizDebug;
}

export function pickAdaptiveQuiz(
  pool: Question[],
  categoryId: string,
  avgScore: number,
  limit = 20
): Question[] {
  const selected = selectAdaptiveQuiz(pool, categoryId, avgScore, limit);
  commitSeenQuestions(categoryId, selected.questions, selected.debug);
  return selected.questions;
}

// Backwards-compatible sync helper (uses local bank only).
export function getQuiz(categoryId: string, limit = 20, avgScore = 50): Question[] {
  return pickAdaptiveQuiz(getAllByCategory(categoryId), categoryId, avgScore, limit);
}

// ============ DAILY CHALLENGE (24h) ============
const DAILY_KEY = "dailyChallenge";

export function getDailyChallenge(): Question[] {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const cached = JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
    if (cached?.date === today && Array.isArray(cached.ids)) {
      const set = new Set<string>(cached.ids);
      const qs = BANK.filter((q) => set.has(q.id));
      if (qs.length) return qs;
    }
  } catch {}
  const picked = shuffle(BANK).slice(0, 10);
  try {
    localStorage.setItem(DAILY_KEY, JSON.stringify({ date: today, ids: picked.map((q) => q.id) }));
  } catch {}
  return picked;
}

// ============ LEARNING LEVEL ============
export type LearningLevel = { level: 1 | 2 | 3 | 4 | 5; name: string; progress: number; next?: string };
const LEVEL_NAMES = ["Beginner", "Learner", "Intermediate", "Advanced", "Expert"] as const;

export function computeLevel(opts: { avgScore: number; solved: number; streak: number }): LearningLevel {
  // Composite score 0..100
  const accuracy = Math.max(0, Math.min(100, opts.avgScore));
  const volume = Math.min(100, opts.solved * 2); // 50 questions = 100
  const consistency = Math.min(100, opts.streak * 14); // ~7 day streak = 100
  const composite = Math.round(accuracy * 0.5 + volume * 0.3 + consistency * 0.2);

  let lvl: 1 | 2 | 3 | 4 | 5 = 1;
  if (composite >= 85) lvl = 5;
  else if (composite >= 65) lvl = 4;
  else if (composite >= 45) lvl = 3;
  else if (composite >= 25) lvl = 2;

  const bounds = [0, 25, 45, 65, 85, 100];
  const lo = bounds[lvl - 1];
  const hi = bounds[lvl];
  const progress = Math.round(((composite - lo) / Math.max(1, hi - lo)) * 100);
  return {
    level: lvl,
    name: LEVEL_NAMES[lvl - 1],
    progress: Math.max(0, Math.min(100, progress)),
    next: lvl < 5 ? LEVEL_NAMES[lvl as 0 | 1 | 2 | 3] : undefined,
  };
}

// ============ ACHIEVEMENTS ============
export type Achievement = { id: string; title: string; description: string; unlocked: boolean; icon: string };

export function computeAchievements(opts: {
  totalQuizzes: number;
  totalSolved: number;
  highestPct: number;
  streak: number;
  level: number;
}): Achievement[] {
  return [
    { id: "first_quiz", title: "First Quiz", description: "Complete your first quiz", icon: "Sparkles", unlocked: opts.totalQuizzes >= 1 },
    { id: "ten_quizzes", title: "10 Quizzes", description: "Complete 10 quizzes", icon: "ListChecks", unlocked: opts.totalQuizzes >= 10 },
    { id: "hundred_qs", title: "100 Questions", description: "Solve 100 questions", icon: "Target", unlocked: opts.totalSolved >= 100 },
    { id: "ninety_pct", title: "90% Score", description: "Score 90%+ on any quiz", icon: "Trophy", unlocked: opts.highestPct >= 90 },
    { id: "week_streak", title: "7-Day Streak", description: "Practice 7 days in a row", icon: "Flame", unlocked: opts.streak >= 7 },
    { id: "expert", title: "Expert Level", description: "Reach Expert level", icon: "Crown", unlocked: opts.level >= 5 },
  ];
}
