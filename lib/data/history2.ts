import { ar, ch, q } from "./dsl";

/* ═════════════ CIVICS ═════════════ */

export const president = ch("president-vp", "The Union Executive — President & Vice-President", "Election, qualifications, powers and removal of the President; the Vice-President", ["Head of State", "Landmark"],
  [
    ["Election & Qualifications", [
      "Elected INDIRECTLY by an electoral college: elected members of both Houses of Parliament + elected members of State Legislative Assemblies (and of Delhi & Puducherry).",
      "System: proportional representation by single transferable vote; secret ballot.",
      "Qualifications: citizen of India, at least 35 years, qualified to be a Lok Sabha member, holds no office of profit.",
      "Term: 5 years; eligible for re-election. Removed only by IMPEACHMENT for violation of the Constitution.",
    ]],
    ["Impeachment", [
      "Charge framed by at least 1/4 of the members of either House with 14 days' notice.",
      "Must be passed by 2/3 of the TOTAL membership of that House; the other House investigates and must also pass it by 2/3.",
    ]],
    ["Powers of the President", [
      "Executive: appoints the PM and ministers, Governors, judges of SC & HCs, Attorney General, CAG, Election Commissioners.",
      "Legislative: summons & prorogues Parliament, dissolves Lok Sabha, gives assent to bills, issues ORDINANCES (Art. 123) when Parliament is not in session.",
      "Financial: Money Bills need prior recommendation; controls the Contingency Fund; appoints Finance Commission every 5 years.",
      "Judicial: pardon, reprieve, remission (Art. 72). Emergency: National (Art. 352), State/President's Rule (Art. 356), Financial (Art. 360).",
    ], undefined, "The President is the nominal (de jure) head; real power lies with the Council of Ministers headed by the PM."],
    ["The Vice-President", [
      "Elected by an electoral college of ALL members (elected + nominated) of both Houses of Parliament.",
      "Qualifications: citizen, 35 years, qualified for Rajya Sabha membership. Term: 5 years.",
      "Ex-officio Chairman of the Rajya Sabha; acts as President in case of vacancy (for up to 6 months, until a new President is elected).",
    ]],
  ],
  [["Minimum age for President", "35 years"], ["Who elects the President?", "Elected MPs + elected MLAs (electoral college)"], ["Ground for impeachment", "Violation of the Constitution"], ["Majority to impeach", "2/3 of total membership of each House"], ["Ordinance article", "Article 123"], ["President's Rule article", "Article 356"], ["Who is ex-officio Chairman of Rajya Sabha?", "Vice-President"], ["Pardoning power article", "Article 72"]],
  [
    q("M", "e", "The minimum age to become President of India is:", ["25 years", "30 years", "35 years", "40 years"], 2, "Article 58 — 35 years"),
    q("M", "m", "The President is elected by:", ["the people directly", "an electoral college of elected MPs and elected MLAs", "the Lok Sabha only", "the Rajya Sabha only"], 1, "Indirect election"),
    q("M", "m", "Nominated members of Parliament:", ["vote in the President's election", "do not vote in the President's election", "elect the President alone", "veto the election"], 1, "Only ELECTED members are in the electoral college"),
    q("M", "m", "The President can be removed by:", ["a no-confidence motion", "impeachment for violation of the Constitution", "the Supreme Court", "the Prime Minister"], 1, "Impeachment process"),
    q("M", "h", "An ordinance issued by the President must be approved by Parliament within:", ["14 days of reassembly", "six weeks of reassembly", "six months", "one year"], 1, "It lapses six weeks after Parliament reassembles"),
    q("M", "m", "Which emergency is declared under Article 356?", ["National emergency", "Failure of constitutional machinery in a State (President's Rule)", "Financial emergency", "War"], 1, "Art. 356"),
    q("M", "e", "Who appoints the Prime Minister?", ["Lok Sabha Speaker", "President", "Chief Justice", "Vice-President"], 1, "President appoints the leader of the majority party"),
    q("M", "m", "The Vice-President is the ex-officio Chairman of:", ["Lok Sabha", "Rajya Sabha", "Planning Commission", "Election Commission"], 1, "Rajya Sabha"),
    q("C", "h", "Parliament is not in session and an urgent law is needed. The President can:", ["Dissolve Parliament", "Promulgate an ordinance on the advice of the Council of Ministers", "Ask the Supreme Court to legislate", "Do nothing"], 1, "Legislative power — Art. 123"),
    q("M", "m", "The President's power of pardon is a:", ["legislative power", "judicial power", "financial power", "military power"], 1, "Art. 72"),
  ],
  [
    q("M", "h", "The impeachment charge must be signed by at least:", ["1/10 of the members of the House", "1/4 of the members of the House", "1/2 of the members", "2/3 of the members"], 1, "1/4 members, 14 days' notice"),
    q("M", "m", "The Vice-President is elected by:", ["elected MLAs", "all members of both Houses of Parliament", "the people", "the Rajya Sabha only"], 1, "Includes nominated members"),
    q("M", "m", "The Finance Commission is appointed by the President every:", ["2 years", "5 years", "7 years", "10 years"], 1, "Art. 280"),
    q("M", "h", "If the President's office falls vacant, a new President must be elected within:", ["one month", "six months", "one year", "two years"], 1, "Vice-President acts meanwhile"),
    ar("m", "The President is called the nominal head of the Indian State.", "The President acts on the aid and advice of the Council of Ministers.", 0, "Real power is with the ministers | so the President is a constitutional head"),
    q("M", "e", "The term of office of the President is:", ["4 years", "5 years", "6 years", "7 years"], 1, "Five years"),
  ]);

export const pmCouncil = ch("pm-council", "The Prime Minister & Council of Ministers", "Appointment, composition, collective responsibility and the PM's role", ["Cabinet Captain", "Users"],
  [
    ["Appointment & Composition", [
      "The President appoints the leader of the majority party (or coalition) in the Lok Sabha as Prime Minister; other ministers on the PM's advice.",
      "Council of Ministers: Cabinet Ministers, Ministers of State and Deputy Ministers.",
      "Total size cannot exceed 15% of the Lok Sabha's strength (91st Amendment, 2003).",
      "A non-member can be a minister for at most 6 months unless elected to Parliament.",
    ]],
    ["Responsibility", [
      "Collective responsibility to the Lok Sabha (Art. 75(3)): ministers sink or swim together; a no-confidence motion passed in Lok Sabha forces resignation of the whole Council.",
      "Individual responsibility: ministers hold office during the pleasure of the President (on the PM's advice).",
      "The Cabinet is the inner circle that takes major policy decisions — the real executive.",
    ]],
    ["Role of the Prime Minister", [
      "Head of government and leader of the Cabinet; allocates portfolios and can ask a minister to resign.",
      "Link between the President and the Council of Ministers (Art. 78).",
      "Leader of the Lok Sabha (when a member) and chief spokesperson of government policy.",
      "Advises the President on dissolving the Lok Sabha.",
    ], undefined, "If the PM resigns or dies, the entire Council of Ministers is dissolved."],
  ],
  [["Who appoints the PM?", "President"], ["Max size of Council of Ministers", "15% of Lok Sabha strength"], ["Amendment limiting ministry size", "91st Amendment, 2003"], ["Three ranks of ministers", "Cabinet, Ministers of State, Deputy Ministers"], ["Collective responsibility is to…", "The Lok Sabha"], ["Article on collective responsibility", "Art. 75(3)"], ["PM's link role article", "Art. 78"], ["Effect of PM's resignation", "Whole Council of Ministers dissolves"]],
  [
    q("M", "e", "The Prime Minister is appointed by the:", ["Speaker", "President", "Chief Justice", "Vice-President"], 1, "Article 75"),
    q("M", "m", "The Council of Ministers is collectively responsible to the:", ["President", "Rajya Sabha", "Lok Sabha", "Supreme Court"], 2, "Art. 75(3)"),
    q("M", "m", "The size of the Council of Ministers cannot exceed:", ["10% of Lok Sabha", "15% of Lok Sabha", "20% of Parliament", "25% of Rajya Sabha"], 1, "91st Amendment"),
    q("M", "m", "A person who is not an MP can remain a minister for at most:", ["3 months", "6 months", "1 year", "2 years"], 1, "Must get elected within 6 months"),
    q("M", "e", "The real executive power in India lies with the:", ["President", "Council of Ministers headed by the PM", "Governors", "Chief Justice"], 1, "Parliamentary system"),
    q("M", "m", "Which is the highest rank in the Council of Ministers?", ["Deputy Minister", "Minister of State", "Cabinet Minister", "Parliamentary Secretary"], 2, "Cabinet rank"),
    q("M", "h", "If a no-confidence motion is passed in the Lok Sabha:", ["only the PM resigns", "the entire Council of Ministers must resign", "the President resigns", "nothing happens"], 1, "Collective responsibility"),
    q("M", "m", "The PM acts as the link between the President and the Council of Ministers under:", ["Art. 72", "Art. 78", "Art. 123", "Art. 356"], 1, "Art. 78"),
    q("C", "h", "A Cabinet Minister publicly opposes a Cabinet decision. According to collective responsibility, he should:", ["continue silently", "resign", "become PM", "dissolve Parliament"], 1, "Ministers must stand together or resign"),
    q("M", "m", "Portfolios are allocated to ministers by the:", ["President on his own", "Prime Minister", "Speaker", "Parliament"], 1, "PM's prerogative"),
  ],
  [
    q("M", "h", "On whose advice does the President dissolve the Lok Sabha?", ["Speaker", "Prime Minister", "Chief Justice", "Vice-President"], 1, "PM's advice"),
    ar("m", "The Prime Minister is called the 'keystone of the Cabinet arch'.", "If the PM resigns, the whole Council of Ministers falls.", 0, "The PM holds the structure together"),
    q("M", "m", "Who presides over Cabinet meetings?", ["President", "Prime Minister", "Speaker", "Vice-President"], 1, "PM chairs the Cabinet"),
    q("M", "e", "The PM is usually the leader of the majority party in the:", ["Rajya Sabha", "Lok Sabha", "State Assembly", "Supreme Court"], 1, "Lok Sabha majority"),
    q("M", "h", "Ministers are individually responsible to the:", ["Lok Sabha", "President", "Rajya Sabha", "Speaker"], 1, "They hold office during the President's pleasure"),
    q("M", "m", "Which body takes the major policy decisions of the government?", ["Cabinet", "Ministers of State", "Rajya Sabha", "Finance Commission"], 0, "Inner core"),
  ]);

