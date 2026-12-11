/** Extra quiz questions for the hand-written original chapters (brings each quiz to 10). */
import { ar, q, type RawQ } from "./dsl";

export const EXTRA_QUIZ: Record<string, RawQ[]> = {
  force: [
    q("N", "m", "A force of 20 N acts at 30 cm from the pivot. Moment of force:", ["6 N m", "600 N m", "60 N m", "0.6 N m"], 0, "τ = 20 × 0.3"),
    q("M", "e", "The SI unit of moment of force is:", ["N", "N m", "N/m", "J/s"], 1, "Newton metre"),
    ar("m", "A beam balance works on the principle of moments.", "In equilibrium, anticlockwise moments equal clockwise moments.", 0, "Balancing"),
    q("C", "h", "Why is it easier to open a door by pushing at the edge farther from the hinge?", ["The door is lighter there", "The perpendicular distance is larger, giving a larger moment for the same force", "Friction is less there", "The C.G. is there"], 1, "τ = F × d"),
  ],
  "work-energy-power": [
    q("N", "m", "A 60 kg boy climbs 10 m in 20 s (g = 10). His power is:", ["300 W", "600 W", "30 W", "6000 W"], 0, "W = 6000 J; P = 6000/20"),
    q("M", "e", "The SI unit of power is:", ["joule", "watt", "newton", "horsepower"], 1, "W = J/s"),
    q("N", "h", "The kinetic energy of a body is 100 J. If its velocity is halved, KE becomes:", ["50 J", "25 J", "200 J", "400 J"], 1, "KE ∝ v²"),
    ar("m", "A body at rest can have energy.", "It can possess potential energy due to its position.", 0, "PE without motion"),
  ],
  "current-electricity": [
    q("N", "m", "A 12 V battery drives 3 A through a resistor. Its resistance:", ["4 Ω", "36 Ω", "0.25 Ω", "15 Ω"], 0, "R = V/I"),
    q("M", "e", "The SI unit of resistance is:", ["volt", "ampere", "ohm", "watt"], 2, "Ω"),
    q("N", "h", "Three 6 Ω resistors in parallel have an equivalent resistance of:", ["18 Ω", "2 Ω", "3 Ω", "6 Ω"], 1, "1/R = 3/6"),
    ar("m", "The resistance of a metallic wire increases with temperature.", "Increased vibration of ions obstructs the flow of electrons.", 0, "Metals"),
  ],
  constructors: [
    q("M", "m", "Which constructor is supplied by the compiler when none is written?", ["parameterised", "implicit default constructor", "copy constructor", "static constructor"], 1, "Only if no constructor is defined"),
    q("O", "h", "What is printed?", ["0", "5", "10", "Error"], 2, "Box(int l) uses this.l = l → 10", "class Box {\n  int l;\n  Box(int l) { this.l = l; }\n}\nBox b = new Box(10);\nSystem.out.println(b.l);"),
    q("M", "e", "A constructor has the same name as:", ["the package", "the class", "the main method", "any variable"], 1, "Rule"),
    ar("m", "A constructor can be overloaded.", "A class can have several constructors with different parameter lists.", 0, "Overloading"),
  ],
  arrays: [
    q("O", "m", "What is printed?", ["5", "4", "0", "Error"], 0, "a.length = 5", "int a[] = new int[5];\nSystem.out.println(a.length);"),
    q("O", "e", "Default value of elements in int a[] = new int[3];", ["null", "0", "1", "garbage"], 1, "Default int"),
    q("M", "h", "Worst-case number of comparisons in a linear search of 50 elements:", ["25", "50", "6", "1"], 1, "Check all"),
    ar("m", "Binary search is faster than linear search for large sorted arrays.", "It halves the search range after each comparison.", 0, "log₂ n"),
  ],
  "string-handling": [
    q("O", "m", "Value of \"HELLO\".charAt(4):", ["'L'", "'O'", "'E'", "Error"], 1, "Index 4 is the 5th character"),
    q("O", "e", "Value of \"java\".toUpperCase():", ["\"Java\"", "\"JAVA\"", "\"java\"", "\"jAVA\""], 1, "All caps"),
    q("O", "h", "Value of \"Board\".indexOf('z'):", ["0", "−1", "5", "Error"], 1, "Not found"),
    q("O", "m", "Value of \"ICSE\".endsWith(\"SE\"):", ["true", "false", "\"SE\"", "Error"], 0, "Suffix check"),
  ],
  "union-parliament": [
    q("M", "m", "The term of a member of the Rajya Sabha is:", ["5 years", "6 years", "2 years", "4 years"], 1, "1/3 retire every 2 years"),
    q("M", "e", "The Speaker of the Lok Sabha is elected by:", ["the President", "members of the Lok Sabha", "the Rajya Sabha", "the people"], 1, "From among members"),
    q("M", "h", "The quorum of the Lok Sabha is:", ["one-third of total members", "one-tenth of total members", "half of total members", "100 members"], 1, "1/10"),
    ar("m", "The Rajya Sabha can delay a Money Bill by at most 14 days.", "Money Bills can be introduced only in the Lok Sabha and the Rajya Sabha has limited power over them.", 0, "Supremacy of Lok Sabha in finance"),
  ],
  "first-war-of-independence": [
    q("M", "m", "Nana Saheb led the revolt at:", ["Lucknow", "Kanpur", "Jhansi", "Delhi"], 1, "Kanpur"),
    q("M", "e", "Mangal Pandey's act of revolt took place at:", ["Meerut", "Barrackpore", "Delhi", "Kanpur"], 1, "29 March 1857"),
    q("M", "h", "The Government of India Act, 1858 created the post of:", ["Governor-General of Bengal", "Secretary of State for India", "Chief Justice", "Prime Minister"], 1, "Member of British Cabinet"),
    ar("m", "The Doctrine of Lapse was a political cause of the revolt.", "It led to the annexation of Indian states without natural heirs.", 0, "Dalhousie's policy"),
  ],
  "first-world-war": [
    q("M", "m", "The First World War lasted from:", ["1912–1916", "1914–1918", "1917–1921", "1939–1945"], 1, "Four years"),
    q("M", "e", "Who was the German Emperor (Kaiser) during WWI?", ["Bismarck", "William II", "Hitler", "Frederick"], 1, "Kaiser Wilhelm II"),
    q("M", "h", "Which treaty ended Russia's participation in WWI?", ["Treaty of Versailles", "Treaty of Brest-Litovsk", "Treaty of Sèvres", "Treaty of London"], 1, "March 1918"),
    ar("m", "Militant nationalism was a cause of the First World War.", "Movements like Pan-Slavism and Pan-Germanism created rivalry and tension.", 0, "Nationalism"),
  ],
};
