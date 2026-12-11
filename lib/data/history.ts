import type { Subject } from "../types";

export const history: Subject = {
  id: "history-civics",
  name: "History & Civics",
  short: "H&C",
  group: "I",
  color: "#F59E0B",
  icon: "Landmark",
  tagline: "Parliament, freedom struggle & world wars",
  upcoming: [
    "The Union Executive — President & Vice-President",
    "The Prime Minister & Council of Ministers",
    "The Judiciary — Supreme Court & High Courts",
    "Growth of Nationalism",
    "First Phase of the National Movement (1885–1907)",
    "Mahatma Gandhi & the National Movement",
    "Forward Bloc & the INA",
    "Independence & Partition of India",
    "Rise of Dictatorships",
    "The Second World War",
    "The United Nations",
    "The Non-Aligned Movement",
  ],
  chapters: [
    // ───────────────────────── UNION PARLIAMENT ─────────────────────────
    {
      id: "union-parliament",
      title: "The Union Parliament",
      summary: "Lok Sabha, Rajya Sabha, Speaker, sessions, devices & powers of Parliament",
      badge: { id: "speaker-of-house", name: "Speaker of the House", desc: "Defeated the Union Parliament boss", icon: "Gavel" },
      concept: [
        {
          heading: "Composition",
          points: [
            "Parliament = President + Lok Sabha (House of the People) + Rajya Sabha (Council of States).",
            "India has a bicameral legislature with a parliamentary form of government.",
          ],
        },
        {
          heading: "Lok Sabha",
          points: [
            "543 members directly elected on the basis of universal adult franchise (18+).",
            "Term: 5 years; may be dissolved earlier by the President on the advice of the Prime Minister; may be extended by one year at a time during a National Emergency.",
            "Qualification: citizen of India, at least 25 years old, name on the electoral roll, holds no office of profit.",
            "Quorum: one-tenth of the total membership.",
          ],
        },
        {
          heading: "The Speaker",
          points: [
            "Elected by the members of Lok Sabha from among themselves.",
            "Maintains order, decides whether a bill is a Money Bill (final), presides over the JOINT SITTING of both Houses.",
            "Has a casting vote only in case of a tie.",
          ],
        },
        {
          heading: "Rajya Sabha",
          points: [
            "Maximum 250 members: up to 238 elected + 12 nominated by the President (literature, science, art, social service).",
            "A PERMANENT body — never dissolved; one-third of members retire every 2 years. Each member's term: 6 years.",
            "Elected by the elected members of State Legislative Assemblies by proportional representation (single transferable vote). Minimum age: 30.",
            "The Vice-President is the ex-officio Chairman.",
          ],
        },
        {
          heading: "Sessions, Devices & Special Powers",
          points: [
            "At least two sessions a year; the gap between sessions must not exceed 6 months. Budget, Monsoon and Winter sessions.",
            "Question Hour: first hour of a sitting. Zero Hour: follows Question Hour. Adjournment motion: to discuss an urgent matter.",
            "No-confidence motion can be moved only in the Lok Sabha — the Council of Ministers is collectively responsible to it.",
            "Money Bills originate only in Lok Sabha; Rajya Sabha can delay them by at most 14 days.",
            "Rajya Sabha's exclusive powers: Art. 249 (legislate on a State List subject in national interest) and Art. 312 (create new All-India Services) — by a 2/3 majority.",
          ],
        },
      ],
      flashcards: [
        { front: "Three components of Parliament", back: "President, Lok Sabha and Rajya Sabha" },
        { front: "Minimum age for Lok Sabha / Rajya Sabha", back: "25 years / 30 years" },
        { front: "Who presides over a joint sitting?", back: "The Speaker of the Lok Sabha" },
        { front: "Nominated members in Rajya Sabha", back: "12, by the President" },
        { front: "Term of a Rajya Sabha member", back: "6 years (1/3 retire every 2 years)" },
        { front: "Max delay of a Money Bill by Rajya Sabha", back: "14 days" },
        { front: "Quorum of the Lok Sabha", back: "One-tenth of total membership" },
        { front: "Ex-officio Chairman of Rajya Sabha", back: "Vice-President of India" },
      ],
      quiz: [
        {
          id: "hc-p-q1", type: "MCQ", d: "easy",
          q: "Which of the following is NOT a part of the Union Parliament?",
          o: ["President", "Lok Sabha", "Prime Minister", "Rajya Sabha"], a: 2,
          e: ["Parliament = President + Lok Sabha + Rajya Sabha (Art. 79).", "The Prime Minister heads the executive (Council of Ministers), not a constituent of Parliament itself."],
        },
        {
          id: "hc-p-q2", type: "MCQ", d: "easy",
          q: "The minimum age to become a member of the Rajya Sabha is:",
          o: ["21 years", "25 years", "30 years", "35 years"], a: 2,
          e: ["Lok Sabha: 25 years.", "Rajya Sabha: 30 years."],
        },
        {
          id: "hc-p-q3", type: "MCQ", d: "medium",
          q: "A joint sitting of both Houses of Parliament is presided over by the:",
          o: ["President", "Vice-President", "Speaker of Lok Sabha", "Prime Minister"], a: 2,
          e: ["The President summons a joint sitting to resolve a deadlock on an ordinary bill.", "It is presided over by the Speaker of the Lok Sabha."],
        },
        {
          id: "hc-p-q4", type: "Competency", d: "medium",
          q: "A Money Bill passed by the Lok Sabha is not returned by the Rajya Sabha within 14 days. What happens?",
          o: ["The bill lapses", "A joint sitting is called", "It is deemed passed by both Houses", "The President dissolves Rajya Sabha"], a: 2,
          e: ["Rajya Sabha can only recommend changes to a Money Bill and must return it within 14 days.", "If not returned, it is deemed passed by both Houses in the form passed by Lok Sabha."],
        },
        {
          id: "hc-p-q5", type: "Assertion-Reason", d: "medium",
          q: "Assertion (A): The Rajya Sabha is called a permanent House.\nReason (R): One-third of its members retire every two years.",
          o: ["Both A and R are true and R explains A", "Both A and R are true but R does not explain A", "A is true but R is false", "A is false but R is true"], a: 0,
          e: ["Rajya Sabha is never dissolved as a whole.", "Because only 1/3 members retire every 2 years, there is continuity.", "So R correctly explains A."],
        },
        {
          id: "hc-p-q6", type: "MCQ", d: "easy",
          q: "The first hour of every sitting of Parliament is usually devoted to:",
          o: ["Zero Hour", "Question Hour", "Adjournment motion", "Budget discussion"], a: 1,
          e: ["Question Hour is the first hour; members ask questions to ministers.", "Zero Hour follows it."],
        },
      ],
      boss: [
        {
          id: "hc-p-b1", type: "MCQ", d: "medium",
          q: "A no-confidence motion against the Council of Ministers can be moved in:",
          o: ["Rajya Sabha only", "Lok Sabha only", "Either House", "A joint sitting"], a: 1,
          e: ["The Council of Ministers is collectively responsible to the Lok Sabha.", "Hence only the Lok Sabha can remove it through a no-confidence motion."],
        },
        {
          id: "hc-p-b2", type: "MCQ", d: "medium",
          q: "Who decides whether a bill is a Money Bill?",
          o: ["The President", "The Finance Minister", "The Speaker of Lok Sabha", "The Chairman of Rajya Sabha"], a: 2,
          e: ["The Speaker certifies a Money Bill.", "The Speaker's decision on this is final."],
        },
        {
          id: "hc-p-b3", type: "Competency", d: "hard",
          q: "Parliament wants to create a new All-India Service. Which House must first pass a resolution supported by two-thirds of members present and voting?",
          o: ["Lok Sabha", "Rajya Sabha", "Both, in a joint sitting", "Neither — the President decides"], a: 1,
          e: ["Under Article 312, the Rajya Sabha has the exclusive power to initiate this.", "It needs a resolution passed by a 2/3 majority of members present and voting."],
        },
        {
          id: "hc-p-b4", type: "MCQ", d: "easy",
          q: "The maximum gap between two sessions of Parliament can be:",
          o: ["3 months", "6 months", "9 months", "1 year"], a: 1,
          e: ["The Constitution requires that six months shall not intervene between two sessions."],
        },
        {
          id: "hc-p-b5", type: "MCQ", d: "hard",
          q: "The term of the Lok Sabha can be extended beyond 5 years:",
          o: ["By the Speaker for 6 months", "By one year at a time during a National Emergency", "By the Supreme Court", "Never"], a: 1,
          e: ["During a National Emergency, Parliament may extend its term by one year at a time.", "Not beyond six months after the emergency ends."],
        },
        {
          id: "hc-p-b6", type: "MCQ", d: "medium",
          q: "Members of the Rajya Sabha are elected by:",
          o: ["The people directly", "Elected members of State Legislative Assemblies", "Members of Lok Sabha", "The President"], a: 1,
          e: ["Indirect election by elected MLAs of each State.", "System: proportional representation by single transferable vote."],
        },
      ],
    },

    // ───────────────────────── 1857 ─────────────────────────
    {
      id: "first-war-of-independence",
      title: "The First War of Independence, 1857",
      summary: "Political, economic, socio-religious & military causes; course; consequences",
      badge: { id: "rebel-chronicler", name: "Rebel Chronicler", desc: "Defeated the 1857 boss", icon: "Flame" },
      concept: [
        {
          heading: "Political Causes",
          points: [
            "Doctrine of Lapse (Lord Dalhousie): states with no natural heir were annexed — Satara (1848), Jhansi (1853), Nagpur (1854).",
            "Awadh was annexed in 1856 on the pretext of misgovernment.",
            "Disrespect to the Mughal Emperor and stopping of pensions/titles (e.g., Nana Saheb's pension).",
          ],
        },
        {
          heading: "Economic Causes",
          points: [
            "Heavy land revenue, eviction of peasants and zamindars.",
            "Decline of Indian handicrafts due to cheap British machine-made goods.",
            "Drain of wealth from India to Britain.",
          ],
        },
        {
          heading: "Socio-Religious & Military Causes",
          points: [
            "Fear of conversion; Religious Disabilities Act (1850) let converts inherit ancestral property.",
            "Social reforms (e.g., Widow Remarriage Act 1856) seen as interference.",
            "General Service Enlistment Act (1856, Lord Canning): sepoys could be sent overseas — against caste beliefs.",
            "Low pay and poor promotion prospects for Indian sepoys.",
          ],
        },
        {
          heading: "Immediate Cause & Course",
          points: [
            "Greased cartridges of the new Enfield rifle, believed to be coated with cow and pig fat.",
            "Mangal Pandey attacked officers at Barrackpore (29 March 1857).",
            "Outbreak at Meerut on 10 May 1857; sepoys marched to Delhi and proclaimed Bahadur Shah Zafar Emperor of Hindustan.",
            "Leaders: Rani Lakshmibai (Jhansi), Nana Saheb & Tantia Tope (Kanpur), Begum Hazrat Mahal (Lucknow), Kunwar Singh (Jagdishpur, Bihar).",
          ],
        },
        {
          heading: "Consequences",
          points: [
            "End of East India Company rule — Government of India Act, 1858; Crown took direct control.",
            "Queen Victoria's Proclamation (1 November 1858) — no more annexations, Doctrine of Lapse given up, religious tolerance promised.",
            "Governor-General became Viceroy (Lord Canning the first). A Secretary of State for India was appointed.",
            "Army reorganised: more Europeans, 'divide and rule' policy; end of the Mughal dynasty — Bahadur Shah exiled to Rangoon.",
          ],
        },
      ],
      flashcards: [
        { front: "Where did the revolt of 1857 begin (10 May)?", back: "Meerut" },
        { front: "Doctrine of Lapse was introduced by", back: "Lord Dalhousie" },
        { front: "Immediate cause of the 1857 revolt", back: "Greased cartridges of the Enfield rifle" },
        { front: "Leader of the revolt at Lucknow", back: "Begum Hazrat Mahal" },
        { front: "General Service Enlistment Act year", back: "1856 (Lord Canning)" },
        { front: "Queen's Proclamation date", back: "1 November 1858" },
        { front: "First Viceroy of India", back: "Lord Canning" },
        { front: "Kunwar Singh led the revolt in", back: "Jagdishpur, Bihar" },
      ],
      quiz: [
        {
          id: "hc-r-q1", type: "MCQ", d: "easy",
          q: "The Doctrine of Lapse was applied by Lord Dalhousie to annex:",
          o: ["Awadh", "Jhansi", "Punjab", "Mysore"], a: 1,
          e: ["Jhansi was annexed in 1853 under the Doctrine of Lapse.", "Awadh was annexed in 1856 on grounds of misgovernment — not lapse."],
        },
        {
          id: "hc-r-q2", type: "MCQ", d: "easy",
          q: "The immediate cause of the Revolt of 1857 was:",
          o: ["The annexation of Awadh", "The introduction of greased cartridges", "The Doctrine of Lapse", "Heavy land revenue"], a: 1,
          e: ["The new Enfield rifle's cartridges were rumoured to be greased with cow and pig fat.", "Biting them off offended both Hindu and Muslim sepoys — the spark."],
        },
        {
          id: "hc-r-q3", type: "Source-Based", d: "medium",
          q: "Read the source and answer: \"…no further extension of territory…we shall respect the rights, dignity and honour of native princes as our own.\" This is from:",
          o: ["Government of India Act, 1858", "Queen Victoria's Proclamation, 1858", "Charter Act, 1833", "Indian Councils Act, 1861"], a: 1,
          e: ["The promise of no further annexation and respect for princes' rights is the core of the Queen's Proclamation of 1 November 1858.", "It reversed the Doctrine of Lapse."],
        },
        {
          id: "hc-r-q4", type: "MCQ", d: "medium",
          q: "Which Act of 1856 made sepoys liable to serve overseas?",
          o: ["Religious Disabilities Act", "General Service Enlistment Act", "Widow Remarriage Act", "Indian Councils Act"], a: 1,
          e: ["The General Service Enlistment Act, 1856, passed under Lord Canning.", "Crossing the sea was believed to cause loss of caste."],
        },
        {
          id: "hc-r-q5", type: "Competency", d: "medium",
          q: "Match the leader with the centre: Rani Lakshmibai — ?",
          o: ["Kanpur", "Lucknow", "Jhansi", "Jagdishpur"], a: 2,
          e: ["Rani Lakshmibai led the revolt at Jhansi.", "Kanpur – Nana Saheb; Lucknow – Begum Hazrat Mahal; Jagdishpur – Kunwar Singh."],
        },
        {
          id: "hc-r-q6", type: "MCQ", d: "easy",
          q: "After the revolt, the last Mughal Emperor Bahadur Shah Zafar was exiled to:",
          o: ["Andaman", "Rangoon", "London", "Ceylon"], a: 1,
          e: ["Bahadur Shah Zafar was tried and exiled to Rangoon (Burma), where he died in 1862."],
        },
      ],
      boss: [
        {
          id: "hc-r-b1", type: "MCQ", d: "medium",
          q: "The Revolt broke out at Meerut on:",
          o: ["29 March 1857", "10 May 1857", "1 November 1858", "15 August 1857"], a: 1,
          e: ["29 March 1857 — Mangal Pandey's act at Barrackpore.", "10 May 1857 — the outbreak at Meerut."],
        },
        {
          id: "hc-r-b2", type: "Assertion-Reason", d: "hard",
          q: "Assertion (A): The Religious Disabilities Act of 1850 increased discontent among Indians.\nReason (R): It allowed a Christian convert to inherit his ancestral property.",
          o: ["Both A and R are true and R explains A", "Both A and R are true but R does not explain A", "A is true but R is false", "A is false but R is true"], a: 0,
          e: ["Indians saw the Act as encouraging conversion to Christianity.", "It did so by protecting a convert's inheritance — R explains A."],
        },
        {
          id: "hc-r-b3", type: "MCQ", d: "medium",
          q: "Which of these was an ECONOMIC cause of the Revolt?",
          o: ["Doctrine of Lapse", "Ruin of Indian handicrafts", "Greased cartridges", "Widow Remarriage Act"], a: 1,
          e: ["Cheap British machine-made goods destroyed Indian handicraft industries.", "The others are political, immediate and social causes respectively."],
        },
        {
          id: "hc-r-b4", type: "MCQ", d: "medium",
          q: "As a result of the Government of India Act, 1858, the Governor-General came to be called:",
          o: ["Secretary of State", "Viceroy", "Commander-in-Chief", "Resident"], a: 1,
          e: ["The Governor-General was now also the Crown's representative — the Viceroy.", "Lord Canning became the first Viceroy."],
        },
        {
          id: "hc-r-b5", type: "Competency", d: "hard",
          q: "Why did the British adopt a 'divide and rule' policy in the army after 1857?",
          o: ["To reduce army expenses", "To prevent sepoys of different regions/communities from uniting again", "To recruit more Indians as officers", "To send the army overseas"], a: 1,
          e: ["The revolt showed the danger of united Indian regiments.", "Regiments were reorganised on caste, community and regional lines to stop such unity."],
        },
        {
          id: "hc-r-b6", type: "MCQ", d: "easy",
          q: "Awadh was annexed in 1856 on the grounds of:",
          o: ["Doctrine of Lapse", "Misgovernment", "Subsidiary Alliance", "Non-payment of tribute"], a: 1,
          e: ["Dalhousie annexed Awadh alleging misgovernment by Nawab Wajid Ali Shah."],
        },
      ],
    },

    // ───────────────────────── FIRST WORLD WAR ─────────────────────────
    {
      id: "first-world-war",
      title: "The First World War",
      summary: "Causes, the Sarajevo crisis, Treaty of Versailles & the League of Nations",
      badge: { id: "versailles-veteran", name: "Versailles Veteran", desc: "Defeated the First World War boss", icon: "Shield" },
      concept: [
        {
          heading: "Causes",
          points: [
            "Militant nationalism — Pan-Slav and Pan-German movements; France's desire to recover Alsace-Lorraine.",
            "Imperialism — rivalry for colonies and markets (e.g., Moroccan crises).",
            "Armament race — Anglo-German naval rivalry.",
            "System of secret alliances: Triple Alliance (1882) — Germany, Austria-Hungary, Italy; Triple Entente (1907) — Britain, France, Russia.",
          ],
        },
        {
          heading: "Immediate Cause",
          points: [
            "Assassination of Archduke Franz Ferdinand, heir to the Austro-Hungarian throne, at Sarajevo (Bosnia) on 28 June 1914.",
            "Assassin: Gavrilo Princip, a Bosnian Serb linked to the Black Hand society.",
            "Austria-Hungary declared war on Serbia on 28 July 1914; alliances drew in the other powers.",
          ],
        },
        {
          heading: "Course (key points)",
          points: [
            "Italy, though in the Triple Alliance, joined the Allies in 1915.",
            "USA joined the Allies in 1917 after Germany's unrestricted submarine warfare (Lusitania sunk in 1915).",
            "Russia withdrew after the 1917 Revolution (Treaty of Brest-Litovsk, 1918).",
            "Armistice signed on 11 November 1918.",
          ],
        },
        {
          heading: "Treaty of Versailles (28 June 1919)",
          points: [
            "War Guilt Clause (Art. 231): Germany held responsible for the war; made to pay reparations.",
            "Alsace-Lorraine returned to France; Saar coal mines given to France for 15 years.",
            "German army limited to 1,00,000; Rhineland demilitarised; no air force, no submarines.",
            "Germany lost all her colonies.",
          ],
          tip: "The harsh terms bred German resentment — a root cause of World War II.",
        },
        {
          heading: "Consequences",
          points: [
            "Fall of four empires: German, Austro-Hungarian, Russian (Tsarist) and Ottoman (Turkish).",
            "Formation of the League of Nations (1920) to maintain peace.",
            "Rise of the USA and Japan as powers; new nations such as Poland, Czechoslovakia and Yugoslavia.",
          ],
        },
      ],
      flashcards: [
        { front: "Members of the Triple Alliance (1882)", back: "Germany, Austria-Hungary, Italy" },
        { front: "Members of the Triple Entente (1907)", back: "Britain, France, Russia" },
        { front: "Immediate cause of WWI", back: "Assassination of Archduke Franz Ferdinand at Sarajevo, 28 June 1914" },
        { front: "Who assassinated Franz Ferdinand?", back: "Gavrilo Princip (Bosnian Serb, Black Hand)" },
        { front: "Article 231 of the Treaty of Versailles", back: "War Guilt Clause" },
        { front: "Alsace-Lorraine went to", back: "France" },
        { front: "Germany's army was limited to", back: "1,00,000 soldiers" },
        { front: "Armistice date", back: "11 November 1918" },
      ],
      quiz: [
        {
          id: "hc-w-q1", type: "MCQ", d: "easy",
          q: "Which country was NOT a member of the Triple Entente?",
          o: ["Britain", "France", "Germany", "Russia"], a: 2,
          e: ["Triple Entente = Britain, France, Russia.", "Germany led the rival Triple Alliance."],
        },
        {
          id: "hc-w-q2", type: "MCQ", d: "easy",
          q: "Archduke Franz Ferdinand was assassinated at:",
          o: ["Vienna", "Belgrade", "Sarajevo", "Berlin"], a: 2,
          e: ["He was shot at Sarajevo, capital of Bosnia, on 28 June 1914."],
        },
        {
          id: "hc-w-q3", type: "Source-Based", d: "medium",
          q: "\"Germany accepts the responsibility of Germany and her allies for causing all the loss and damage…\" — This clause is known as:",
          o: ["Reparations Clause", "War Guilt Clause", "Disarmament Clause", "Mandate Clause"], a: 1,
          e: ["Article 231 of the Treaty of Versailles placed the blame for the war on Germany.", "It is called the War Guilt Clause and justified reparations."],
        },
        {
          id: "hc-w-q4", type: "MCQ", d: "medium",
          q: "The coal mines of the Saar region were given to France for:",
          o: ["5 years", "10 years", "15 years", "Permanently"], a: 2,
          e: ["France got the Saar coal mines for 15 years as compensation.", "A plebiscite would then decide the region's future."],
        },
        {
          id: "hc-w-q5", type: "Competency", d: "medium",
          q: "Which factor best explains why a local Austria–Serbia conflict became a WORLD war?",
          o: ["Armament race", "The system of alliances", "Imperial rivalry in Africa", "The League of Nations"], a: 1,
          e: ["Each power was bound by alliance to support its partners.", "Austria's declaration on Serbia drew in Russia, then Germany, France and Britain in a chain reaction."],
        },
        {
          id: "hc-w-q6", type: "MCQ", d: "easy",
          q: "Which international organisation was set up after the First World War?",
          o: ["United Nations", "League of Nations", "NATO", "Commonwealth"], a: 1,
          e: ["The League of Nations was established in 1920 to preserve world peace.", "The UN came after the Second World War (1945)."],
        },
      ],
      boss: [
        {
          id: "hc-w-b1", type: "MCQ", d: "medium",
          q: "Which member of the Triple Alliance joined the Allies in 1915?",
          o: ["Austria-Hungary", "Germany", "Italy", "Turkey"], a: 2,
          e: ["Italy remained neutral initially and joined the Allies in 1915 by the secret Treaty of London."],
        },
        {
          id: "hc-w-b2", type: "MCQ", d: "medium",
          q: "The USA entered the First World War in:",
          o: ["1914", "1915", "1917", "1918"], a: 2,
          e: ["Germany's unrestricted submarine warfare provoked the USA.", "It declared war on Germany in April 1917."],
        },
        {
          id: "hc-w-b3", type: "Competency", d: "hard",
          q: "Which empire did NOT collapse as a result of the First World War?",
          o: ["Ottoman Empire", "Austro-Hungarian Empire", "British Empire", "Russian (Tsarist) Empire"], a: 2,
          e: ["Four empires fell: German, Austro-Hungarian, Russian and Ottoman.", "The British Empire survived (and even expanded through mandates)."],
        },
        {
          id: "hc-w-b4", type: "MCQ", d: "medium",
          q: "Under the Treaty of Versailles, Germany's army was restricted to:",
          o: ["50,000", "1,00,000", "2,00,000", "5,00,000"], a: 1,
          e: ["The German army was limited to 1,00,000 men; conscription was banned."],
        },
        {
          id: "hc-w-b5", type: "Assertion-Reason", d: "hard",
          q: "Assertion (A): The Treaty of Versailles sowed the seeds of the Second World War.\nReason (R): Its harsh and humiliating terms created deep resentment in Germany.",
          o: ["Both A and R are true and R explains A", "Both A and R are true but R does not explain A", "A is true but R is false", "A is false but R is true"], a: 0,
          e: ["Germans saw it as a dictated peace ('Diktat').", "This resentment helped Hitler rise to power and pursue revenge — so R explains A."],
        },
        {
          id: "hc-w-b6", type: "MCQ", d: "easy",
          q: "The Armistice ending the fighting of World War I was signed on:",
          o: ["28 June 1914", "11 November 1918", "28 June 1919", "1 September 1939"], a: 1,
          e: ["Fighting ended with the Armistice on 11 November 1918.", "28 June 1919 = Treaty of Versailles signed."],
        },
      ],
    },
  ],
};