export const supremeCourt = ch("supreme-court", "The Judiciary — Supreme Court", "Composition, appointment, independence and jurisdiction of the Supreme Court", ["Guardian of the Constitution", "Scale"],
  [
    ["Composition & Appointment", [
      "Chief Justice of India + up to 33 other judges (sanctioned strength 34).",
      "Appointed by the President; other judges after consulting the CJI (collegium system).",
      "Qualifications: citizen; and 5 years as a High Court judge, OR 10 years as a High Court advocate, OR a distinguished jurist in the President's opinion.",
      "Retire at 65. Removal by the President after an address by both Houses passed by special majority on grounds of proved misbehaviour or incapacity.",
    ]],
    ["Independence of the Judiciary", [
      "Security of tenure; salaries charged on the Consolidated Fund of India (not voted on).",
      "Salaries cannot be reduced during tenure (except financial emergency).",
      "Conduct of judges cannot be discussed in Parliament (except during removal). Retired SC judges cannot practise in any court in India.",
      "Power to punish for contempt of court.",
    ]],
    ["Jurisdiction", [
      "Original (Art. 131): disputes between the Centre and States or between States.",
      "Writ (Art. 32): enforcement of Fundamental Rights — habeas corpus, mandamus, prohibition, certiorari, quo warranto.",
      "Appellate: constitutional, civil and criminal appeals from High Courts.",
      "Advisory (Art. 143): advice to the President. Court of Record (Art. 129). Revisory (Art. 137): review own judgments. Judicial review of laws.",
    ], undefined, "Habeas corpus = 'produce the body' — protects against illegal detention."],
  ],
  [["Retirement age of SC judges", "65 years"], ["Article for writs to enforce Fundamental Rights", "Art. 32"], ["Original jurisdiction article", "Art. 131"], ["Advisory jurisdiction article", "Art. 143"], ["Court of Record article", "Art. 129"], ["Habeas corpus means", "Produce the body (against illegal detention)"], ["Mandamus means", "'We command' — orders a public official to perform a duty"], ["Where are SC judges' salaries charged?", "Consolidated Fund of India"]],
  [
    q("M", "e", "Judges of the Supreme Court retire at the age of:", ["60", "62", "65", "70"], 2, "65 years"),
    q("M", "m", "Who appoints the judges of the Supreme Court?", ["Prime Minister", "President", "Parliament", "Law Minister"], 1, "Appointed by the President"),
    q("M", "m", "A dispute between two States goes to the Supreme Court under its:", ["appellate jurisdiction", "original jurisdiction", "advisory jurisdiction", "writ jurisdiction"], 1, "Art. 131"),
    q("M", "m", "The writ issued to release a person illegally detained is:", ["mandamus", "habeas corpus", "certiorari", "quo warranto"], 1, "'Produce the body'"),
    q("M", "h", "The writ asking a person by what authority he holds a public office is:", ["prohibition", "quo warranto", "mandamus", "certiorari"], 1, "Quo warranto"),
    q("M", "m", "The President seeks the opinion of the Supreme Court under its:", ["original jurisdiction", "advisory jurisdiction", "revisory jurisdiction", "writ jurisdiction"], 1, "Art. 143"),
    q("M", "m", "As a 'Court of Record', the Supreme Court:", ["records parliament debates", "has its judgments used as precedents and can punish for contempt", "registers marriages", "keeps land records"], 1, "Art. 129"),
    q("M", "e", "Salaries of Supreme Court judges are charged on the:", ["Contingency Fund", "Consolidated Fund of India", "Public Account", "State funds"], 1, "Ensures independence"),
    q("C", "h", "A newly passed law violates the Fundamental Right to equality. The Supreme Court can:", ["ignore it", "declare it unconstitutional through judicial review", "dissolve Parliament", "amend it"], 1, "Judicial review"),
    q("M", "m", "A retired Supreme Court judge cannot:", ["write books", "practise law in any court in India", "vote", "travel abroad"], 1, "Safeguard of independence"),
  ],
  [
    q("M", "h", "Which is NOT a qualification for an SC judge?", ["5 years as HC judge", "10 years as HC advocate", "Distinguished jurist", "15 years as a district magistrate"], 3, "Only the first three are listed"),
    q("M", "m", "The power of the Supreme Court to review its own judgment is its:", ["original power", "revisory jurisdiction", "advisory jurisdiction", "writ jurisdiction"], 1, "Art. 137"),
    q("M", "m", "Mandamus is issued to:", ["release a prisoner", "command a public official to perform a duty", "transfer a case", "remove a judge"], 1, "'We command'"),
    q("M", "h", "A judge can be removed on grounds of:", ["political opinion", "proved misbehaviour or incapacity", "old age only", "poor salary"], 1, "Special majority in both Houses"),
    ar("m", "The Supreme Court is called the guardian of the Constitution.", "It can declare laws that violate the Constitution null and void.", 0, "Judicial review protects the Constitution"),
    q("M", "e", "The Supreme Court is located in:", ["Mumbai", "New Delhi", "Kolkata", "Chennai"], 1, "New Delhi"),
  ]);

export const highCourts = ch("high-courts", "The Judiciary — High Courts & Subordinate Courts", "High Court powers, district & sessions courts and Lok Adalats", ["Justice for All", "Gavel"],
  [
    ["High Courts", [
      "Each High Court has a Chief Justice and other judges appointed by the President.",
      "Qualifications: citizen; 10 years in a judicial office OR 10 years as an advocate of a High Court. Retire at 62.",
      "Jurisdiction: original, appellate, writ (Art. 226 — wider than Art. 32 as it covers other legal rights too), supervisory over subordinate courts (Art. 227), and Court of Record.",
    ]],
    ["Subordinate Courts", [
      "District Judge — highest CIVIL court in a district; Sessions Judge — highest CRIMINAL court in a district.",
      "A Sessions Court can award the death sentence but it must be confirmed by the High Court.",
      "Below them: civil judges, munsif courts, chief judicial magistrates; revenue courts deal with land revenue.",
    ]],
    ["Lok Adalats", [
      "'People's Courts' given statutory status by the Legal Services Authorities Act, 1987.",
      "Settle disputes through compromise; no court fee; quick and inexpensive.",
      "Award is final and binding — no appeal lies against it.",
      "Reduce the burden of pending cases in regular courts.",
    ], undefined, "Advantages of Lok Adalats are a frequent 4-mark question."],
  ],
  [["Retirement age of HC judges", "62 years"], ["HC writ article", "Art. 226"], ["Supervisory power article", "Art. 227"], ["Highest civil court in a district", "District Judge's court"], ["Highest criminal court in a district", "Sessions Court"], ["Who confirms a death sentence by a Sessions Court?", "High Court"], ["Act giving Lok Adalats statutory status", "Legal Services Authorities Act, 1987"], ["Can you appeal against a Lok Adalat award?", "No — it is final"]],
  [
    q("M", "e", "Judges of High Courts retire at:", ["60", "62", "65", "70"], 1, "62 years"),
    q("M", "m", "The writ jurisdiction of High Courts is under:", ["Art. 32", "Art. 226", "Art. 131", "Art. 143"], 1, "Art. 226"),
    q("M", "h", "The writ jurisdiction of the High Court is wider than that of the Supreme Court because it covers:", ["only fundamental rights", "fundamental rights and other legal rights", "only criminal cases", "only state laws"], 1, "'for any other purpose'"),
    q("M", "m", "The highest criminal court in a district is the:", ["District Court", "Sessions Court", "Munsif Court", "Lok Adalat"], 1, "Sessions Judge"),
    q("M", "m", "A death sentence passed by a Sessions Court must be confirmed by the:", ["District Court", "High Court", "President", "Governor"], 1, "HC confirmation"),
    q("M", "m", "Lok Adalats were given statutory status by the:", ["Constitution (1950)", "Legal Services Authorities Act, 1987", "Indian Penal Code", "RTI Act"], 1, "1987 Act"),
    q("M", "e", "Which is an advantage of Lok Adalats?", ["High court fees", "Quick, cheap settlement by compromise", "Lengthy trials", "Appeals to the Supreme Court"], 1, "No fee, fast"),
    q("M", "h", "Against an award of a Lok Adalat:", ["an appeal lies to the HC", "no appeal lies", "an appeal lies to the Sessions Court", "the President decides"], 1, "Award is final"),
    q("M", "m", "The High Court supervises subordinate courts under:", ["Art. 226", "Art. 227", "Art. 32", "Art. 72"], 1, "Supervisory jurisdiction"),
    q("C", "m", "A dispute over land revenue would first go to a:", ["Sessions Court", "Revenue Court", "Supreme Court", "Lok Sabha"], 1, "Revenue courts handle land revenue"),
  ],
  [
    q("M", "m", "Who appoints High Court judges?", ["Governor", "President", "Chief Minister", "Chief Justice of the HC"], 1, "President"),
    q("M", "h", "Which is a qualification for an HC judge?", ["5 years as a district magistrate", "10 years as an advocate of a High Court", "Must be 45 years", "Must be a member of Parliament"], 1, "Or 10 years judicial office"),
    q("M", "e", "The highest civil court in a district is presided over by the:", ["District Judge", "Sessions Judge", "Magistrate", "Munsif"], 0, "District Judge"),
    ar("m", "Lok Adalats help reduce the burden on courts.", "They settle disputes through compromise without lengthy procedures.", 0, "Speedy disposal"),
    q("M", "m", "A High Court is a Court of Record. This means:", ["its records are kept as evidence and it can punish for contempt", "it records music", "it stores land records", "it keeps election records"], 0, "Same idea as for the SC"),
    q("M", "e", "Lok Adalat means:", ["Lower Court", "People's Court", "Labour Court", "Local Assembly"], 1, "People's Court"),
  ]);

/* ═════════════ HISTORY ═════════════ */

export const nationalism = ch("growth-of-nationalism", "Growth of Nationalism", "Factors behind Indian nationalism and the founding of the Indian National Congress", ["Spark of Unity", "Flag"],
  [
    ["Factors Promoting Nationalism", [
      "Economic exploitation: ruin of handicrafts, drain of wealth, heavy land revenue, famines.",
      "Western education and ideas of liberty, democracy and nationalism; English as a common language.",
      "Modern transport & communication (railways, post, telegraph) linked people across India.",
      "Press and literature: Amrita Bazar Patrika, The Hindu, Kesari, Bengalee; rediscovery of India's past.",
    ]],
    ["Socio-Religious Reform Movements", [
      "Brahmo Samaj (1828) — Raja Ram Mohan Roy; against sati, idolatry; helped abolish sati (1829).",
      "Arya Samaj (1875) — Swami Dayanand Saraswati; 'Go back to the Vedas'; Satyarth Prakash; shuddhi.",
      "Prarthana Samaj (1867), Satya Shodhak Samaj (1873, Jyotiba Phule), Ramakrishna Mission (1897, Swami Vivekananda).",
    ]],
    ["Lord Lytton's Repressive Policies & the Ilbert Bill", [
      "Vernacular Press Act (1878) and Arms Act (1878); lavish Delhi Durbar (1877) during a famine.",
      "Maximum age for ICS reduced from 21 to 19 (1876), hurting Indian candidates.",
      "Ilbert Bill (1883, Lord Ripon): allowed Indian judges to try Europeans; European protests forced its dilution — exposed racial arrogance.",
    ]],
    ["Founding of the Congress", [
      "Earlier bodies: Indian Association (1876, Surendranath Banerjee), Poona Sarvajanik Sabha, Madras Mahajan Sabha, Bombay Presidency Association.",
      "INC founded on 28 December 1885 at Bombay with A. O. Hume's help; first president W. C. Bonnerjee; 72 delegates.",
      "'Safety-valve' theory: Hume wanted an outlet for growing discontent.",
    ], undefined, "Remember 1885 — Bombay — Hume — W. C. Bonnerjee — 72 delegates."],
  ],
  [["Founder of Brahmo Samaj", "Raja Ram Mohan Roy (1828)"], ["Founder of Arya Samaj", "Swami Dayanand Saraswati (1875)"], ["Slogan of Arya Samaj", "'Go back to the Vedas'"], ["Vernacular Press Act year", "1878 (Lord Lytton)"], ["Ilbert Bill year", "1883 (Lord Ripon)"], ["INC founded", "28 Dec 1885, Bombay"], ["First INC president", "W. C. Bonnerjee"], ["Founder of Indian Association", "Surendranath Banerjee (1876)"]],
  [
    q("M", "e", "The Indian National Congress was founded in:", ["1857", "1885", "1905", "1919"], 1, "28 December 1885"),
    q("M", "e", "The first President of the INC was:", ["Dadabhai Naoroji", "W. C. Bonnerjee", "A. O. Hume", "Surendranath Banerjee"], 1, "W. C. Bonnerjee"),
    q("M", "m", "The Vernacular Press Act was passed by:", ["Lord Ripon", "Lord Lytton", "Lord Curzon", "Lord Dalhousie"], 1, "1878"),
    q("M", "m", "The Ilbert Bill proposed that:", ["Indians could join the army", "Indian judges could try Europeans", "English be the court language", "the press be free"], 1, "1883"),
    q("M", "m", "'Go back to the Vedas' was the call of:", ["Raja Ram Mohan Roy", "Swami Dayanand Saraswati", "Swami Vivekananda", "Jyotiba Phule"], 1, "Arya Samaj"),
    q("M", "e", "Raja Ram Mohan Roy founded the:", ["Arya Samaj", "Brahmo Samaj", "Prarthana Samaj", "Ramakrishna Mission"], 1, "1828"),
    q("M", "m", "The Indian Association was founded by:", ["A. O. Hume", "Surendranath Banerjee", "B. G. Tilak", "Gokhale"], 1, "1876"),
    q("C", "h", "How did railways contribute to nationalism?", ["They were cheap", "They brought people from different regions together, enabling exchange of ideas", "They helped the British only", "They stopped famines"], 1, "Unity through contact"),
    q("M", "m", "Lord Lytton reduced the maximum age for the ICS examination to:", ["21", "19", "23", "18"], 1, "From 21 to 19 in 1876"),
    q("M", "h", "The 'safety-valve' theory refers to:", ["railway engineering", "the view that Hume founded the INC to provide an outlet for Indian discontent", "the Arms Act", "press freedom"], 1, "Safety-valve theory"),
  ],
  [
    q("M", "m", "Satyarth Prakash was written by:", ["Vivekananda", "Dayanand Saraswati", "Ram Mohan Roy", "Tilak"], 1, "Arya Samaj founder"),
    q("M", "h", "The Delhi Durbar of 1877 angered Indians because:", ["it was held in Bombay", "it was lavish while a famine raged", "Indians were not invited", "it was cancelled"], 1, "Insensitivity"),
    q("M", "m", "The Ramakrishna Mission was founded by:", ["Swami Vivekananda", "Ramakrishna Paramhansa", "Dayanand Saraswati", "Annie Besant"], 0, "1897"),
    q("M", "e", "The first session of the INC was held at:", ["Calcutta", "Bombay", "Madras", "Lahore"], 1, "Gokuldas Tejpal Sanskrit College, Bombay"),
    ar("m", "The Ilbert Bill controversy promoted Indian nationalism.", "It exposed the racial arrogance of Europeans in India.", 0, "Indians realised the need to organise"),
    q("M", "m", "Satya Shodhak Samaj was founded by:", ["Jyotiba Phule", "Tilak", "Gokhale", "Ranade"], 0, "1873"),
  ]);

export const firstPhase = ch("first-phase-inm", "First Phase of the National Movement (1885–1907)", "The Early Nationalists (Moderates): leaders, methods, demands and achievements", ["Moderate Mind", "Handshake"],
  [
    ["Leaders", [
      "Dadabhai Naoroji — 'Grand Old Man of India'; Drain Theory in 'Poverty and Un-British Rule in India'; first Indian member of the British House of Commons (1892).",
      "Surendranath Banerjee — founder of the Indian Association; 'Rashtraguru'; edited The Bengalee.",
      "Gopal Krishna Gokhale — founded Servants of India Society (1905); political guru of Gandhiji.",
    ]],
    ["Methods — 'Prayer, Petition, Protest'", [
      "Faith in British sense of justice; constitutional and peaceful methods.",
      "Resolutions, petitions, memoranda, speeches, delegations to England.",
      "Aim: reforms within the British Empire, gradually.",
    ]],
    ["Demands & Achievements", [
      "Expansion of legislative councils with elected Indians; simultaneous ICS exams in India and England; reduction of military expenditure; freedom of speech and press; reduction of land revenue.",
      "Achievements: Indian Councils Act 1892; exposed economic exploitation (Drain Theory); created political awareness and a national platform.",
    ], undefined, "Criticism: limited mass base and over-reliance on British goodwill — led to the rise of the Assertive Nationalists."],
  ],
  [["'Grand Old Man of India'", "Dadabhai Naoroji"], ["Book on the Drain Theory", "Poverty and Un-British Rule in India"], ["Servants of India Society", "G. K. Gokhale, 1905"], ["Gandhiji's political guru", "Gopal Krishna Gokhale"], ["Moderates' methods", "Prayer, petition, protest — constitutional"], ["Achievement: Act of 1892", "Indian Councils Act, 1892"], ["Editor of The Bengalee", "Surendranath Banerjee"], ["First Indian in House of Commons", "Dadabhai Naoroji (1892)"]],
  [
    q("M", "e", "Who propounded the Drain Theory?", ["Gokhale", "Dadabhai Naoroji", "Tilak", "Bipin Chandra Pal"], 1, "Poverty and Un-British Rule in India"),
    q("M", "m", "The Servants of India Society was founded by:", ["Gokhale", "Tilak", "Naoroji", "Ranade"], 0, "1905"),
    q("M", "m", "The Early Nationalists believed in:", ["armed revolution", "constitutional methods and British justice", "boycott", "terrorism"], 1, "Moderate methods"),
    q("M", "m", "Which was a demand of the Moderates?", ["Complete independence", "Simultaneous ICS exams in India and England", "Boycott of British goods", "Partition of Bengal"], 1, "Indianisation of services"),
    q("M", "e", "Who was called the 'Grand Old Man of India'?", ["Dadabhai Naoroji", "A. O. Hume", "W. C. Bonnerjee", "Pherozeshah Mehta"], 0, "Naoroji"),
    q("M", "m", "The Indian Councils Act was passed in:", ["1861", "1892", "1909", "1919"], 1, "Moderates' achievement"),
    q("M", "m", "Who was Gandhiji's political guru?", ["Tilak", "Gokhale", "Naoroji", "Banerjee"], 1, "Gokhale"),
    q("C", "h", "Why are the Moderates' methods called 'mendicant politics' by critics?", ["They begged for reforms through petitions", "They used weapons", "They boycotted goods", "They formed parties abroad"], 0, "Prayer & petition"),
    q("M", "m", "Surendranath Banerjee was known as:", ["Lokmanya", "Rashtraguru", "Punjab Kesari", "Deshbandhu"], 1, "Rashtraguru"),
    q("M", "h", "The Drain Theory explained:", ["drainage of rivers", "the transfer of India's wealth to Britain", "water management", "drainage of Bengal"], 1, "Economic exploitation"),
  ],
  [
    q("M", "m", "Dadabhai Naoroji became a member of the British House of Commons in:", ["1885", "1892", "1905", "1919"], 1, "Elected from Finsbury Central"),
    q("M", "h", "Which was a limitation of the Early Nationalists?", ["Mass base among peasants", "Narrow social base, mainly educated middle class", "Use of violence", "Demand for Purna Swaraj"], 1, "Limited reach"),
    ar("m", "The Early Nationalists are credited with creating political awakening.", "They exposed the economic exploitation of India by the British.", 0, "Drain Theory etc."),
    q("M", "e", "Moderates wanted reforms:", ["outside the British Empire", "within the British Empire", "through war", "through the League"], 1, "Self-government within the empire"),
    q("M", "m", "Which Moderate demand concerned the economy?", ["Freedom of press", "Reduction of land revenue and military expenditure", "Separate electorates", "Partition"], 1, "Economic demand"),
    q("M", "m", "Gokhale's Servants of India Society aimed to:", ["train national missionaries for the service of India", "form an army", "trade with Britain", "build temples"], 0, "Selfless service"),
  ]);

export const secondPhase = ch("second-phase-inm", "Second Phase (1905–1916): Assertives, Partition & the League", "Lal-Bal-Pal, Partition of Bengal, Swadeshi, Surat Split, Muslim League, Lucknow Pact, Home Rule", ["Swadeshi Spirit", "Flame"],
  [
    ["The Assertive (Radical) Nationalists", [
      "Bal Gangadhar Tilak ('Lokmanya'): 'Swaraj is my birthright and I shall have it'; papers Kesari & Mahratta; Ganapati and Shivaji festivals.",
      "Lala Lajpat Rai ('Punjab Kesari'); Bipin Chandra Pal (New India) — together 'Lal-Bal-Pal'.",
      "Causes of rise: failure of Moderates, Curzon's policies, famine/plague mismanagement (1896–97), Japan's victory over Russia (1905), Ethiopia's defeat of Italy (1896).",
      "Methods: Swadeshi, boycott, national education, passive resistance; goal of Swaraj.",
    ]],
    ["Partition of Bengal (1905)", [
      "Announced by Lord Curzon, effective 16 October 1905 — 'administrative convenience', real motive 'divide and rule'.",
      "Day of mourning; Rakhi Bandhan; Swadeshi and Boycott movement; national schools and swadeshi industries.",
      "Partition annulled in 1911 (Delhi Durbar of George V); capital shifted from Calcutta to Delhi.",
    ]],
    ["Muslim League & Surat Split", [
      "All-India Muslim League founded on 30 December 1906 at Dacca; Aga Khan first president; Nawab Salimullah a key founder. Aims: loyalty to British, protect Muslim political rights.",
      "Surat Split (1907): Congress divided between Moderates and Assertives.",
      "Morley–Minto Reforms (1909) introduced separate electorates for Muslims.",
    ]],
    ["Reunion — 1916", [
      "Lucknow Pact (1916): Congress and the League agreed on joint demands; Moderates and Assertives also reunited at Lucknow.",
      "Home Rule Leagues (1916): Tilak (April, Belgaum) and Annie Besant (September, Madras) — demanded self-government within the Empire.",
    ], undefined, "Curzon's other unpopular acts: Calcutta Corporation Act (1899), Indian Universities Act (1904)."],
  ],
  [["Lal-Bal-Pal", "Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal"], ["'Swaraj is my birthright'", "B. G. Tilak"], ["Partition of Bengal date", "16 October 1905 (Lord Curzon)"], ["Partition annulled", "1911"], ["Muslim League founded", "30 Dec 1906, Dacca"], ["First president of the Muslim League", "Aga Khan"], ["Surat Split", "1907"], ["Lucknow Pact", "1916, Congress–League unity"]],
  [
    q("M", "e", "'Swaraj is my birthright and I shall have it' — said by:", ["Gokhale", "Tilak", "Gandhi", "Bose"], 1, "Lokmanya Tilak"),
    q("M", "e", "The Partition of Bengal was carried out by:", ["Lord Ripon", "Lord Curzon", "Lord Minto", "Lord Lytton"], 1, "1905"),
    q("M", "m", "The Partition of Bengal came into effect on:", ["15 August 1905", "16 October 1905", "1 January 1906", "26 January 1906"], 1, "Observed as a day of mourning"),
    q("M", "m", "The Muslim League was founded in 1906 at:", ["Lucknow", "Dacca", "Aligarh", "Lahore"], 1, "Dacca"),
    q("M", "m", "The Surat Split took place in:", ["1905", "1906", "1907", "1916"], 2, "Moderates vs Assertives"),
    q("M", "m", "Separate electorates for Muslims were introduced by:", ["Act of 1892", "Morley–Minto Reforms 1909", "Government of India Act 1935", "Lucknow Pact"], 1, "1909"),
    q("M", "m", "The Partition of Bengal was annulled in:", ["1909", "1911", "1916", "1919"], 1, "Delhi Durbar"),
    q("M", "h", "Which international event inspired the Assertive Nationalists?", ["American Civil War", "Japan's victory over Russia in 1905", "French Revolution", "Fall of Constantinople"], 1, "An Asian nation defeated a European power"),
    q("M", "m", "The Lucknow Pact (1916) was between:", ["Congress and the British", "Congress and the Muslim League", "Moderates and the British", "Tilak and Gandhi"], 1, "Hindu–Muslim unity"),
    q("C", "h", "The real motive behind the Partition of Bengal was:", ["administrative ease", "to divide and weaken nationalism in Bengal", "to develop Assam", "to reduce taxes"], 1, "Divide and rule"),
  ],
  [
    q("M", "m", "Who started the Home Rule League in Madras in 1916?", ["Tilak", "Annie Besant", "Gokhale", "Lajpat Rai"], 1, "September 1916"),
    q("M", "e", "Lala Lajpat Rai was known as:", ["Lokmanya", "Punjab Kesari", "Deshbandhu", "Netaji"], 1, "Lion of Punjab"),
    q("M", "h", "Which was NOT a method of the Assertive Nationalists?", ["Swadeshi", "Boycott", "Prayers and petitions", "National education"], 2, "That was the Moderates' method"),
    q("M", "m", "Tilak's newspapers were:", ["The Bengalee and The Hindu", "Kesari and Mahratta", "Young India and Harijan", "New India and Commonweal"], 1, "Kesari (Marathi), Mahratta (English)"),
    ar("h", "The Swadeshi movement boosted Indian industries.", "It encouraged the use of Indian goods and boycott of British goods.", 0, "Demand for Indian products rose"),
    q("M", "m", "The first president of the Muslim League was:", ["Jinnah", "Aga Khan", "Salimullah", "Syed Ahmad Khan"], 1, "Aga Khan III"),
  ]);

export const gandhiEra = ch("gandhian-era", "Mahatma Gandhi & the National Movement", "Satyagraha, Non-Cooperation, Civil Disobedience and Quit India", ["Satyagrahi", "Hand"],
  [
    ["Early Satyagrahas & Background", [
      "Gandhiji returned from South Africa in 1915. Champaran (1917, indigo), Kheda (1918, revenue), Ahmedabad mill strike (1918).",
      "Rowlatt Act (1919): detention without trial; Jallianwala Bagh massacre, Amritsar, 13 April 1919 (General Dyer).",
      "Khilafat Movement led by the Ali brothers joined hands with Congress.",
    ]],
    ["Non-Cooperation Movement (1920–22)", [
      "Approved at Calcutta (special session, Sept 1920) and Nagpur (Dec 1920).",
      "Boycott of government schools, courts, councils, titles and foreign cloth; promotion of khadi and national schools.",
      "Withdrawn after violence at Chauri Chaura (UP) on 5 February 1922.",
    ]],
    ["Civil Disobedience Movement (1930–34)", [
      "Simon Commission (1927) had no Indian member — 'Simon Go Back'.",
      "Lahore Session (1929, Nehru presiding): Purna Swaraj; 26 January 1930 celebrated as Independence Day.",
      "Dandi March: 12 March – 6 April 1930, Sabarmati Ashram to Dandi with 78 followers; salt law broken.",
      "Gandhi–Irwin Pact (March 1931); Gandhiji attended the Second Round Table Conference (1931).",
    ]],
    ["Quit India Movement (1942)", [
      "After the failure of the Cripps Mission (1942), the Quit India resolution was passed on 8 August 1942 at Bombay (Gowalia Tank).",
      "Slogan 'Do or Die'. Leaders arrested at once; movement became spontaneous; parallel governments in places like Satara, Ballia, Tamluk.",
    ], undefined, "Sequence to remember: NCM 1920 → CDM 1930 → QIM 1942."],
  ],
  [["Gandhiji's first satyagraha in India", "Champaran, 1917 (indigo)"], ["Jallianwala Bagh date", "13 April 1919, Amritsar"], ["Why was NCM withdrawn?", "Chauri Chaura violence, Feb 1922"], ["Purna Swaraj resolution", "Lahore Session, 1929"], ["Dandi March began", "12 March 1930, Sabarmati Ashram"], ["Gandhi–Irwin Pact", "March 1931"], ["Quit India resolution date", "8 August 1942"], ["Slogan of Quit India", "'Do or Die'"]],
  [
    q("M", "e", "Gandhiji's first satyagraha in India was at:", ["Kheda", "Champaran", "Dandi", "Bardoli"], 1, "1917, for indigo farmers"),
    q("M", "e", "The Jallianwala Bagh massacre took place in:", ["1917", "1919", "1922", "1930"], 1, "13 April 1919"),
    q("M", "m", "The Non-Cooperation Movement was withdrawn because of:", ["Jallianwala Bagh", "the Chauri Chaura incident", "the Simon Commission", "Gandhiji's arrest"], 1, "Violence at Chauri Chaura"),
    q("M", "m", "The Simon Commission was boycotted because:", ["it was too large", "it had no Indian member", "it came late", "it supported Indians"], 1, "All-white commission"),
    q("M", "m", "Purna Swaraj was declared at the Congress session of:", ["Lahore 1929", "Calcutta 1920", "Nagpur 1920", "Haripura 1938"], 0, "Nehru presided"),
    q("M", "e", "The Dandi March was undertaken to break the:", ["forest law", "salt law", "press law", "arms law"], 1, "Salt Satyagraha"),
    q("M", "m", "The Quit India resolution was passed on:", ["26 January 1930", "8 August 1942", "15 August 1947", "13 April 1919"], 1, "Gowalia Tank, Bombay"),
    q("M", "m", "The Rowlatt Act allowed:", ["free press", "detention without trial", "Indian judges", "elections"], 1, "'Black Act'"),
    q("C", "h", "Which was a programme of the Non-Cooperation Movement?", ["Breaking salt laws", "Boycott of government schools, courts and foreign cloth", "Forming the INA", "Joining the Cripps Mission"], 1, "NCM boycotts"),
    q("M", "m", "The Gandhi–Irwin Pact led Gandhiji to attend the:", ["First Round Table Conference", "Second Round Table Conference", "Cabinet Mission", "Simla Conference"], 1, "1931"),
  ],
  [
    q("M", "h", "How many followers accompanied Gandhiji on the Dandi March?", ["38", "78", "108", "200"], 1, "78 volunteers"),
    q("M", "m", "The Khilafat Movement was led by:", ["Nehru brothers", "Ali brothers", "Bose brothers", "Patel brothers"], 1, "Muhammad Ali and Shaukat Ali"),
    q("M", "m", "The Quit India Movement followed the failure of the:", ["Simon Commission", "Cripps Mission", "Cabinet Mission", "Round Table Conference"], 1, "Cripps Mission, 1942"),
    ar("h", "The Quit India Movement became a leaderless, spontaneous mass movement.", "All major Congress leaders were arrested immediately after the resolution was passed.", 0, "People took charge"),
    q("M", "e", "Who ordered the firing at Jallianwala Bagh?", ["Lord Irwin", "General Dyer", "Lord Curzon", "Lord Mountbatten"], 1, "Brig.-Gen. Reginald Dyer"),
    q("M", "m", "26 January 1930 was celebrated as:", ["Republic Day", "Independence Day (Purna Swaraj Day)", "Salt Day", "Martyrs' Day"], 1, "Later chosen for Republic Day"),
  ]);

export const forwardBloc = ch("forward-bloc-ina", "Forward Bloc & the INA", "Subhas Chandra Bose, the Forward Bloc, the INA and the Red Fort trials", ["Netaji's Soldier", "Shield"],
  [
    ["Subhas Chandra Bose & the Forward Bloc", [
      "Bose was Congress President at Haripura (1938) and re-elected at Tripuri (1939), defeating Gandhiji's candidate Pattabhi Sitaramayya.",
      "Differences with Gandhiji led him to resign and form the Forward Bloc (May 1939) within the Congress.",
      "Objectives: uncompromising struggle for complete independence; radical, socialist programme; unite leftist elements.",
    ]],
    ["Escape & the INA", [
      "Escaped house arrest in Calcutta in January 1941; went to Germany, then to South-East Asia (1943).",
      "The INA was first formed by Captain Mohan Singh (1942) from Indian POWs; Rash Behari Bose led the Indian Independence League.",
      "Bose took command in July 1943; set up the Provisional Government of Free India at Singapore on 21 October 1943.",
      "Slogans: 'Dilli Chalo', 'Jai Hind', 'Give me blood and I will give you freedom'.",
    ]],
    ["INA in Action & the Trials", [
      "Brigades named after Gandhi, Nehru, Azad and Subhas; women's Rani of Jhansi Regiment under Captain Lakshmi Swaminathan.",
      "Andaman & Nicobar renamed Shaheed and Swaraj Islands; INA reached Kohima/Imphal; tricolour hoisted at Moirang (Manipur) in 1944.",
      "After Japan's defeat, INA officers Shah Nawaz Khan, Prem Sahgal and Gurbaksh Singh Dhillon were tried at the Red Fort (1945), defended by Bhulabhai Desai and Nehru — nationwide protests followed.",
    ], undefined, "The INA trials united Indians and shook the loyalty of the Indian armed forces."],
  ],
  [["Forward Bloc founded", "1939, by Subhas Chandra Bose"], ["Bose defeated whom at Tripuri?", "Pattabhi Sitaramayya"], ["Who first formed the INA?", "Captain Mohan Singh"], ["Provisional Government of Free India", "21 Oct 1943, Singapore"], ["INA women's regiment", "Rani of Jhansi Regiment — Capt. Lakshmi Swaminathan"], ["'Dilli Chalo' slogan", "Subhas Chandra Bose"], ["INA trial venue", "Red Fort, Delhi (1945)"], ["Andaman renamed", "Shaheed Island; Nicobar — Swaraj Island"]],
  [
    q("M", "e", "The Forward Bloc was founded by:", ["Nehru", "Subhas Chandra Bose", "Tilak", "Bhagat Singh"], 1, "1939"),
    q("M", "m", "In 1939 at Tripuri, Bose defeated:", ["Nehru", "Pattabhi Sitaramayya", "Patel", "Rajendra Prasad"], 1, "Gandhiji's candidate"),
    q("M", "m", "The INA was originally organised by:", ["Bose", "Captain Mohan Singh", "Rash Behari Bose alone", "Shah Nawaz Khan"], 1, "1942, with POWs"),
    q("M", "m", "The Provisional Government of Free India was set up at:", ["Tokyo", "Singapore", "Rangoon", "Berlin"], 1, "21 October 1943"),
    q("M", "e", "'Give me blood and I will give you freedom' was said by:", ["Gandhi", "Bose", "Bhagat Singh", "Tilak"], 1, "Netaji"),
    q("M", "m", "The Rani of Jhansi Regiment was led by:", ["Sarojini Naidu", "Captain Lakshmi Swaminathan", "Annie Besant", "Aruna Asaf Ali"], 1, "Women's regiment"),
    q("M", "m", "The INA trials were held at:", ["Lahore", "the Red Fort, Delhi", "Calcutta", "Singapore"], 1, "1945"),
    q("M", "h", "Which INA officers were tried at the Red Fort?", ["Patel, Nehru, Azad", "Shah Nawaz Khan, Prem Sahgal, Gurbaksh Singh Dhillon", "Mohan Singh, Rash Behari, Bose", "Bhagat Singh, Rajguru, Sukhdev"], 1, "Hindu, Muslim and Sikh officers"),
    q("C", "h", "A major impact of the INA trials was:", ["Indians lost interest", "growing nationalism and unrest within the Indian armed forces", "Bose became PM", "Britain stayed longer"], 1, "Impact"),
    q("M", "m", "Andaman and Nicobar were renamed by Bose as:", ["Azad and Hind", "Shaheed and Swaraj", "Netaji and Jai", "Bharat and Mata"], 1, "Shaheed & Swaraj"),
  ],
  [
    q("M", "m", "Bose escaped from house arrest in:", ["1939", "1941", "1943", "1945"], 1, "January 1941"),
    q("M", "e", "'Dilli Chalo' was the war cry of the:", ["Indian Navy", "INA", "Congress", "Muslim League"], 1, "INA"),
    q("M", "m", "The INA hoisted the tricolour on Indian soil at:", ["Moirang, Manipur", "Delhi", "Kolkata", "Chennai"], 0, "April 1944"),
    q("M", "h", "Who led the Indian Independence League before Bose?", ["Mohan Singh", "Rash Behari Bose", "Lakshmi Sahgal", "Bhulabhai Desai"], 1, "Rash Behari Bose"),
    q("M", "m", "Who defended the INA officers at the trials?", ["Jinnah alone", "Bhulabhai Desai, Nehru and others", "Gandhi", "Lord Wavell"], 1, "Defence committee"),
    q("M", "e", "Bose was Congress President at Haripura in:", ["1936", "1938", "1940", "1942"], 1, "1938"),
  ]);

export const independence = ch("independence-partition", "Independence & Partition of India", "Cabinet Mission, Direct Action, Mountbatten Plan and the Indian Independence Act", ["Midnight's Witness", "Flag"],
  [
    ["Cabinet Mission (1946)", [
      "Members: Pethick-Lawrence, Stafford Cripps, A. V. Alexander.",
      "Rejected the demand for a separate Pakistan; proposed a Union of India with provinces in three groups (A, B, C).",
      "Provided for a Constituent Assembly and an Interim Government.",
    ]],
    ["Communal Tension", [
      "Muslim League observed Direct Action Day on 16 August 1946 — riots in Calcutta and elsewhere.",
      "League joined the Interim Government but obstructed its working.",
      "Attlee's announcement (20 Feb 1947): Britain would leave India by June 1948.",
    ]],
    ["Mountbatten Plan & Independence", [
      "Mountbatten Plan (3 June 1947): partition into India and Pakistan; Punjab and Bengal to be partitioned; Boundary Commission under Radcliffe.",
      "Indian Independence Act (July 1947): two dominions from 15 August 1947; princely states free to join either; British paramountcy lapsed.",
      "Congress accepted partition to end communal violence, because of the League's obstruction and to ensure a strong central government quickly.",
    ], undefined, "Lord Mountbatten became the first Governor-General of free India; C. Rajagopalachari the first (and last) Indian Governor-General."],
  ],
  [["Cabinet Mission members", "Pethick-Lawrence, Cripps, A. V. Alexander"], ["Direct Action Day", "16 August 1946"], ["Attlee's announcement", "20 February 1947"], ["Mountbatten Plan date", "3 June 1947"], ["Boundary Commission chairman", "Sir Cyril Radcliffe"], ["Independence Act passed", "July 1947"], ["First Governor-General of free India", "Lord Mountbatten"], ["Last Governor-General", "C. Rajagopalachari"]],
  [
    q("M", "e", "The Cabinet Mission came to India in:", ["1942", "1945", "1946", "1947"], 2, "March 1946"),
    q("M", "m", "Which was a member of the Cabinet Mission?", ["Lord Wavell", "Stafford Cripps", "Lord Irwin", "Lord Linlithgow"], 1, "Cripps, Pethick-Lawrence, Alexander"),
    q("M", "m", "Direct Action Day was observed by the Muslim League on:", ["15 August 1947", "16 August 1946", "3 June 1947", "20 February 1947"], 1, "Led to riots"),
    q("M", "m", "The Mountbatten Plan was announced on:", ["3 June 1947", "15 August 1947", "26 January 1950", "20 February 1947"], 0, "Partition plan"),
    q("M", "m", "The Boundary Commission was headed by:", ["Mountbatten", "Cyril Radcliffe", "Attlee", "Cripps"], 1, "Radcliffe Line"),
    q("M", "e", "India became independent on:", ["26 January 1947", "15 August 1947", "26 January 1950", "3 June 1947"], 1, "Midnight, 14–15 August 1947"),
    q("M", "h", "Under the Indian Independence Act, princely states could:", ["only join India", "join India or Pakistan or remain independent", "only join Pakistan", "become British colonies"], 1, "Paramountcy lapsed"),
    q("M", "m", "The Cabinet Mission Plan proposed:", ["immediate partition", "a Union of India with groups of provinces and a Constituent Assembly", "Dominion status for Bengal only", "rule by the Viceroy"], 1, "Rejected Pakistan"),
    q("C", "h", "Why did the Congress accept partition?", ["It wanted Pakistan", "To end communal riots and the deadlock caused by the League", "The British forced only Congress", "Gandhiji demanded it"], 1, "Practical necessity"),
    q("M", "m", "Who announced in February 1947 that the British would leave India by June 1948?", ["Churchill", "Attlee", "Mountbatten", "Wavell"], 1, "British PM Clement Attlee"),
  ],
  [
    q("M", "e", "The first Governor-General of independent India was:", ["C. Rajagopalachari", "Lord Mountbatten", "Nehru", "Rajendra Prasad"], 1, "Mountbatten"),
    q("M", "m", "The last Governor-General of India was:", ["Mountbatten", "C. Rajagopalachari", "Patel", "Wavell"], 1, "Rajaji"),
    q("M", "h", "Which provinces were divided under the Mountbatten Plan?", ["Bombay and Madras", "Punjab and Bengal", "UP and Bihar", "Assam and Orissa"], 1, "Plus Sylhet referendum"),
    ar("m", "The Interim Government failed to work smoothly.", "The Muslim League ministers obstructed its functioning.", 0, "League's non-cooperation"),
    q("M", "m", "The Indian Independence Act received royal assent in:", ["June 1947", "July 1947", "August 1947", "January 1948"], 1, "18 July 1947"),
    q("M", "e", "Pakistan came into being as a:", ["republic in 1947", "dominion in August 1947", "colony", "kingdom"], 1, "Dominion"),
  ]);

export const dictatorships = ch("rise-of-dictatorships", "Rise of Dictatorships", "Fascism in Italy, Nazism in Germany — causes, ideology and aggression", ["Tyranny Toppler", "Castle"],
  [
    ["Fascism in Italy", [
      "Benito Mussolini founded the Fascist Party (1919); followers wore black shirts.",
      "Causes: dissatisfaction with Versailles (Italy denied promised territories), economic crisis, fear of communism, weak governments.",
      "March on Rome (October 1922): the King invited Mussolini to form the government.",
      "Ideology: glorification of the state and war, one-party rule, extreme nationalism. Invaded Abyssinia (Ethiopia) in 1935.",
    ]],
    ["Nazism in Germany", [
      "Adolf Hitler led the National Socialist German Workers' (Nazi) Party; wrote Mein Kampf.",
      "Causes: humiliating Treaty of Versailles, weak Weimar Republic, Great Depression (1929), fear of communism, Hitler's oratory and propaganda.",
      "Became Chancellor in January 1933 and Führer in 1934; Gestapo (secret police); persecution of Jews.",
    ]],
    ["Aggressive Foreign Policy", [
      "Germany left the League of Nations (1933); rearmament; remilitarised the Rhineland (1936).",
      "Rome–Berlin Axis (1936); Anti-Comintern Pact (Germany–Japan 1936, Italy 1937).",
      "Anschluss with Austria (1938); Munich Pact (1938) gave Sudetenland to Germany — height of appeasement; rest of Czechoslovakia seized in March 1939.",
    ], undefined, "Common features of fascism and Nazism: totalitarianism, anti-communism, extreme nationalism, militarism, one-party rule."],
  ],
  [["Founder of Fascism", "Benito Mussolini"], ["March on Rome", "October 1922"], ["Hitler's book", "Mein Kampf"], ["Hitler became Chancellor", "January 1933"], ["Nazi secret police", "Gestapo"], ["Rome–Berlin Axis", "1936"], ["Munich Pact", "September 1938 — Sudetenland to Germany"], ["Italy invaded", "Abyssinia (Ethiopia), 1935"]],
  [
    q("M", "e", "Fascism arose in:", ["Germany", "Italy", "Japan", "Spain"], 1, "Mussolini's Italy"),
    q("M", "e", "Mein Kampf was written by:", ["Mussolini", "Hitler", "Stalin", "Franco"], 1, "Hitler"),
    q("M", "m", "The March on Rome took place in:", ["1919", "1922", "1933", "1936"], 1, "October 1922"),
    q("M", "m", "Hitler became Chancellor of Germany in:", ["1929", "1933", "1936", "1939"], 1, "January 1933"),
    q("M", "m", "Which factor helped Hitler rise to power?", ["Prosperity of Germany", "The Great Depression and resentment against Versailles", "Support from France", "A strong Weimar Republic"], 1, "Economic crisis"),
    q("M", "m", "Italy invaded Abyssinia in:", ["1922", "1935", "1938", "1940"], 1, "1935"),
    q("M", "h", "The Munich Pact (1938) allowed Germany to occupy:", ["Poland", "the Sudetenland", "Austria", "the Rhineland"], 1, "Appeasement"),
    q("M", "m", "The Rome–Berlin Axis was formed in:", ["1933", "1936", "1939", "1941"], 1, "Italy–Germany"),
    q("C", "h", "Which is a common feature of fascism and Nazism?", ["Multi-party democracy", "Totalitarian one-party rule and extreme nationalism", "Pacifism", "Communism"], 1, "Shared ideology"),
    q("M", "m", "The Nazi secret police was called the:", ["KGB", "Gestapo", "Black Shirts", "SA"], 1, "Gestapo"),
  ],
  [
    q("M", "m", "The union of Germany and Austria in 1938 is called:", ["Blitzkrieg", "Anschluss", "Lebensraum", "Putsch"], 1, "Anschluss"),
    q("M", "h", "Germany remilitarised the Rhineland in:", ["1933", "1936", "1938", "1939"], 1, "Violating Versailles"),
    q("M", "e", "Mussolini's followers were called:", ["Brown Shirts", "Black Shirts", "Red Shirts", "Green Shirts"], 1, "Black Shirts"),
    ar("h", "The policy of appeasement encouraged Hitler's aggression.", "Britain and France gave in to Hitler's demands to avoid war.", 0, "Munich Pact"),
    q("M", "m", "Germany withdrew from the League of Nations in:", ["1926", "1933", "1937", "1939"], 1, "1933"),
    q("M", "m", "The Anti-Comintern Pact was directed against:", ["Fascism", "Communism / the USSR", "Britain", "USA"], 1, "Comintern = Communist International"),
  ]);

export const ww2 = ch("second-world-war", "The Second World War", "Causes, course, the atomic bombs and consequences of WWII", ["Allied Victor", "Plane"],
  [
    ["Causes", [
      "Harsh Treaty of Versailles and German resentment; failure of the League of Nations.",
      "Rise of dictatorships and aggressive nationalism; policy of appeasement (Chamberlain).",
      "Formation of the Axis; German–Soviet Non-Aggression Pact (August 1939).",
      "Immediate cause: Germany invaded Poland on 1 September 1939; Britain and France declared war on 3 September.",
    ]],
    ["Course (Key Events)", [
      "Germany invaded the USSR in June 1941 (Operation Barbarossa).",
      "Japan attacked Pearl Harbor on 7 December 1941 — USA entered the war.",
      "Germany surrendered in May 1945. Atomic bombs on Hiroshima (6 August 1945) and Nagasaki (9 August 1945); Japan surrendered (formal surrender 2 September 1945).",
    ]],
    ["Consequences", [
      "Massive loss of life and property; the Holocaust.",
      "Formation of the United Nations (24 October 1945).",
      "USA and USSR emerged as superpowers → Cold War; Germany divided.",
      "Weakening of colonial powers → decolonisation in Asia and Africa (including India's independence).",
    ], undefined, "Allies: Britain, France, USSR, USA, China. Axis: Germany, Italy, Japan."],
  ],
  [["WWII began", "1 September 1939 — Germany invades Poland"], ["Pearl Harbor attack", "7 December 1941"], ["Operation Barbarossa", "German invasion of the USSR, June 1941"], ["Hiroshima bombed", "6 August 1945"], ["Nagasaki bombed", "9 August 1945"], ["UN founded", "24 October 1945"], ["Axis powers", "Germany, Italy, Japan"], ["British PM of appeasement", "Neville Chamberlain"]],
  [
    q("M", "e", "The Second World War began in:", ["1914", "1939", "1941", "1945"], 1, "September 1939"),
    q("M", "e", "The immediate cause of WWII was Germany's invasion of:", ["France", "Poland", "Russia", "Austria"], 1, "1 September 1939"),
    q("M", "m", "The USA entered the war after:", ["the fall of France", "the Japanese attack on Pearl Harbor", "the invasion of Poland", "the Munich Pact"], 1, "7 December 1941"),
    q("M", "m", "The first atomic bomb was dropped on:", ["Nagasaki", "Hiroshima", "Tokyo", "Berlin"], 1, "6 August 1945"),
    q("M", "m", "The policy of appeasement is associated with:", ["Churchill", "Chamberlain", "Roosevelt", "Stalin"], 1, "Neville Chamberlain"),
    q("M", "m", "Germany invaded the USSR in 1941 under:", ["Operation Overlord", "Operation Barbarossa", "Blitzkrieg Plan", "Operation Torch"], 1, "June 1941"),
    q("M", "m", "Which was NOT an Axis power?", ["Germany", "Italy", "Japan", "France"], 3, "France was an Ally"),
    q("C", "h", "A major consequence of WWII was:", ["Formation of the League of Nations", "Emergence of the USA and USSR as superpowers and the Cold War", "Rise of Napoleon", "Unification of Germany"], 1, "Bipolar world"),
    q("M", "m", "The German–Soviet Non-Aggression Pact was signed in:", ["1936", "August 1939", "1941", "1945"], 1, "Just before the invasion of Poland"),
    q("M", "e", "The United Nations was established in:", ["1919", "1945", "1950", "1961"], 1, "24 October 1945"),
  ],
  [
    q("M", "m", "The second atomic bomb fell on Nagasaki on:", ["6 August 1945", "9 August 1945", "15 August 1945", "2 September 1945"], 1, "9 August"),
    q("M", "h", "Britain and France declared war on Germany on:", ["1 September 1939", "3 September 1939", "7 December 1941", "8 May 1945"], 1, "Two days after Poland was invaded"),
    ar("m", "The failure of the League of Nations was a cause of WWII.", "The League could not stop aggression by Japan, Italy and Germany.", 0, "Manchuria, Abyssinia, Rhineland"),
    q("M", "m", "WWII weakened colonial powers, which led to:", ["more colonies", "decolonisation of Asia and Africa", "a stronger League", "the Industrial Revolution"], 1, "Independence movements succeeded"),
    q("M", "e", "Germany surrendered in:", ["May 1945", "August 1945", "December 1944", "June 1944"], 0, "7–8 May 1945"),
    q("M", "h", "After WWII, Germany was:", ["united and strong", "divided into zones and later two states", "given colonies", "made part of Italy"], 1, "Division of Germany"),
  ]);

export const unitedNations = ch("united-nations", "The United Nations", "Objectives, principles and the six principal organs of the UN", ["Global Citizen", "Globe"],
  [
    ["Origin & Objectives", [
      "Atlantic Charter (1941) laid the foundation; UN Charter signed at San Francisco on 26 June 1945; UN came into existence on 24 October 1945 (UN Day).",
      "Headquarters: New York. Members: 193.",
      "Objectives: maintain international peace and security; develop friendly relations among nations; achieve international cooperation on economic, social and humanitarian problems; be a centre for harmonising actions of nations.",
    ]],
    ["General Assembly & Security Council", [
      "General Assembly: all members, one vote each; important decisions by 2/3 majority; regular session every year (September). Admits members, elects non-permanent SC members, approves budget.",
      "Security Council: 15 members — 5 permanent (USA, UK, France, Russia, China) with VETO power + 10 non-permanent elected for 2 years.",
      "Decisions on substantive matters need 9 votes including all five permanent members (no veto).",
    ]],
    ["Other Organs", [
      "Economic and Social Council (ECOSOC): 54 members; coordinates economic & social work.",
      "International Court of Justice: The Hague; 15 judges, 9-year terms.",
      "Secretariat: headed by the Secretary-General, appointed by the GA on the SC's recommendation for 5 years.",
      "Trusteeship Council: suspended operations in 1994 after the last trust territory (Palau) became independent.",
    ], undefined, "Six organs: GA, SC, ECOSOC, ICJ, Secretariat, Trusteeship Council."],
  ],
  [["UN Day", "24 October"], ["UN headquarters", "New York"], ["Charter signed at", "San Francisco, 26 June 1945"], ["Permanent members of the SC", "USA, UK, France, Russia, China"], ["Non-permanent SC members' term", "2 years"], ["ICJ seat", "The Hague (Netherlands)"], ["ICJ judges", "15, for 9 years"], ["Secretary-General's term", "5 years"]],
  [
    q("M", "e", "The UN came into existence on:", ["26 June 1945", "24 October 1945", "10 December 1948", "1 January 1942"], 1, "UN Day"),
    q("M", "e", "The headquarters of the UN is in:", ["Geneva", "New York", "Paris", "The Hague"], 1, "New York"),
    q("M", "m", "How many members does the Security Council have?", ["5", "10", "15", "193"], 2, "5 permanent + 10 non-permanent"),
    q("M", "m", "Non-permanent members of the Security Council are elected for:", ["1 year", "2 years", "5 years", "9 years"], 1, "Two-year terms"),
    q("M", "m", "The 'veto' power belongs to:", ["all UN members", "the five permanent members of the Security Council", "the Secretary-General", "the ICJ"], 1, "P5"),
    q("M", "m", "The International Court of Justice is located at:", ["New York", "The Hague", "Geneva", "Vienna"], 1, "Netherlands"),
    q("M", "h", "The Secretary-General is appointed by:", ["the Security Council alone", "the General Assembly on the recommendation of the Security Council", "the ICJ", "the USA"], 1, "Process"),
    q("M", "m", "Each member state in the General Assembly has:", ["votes by population", "one vote", "five votes", "no vote"], 1, "Sovereign equality"),
    q("C", "h", "Which is the main objective of the UN?", ["Promote colonialism", "Maintain international peace and security", "Run world trade", "Elect world president"], 1, "First objective"),
    q("M", "m", "The ICJ consists of:", ["9 judges", "15 judges", "21 judges", "5 judges"], 1, "15 judges, 9-year terms"),
  ],
  [
    q("M", "m", "The Trusteeship Council suspended operations in:", ["1960", "1994", "2000", "1975"], 1, "After Palau's independence"),
    q("M", "e", "The UN Charter was signed at:", ["London", "San Francisco", "Yalta", "Paris"], 1, "26 June 1945"),
    q("M", "h", "Important decisions of the General Assembly require:", ["simple majority", "two-thirds majority of members present and voting", "unanimity", "veto approval"], 1, "Budget, membership etc."),
    q("M", "m", "Which document laid the foundation of the UN?", ["Treaty of Versailles", "Atlantic Charter", "Magna Carta", "Panchsheel"], 1, "1941"),
    q("M", "m", "ECOSOC deals with:", ["military matters", "economic and social cooperation", "court cases", "elections"], 1, "Development & welfare"),
    q("M", "e", "How many members does the UN have?", ["51", "150", "193", "200"], 2, "193"),
  ]);

export const unAgencies = ch("un-agencies", "Major Agencies of the UN", "UNICEF, WHO and UNESCO — aims and achievements", ["World Helper", "Heart"],
  [
    ["UNICEF", [
      "Set up in 1946 as the United Nations International Children's Emergency Fund; HQ New York; Nobel Peace Prize 1965.",
      "Functions: child health and nutrition, immunisation, clean water and sanitation, education (especially of girls), emergency relief, child protection.",
    ]],
    ["WHO", [
      "World Health Organisation, founded 7 April 1948 (World Health Day); HQ Geneva.",
      "Aim: attainment by all peoples of the highest possible level of health.",
      "Achievements: eradication of smallpox (declared 1980); campaigns against polio, malaria, TB, HIV/AIDS; sets international health standards; coordinates responses to pandemics.",
    ]],
    ["UNESCO", [
      "United Nations Educational, Scientific and Cultural Organisation, founded in 1945 (Constitution in force 1946); HQ Paris.",
      "Aims: promote peace through education, science and culture; literacy; protection of World Heritage Sites (e.g., Taj Mahal); freedom of the press.",
    ], undefined, "Match the HQ: UNICEF – New York, WHO – Geneva, UNESCO – Paris."],
  ],
  [["UNICEF HQ", "New York"], ["WHO HQ", "Geneva"], ["UNESCO HQ", "Paris"], ["World Health Day", "7 April"], ["Disease eradicated by WHO effort", "Smallpox (declared 1980)"], ["UNICEF Nobel Peace Prize", "1965"], ["UNESCO protects…", "World Heritage Sites"], ["UNICEF founded", "1946"]],
  [
    q("M", "e", "The headquarters of WHO is at:", ["New York", "Geneva", "Paris", "Rome"], 1, "Geneva"),
    q("M", "e", "UNESCO's headquarters is in:", ["Paris", "London", "New York", "Vienna"], 0, "Paris"),
    q("M", "m", "UNICEF was established in:", ["1945", "1946", "1948", "1950"], 1, "December 1946"),
    q("M", "m", "World Health Day is observed on:", ["5 June", "7 April", "24 October", "10 December"], 1, "WHO's founding day"),
    q("M", "m", "Which disease was eradicated worldwide through WHO's efforts?", ["Polio", "Smallpox", "Malaria", "Cholera"], 1, "Declared in 1980"),
    q("M", "m", "UNICEF mainly works for:", ["refugees' trade", "the welfare of children", "space research", "nuclear energy"], 1, "Children"),
    q("M", "m", "Protection of World Heritage Sites is a function of:", ["WHO", "UNESCO", "UNICEF", "ILO"], 1, "UNESCO"),
    q("M", "h", "UNICEF won the Nobel Peace Prize in:", ["1954", "1965", "1988", "2001"], 1, "1965"),
    q("C", "m", "A vaccination drive for children in a flood-hit village is most likely supported by:", ["UNESCO", "UNICEF", "ICJ", "Security Council"], 1, "Child health in emergencies"),
    q("M", "m", "The aim of WHO is:", ["highest possible level of health for all peoples", "world trade", "free education", "military aid"], 0, "WHO Constitution"),
  ],
  [
    q("M", "e", "UNESCO stands for United Nations ___, Scientific and Cultural Organisation.", ["Economic", "Educational", "Environmental", "Energy"], 1, "Educational"),
    q("M", "h", "The original name of UNICEF was:", ["UN Children's Fund", "United Nations International Children's Emergency Fund", "UN Health Fund", "UN Education Fund"], 1, "Name shortened in 1953"),
    q("M", "m", "Which agency promotes literacy and education worldwide?", ["WHO", "UNESCO", "IMF", "WTO"], 1, "UNESCO"),
    ar("m", "WHO plays a key role during global pandemics.", "It coordinates international health responses and sets health standards.", 0, "Its mandate"),
    q("M", "m", "The Taj Mahal is listed as a World Heritage Site by:", ["UNICEF", "UNESCO", "WHO", "UNDP"], 1, "UNESCO"),
    q("M", "e", "WHO was founded in:", ["1945", "1946", "1948", "1961"], 2, "7 April 1948"),
  ]);

export const nam = ch("non-aligned-movement", "The Non-Aligned Movement", "Meaning, founders, objectives and India's role in NAM", ["Bloc Breaker", "Bird"],
  [
    ["Meaning & Origin", [
      "Non-alignment: not joining either Cold War power bloc (US-led or Soviet-led) and judging issues on merit — NOT neutrality or isolation.",
      "Background: Bandung Conference (1955) of Asian and African countries.",
      "First NAM summit at Belgrade in 1961.",
      "Founders: Jawaharlal Nehru (India), Josip Broz Tito (Yugoslavia), Gamal Abdel Nasser (Egypt), Sukarno (Indonesia), Kwame Nkrumah (Ghana).",
    ]],
    ["Panchsheel (1954)", [
      "Mutual respect for each other's territorial integrity and sovereignty.",
      "Mutual non-aggression; mutual non-interference in internal affairs.",
      "Equality and mutual benefit; peaceful co-existence.",
    ]],
    ["Objectives & India's Role", [
      "Oppose colonialism, imperialism, racism and apartheid; promote disarmament and world peace.",
      "Strengthen the UN; demand a New International Economic Order; promote South–South cooperation.",
      "India: founding member, hosted the 7th Summit in New Delhi (1983), consistently supported decolonisation and disarmament.",
    ], undefined, "Non-alignment ≠ neutrality — NAM countries took active stands on international issues."],
  ],
  [["First NAM summit", "Belgrade, 1961"], ["Indian founder of NAM", "Jawaharlal Nehru"], ["Yugoslav founder", "Josip Broz Tito"], ["Egyptian founder", "Gamal Abdel Nasser"], ["Panchsheel signed", "1954, India–China"], ["Conference before NAM", "Bandung, 1955"], ["NAM summit hosted by India", "7th Summit, New Delhi, 1983"], ["Non-alignment means", "Not joining either power bloc; independent foreign policy"]],
  [
    q("M", "e", "The first NAM summit was held at:", ["New Delhi", "Belgrade", "Cairo", "Bandung"], 1, "1961"),
    q("M", "m", "Which leader was NOT a founder of NAM?", ["Nehru", "Tito", "Nasser", "Churchill"], 3, "Churchill led Britain"),
    q("M", "m", "Non-alignment means:", ["neutrality in all matters", "not joining either power bloc and acting independently", "isolation", "joining NATO"], 1, "Independent stand"),
    q("M", "m", "Panchsheel was signed between India and:", ["Pakistan", "China", "USSR", "USA"], 1, "1954"),
    q("M", "m", "Which is a principle of Panchsheel?", ["Military alliance", "Peaceful co-existence", "Colonial expansion", "Arms race"], 1, "Five principles"),
    q("M", "e", "Sukarno represented which country at NAM's founding?", ["Egypt", "Indonesia", "Ghana", "Yugoslavia"], 1, "Indonesia"),
    q("M", "h", "The conference of Asian–African nations that preceded NAM was held at:", ["Belgrade", "Bandung", "Colombo", "Havana"], 1, "1955"),
    q("M", "m", "India hosted the 7th NAM Summit in:", ["1961", "1983", "1991", "2003"], 1, "New Delhi"),
    q("C", "h", "Why did newly independent countries prefer non-alignment?", ["To join the Cold War", "To protect their sovereignty and focus on development", "To get colonies", "To avoid the UN"], 1, "Independence of action"),
    q("M", "m", "NAM opposed:", ["disarmament", "colonialism and apartheid", "UN", "cooperation"], 1, "Core objectives"),
  ],
  [
    q("M", "e", "Kwame Nkrumah was the leader of:", ["Ghana", "Egypt", "India", "Indonesia"], 0, "Ghana"),
    ar("h", "Non-alignment is not the same as neutrality.", "Non-aligned countries took active positions on international issues on merit.", 0, "Active, not passive"),
    q("M", "m", "Which economic demand did NAM raise?", ["Gold standard", "New International Economic Order", "Colonial trade", "Mercantilism"], 1, "NIEO"),
    q("M", "m", "The two Cold War blocs were led by:", ["UK and France", "USA and USSR", "China and Japan", "India and Pakistan"], 1, "Superpowers"),
    q("M", "e", "Tito was the leader of:", ["Yugoslavia", "Egypt", "Indonesia", "Ghana"], 0, "Yugoslavia"),
    q("M", "m", "NAM supported which UN goal strongly?", ["Arms race", "Disarmament", "Colonialism", "Apartheid"], 1, "Disarmament"),
  ]);
