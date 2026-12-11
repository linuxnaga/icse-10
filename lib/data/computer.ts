import type { Subject } from "../types";

export const computer: Subject = {
  id: "computer-applications",
  name: "Computer Applications",
  short: "CA",
  group: "III",
  color: "#A3E635",
  icon: "Code2",
  tagline: "Java, OOP & problem solving",
  upcoming: [
    "Revision of Class IX Syllabus",
    "Class as the Basis of all Computation",
    "User-defined Methods",
    "Library Classes (Wrapper Classes)",
    "Encapsulation & Access Specifiers",
  ],
  chapters: [
    // ───────────────────────── CONSTRUCTORS ─────────────────────────
    {
      id: "constructors",
      title: "Constructors",
      summary: "Default & parameterised constructors, overloading, the this keyword",
      badge: { id: "object-architect", name: "Object Architect", desc: "Defeated the Constructors boss", icon: "Boxes" },
      concept: [
        {
          heading: "What is a Constructor?",
          points: [
            "A member method with the SAME name as the class, used to initialise the instance variables of an object.",
            "It has NO return type — not even void.",
            "It is invoked automatically when an object is created with the new keyword.",
            "Usually declared public so objects can be created from other classes.",
          ],
          formulas: ["Student s = new Student();  // constructor call"],
        },
        {
          heading: "Types of Constructors",
          points: [
            "Non-parameterised (default) constructor: takes no arguments; initialises with fixed values.",
            "Parameterised constructor: accepts arguments to initialise variables with given values.",
            "If NO constructor is written, the compiler supplies an implicit default constructor that assigns default values.",
            "Once you write ANY constructor, the compiler no longer provides the implicit default one.",
          ],
          tip: "Defaults: int/long → 0, double → 0.0, boolean → false, char → '\\u0000', String/objects → null.",
        },
        {
          heading: "Constructor Overloading & this",
          points: [
            "A class can have multiple constructors with different parameter lists — constructor overloading (an example of polymorphism).",
            "The this keyword refers to the current object; used when parameter names shadow instance variables.",
          ],
          formulas: ["Box(int l) { this.l = l; }"],
        },
        {
          heading: "Constructor vs Method",
          points: [
            "Name: constructor = class name; method = any valid identifier.",
            "Return type: constructor has none; a method must have one (or void).",
            "Call: constructor runs automatically on object creation; a method is called explicitly.",
          ],
        },
      ],
      flashcards: [
        { front: "Return type of a constructor", back: "None — not even void." },
        { front: "When is a constructor invoked?", back: "Automatically, when an object is created using new." },
        { front: "Default value of a String instance variable", back: "null" },
        { front: "Default value of a boolean instance variable", back: "false" },
        { front: "What is constructor overloading?", back: "Multiple constructors in a class with different parameter lists." },
        { front: "Purpose of the this keyword", back: "Refers to the current object — resolves name clash between instance variables and parameters." },
        { front: "When does the compiler supply a default constructor?", back: "Only when the class defines no constructor at all." },
        { front: "Which OOP principle does constructor overloading show?", back: "Polymorphism" },
      ],
      quiz: [
        {
          id: "ca-c-q1", type: "MCQ", d: "easy",
          q: "Which of the following is a valid constructor header for class Student?",
          o: ["void Student()", "public Student(int r)", "public int Student()", "Student void()"], a: 1,
          e: ["A constructor has the same name as the class.", "It has no return type (not even void).", "Only 'public Student(int r)' satisfies both."],
        },
        {
          id: "ca-c-q2", type: "MCQ", d: "easy",
          q: "A constructor is called:",
          o: ["Explicitly with the dot operator", "Automatically when an object is created", "Only from main()", "When the program ends"], a: 1,
          e: ["Writing new ClassName(...) creates the object and invokes the matching constructor automatically."],
        },
        {
          id: "ca-c-q3", type: "Output", d: "medium",
          q: "What is the output?",
          code: "class Pt {\n  int x;\n  Pt() { x = 5; }\n  Pt(int a) { x = a * 2; }\n}\n// in main:\nPt p = new Pt(4);\nSystem.out.println(p.x);",
          o: ["5", "4", "8", "0"], a: 2,
          e: ["new Pt(4) matches the parameterised constructor Pt(int a).", "x = a × 2 = 4 × 2 = 8.", "Output: 8."],
        },
        {
          id: "ca-c-q4", type: "Competency", d: "medium",
          q: "A class Book defines only Book(String t). A student writes Book b = new Book(); What happens?",
          o: ["Creates a Book with t = null", "Compilation error — no matching constructor", "Runtime NullPointerException", "Calls the implicit default constructor"], a: 1,
          e: ["The compiler adds an implicit default constructor ONLY if no constructor exists.", "Book(String) exists, so no Book() is provided.", "new Book() has no match ⇒ compile-time error."],
        },
        {
          id: "ca-c-q5", type: "MCQ", d: "medium",
          q: "Having more than one constructor with different parameter lists in a class is called:",
          o: ["Constructor overriding", "Constructor overloading", "Encapsulation", "Inheritance"], a: 1,
          e: ["Same name, different signature, same class ⇒ overloading.", "It is an example of compile-time polymorphism."],
        },
        {
          id: "ca-c-q6", type: "Output", d: "medium",
          q: "What is printed?",
          code: "class Acc {\n  double bal;\n  boolean active;\n}\nAcc a = new Acc();\nSystem.out.println(a.bal + \" \" + a.active);",
          o: ["0 false", "0.0 false", "null null", "0.0 true"], a: 1,
          e: ["No constructor written ⇒ implicit default constructor assigns default values.", "double → 0.0, boolean → false.", "Output: 0.0 false."],
        },
      ],
      boss: [
        {
          id: "ca-c-b1", type: "Output", d: "hard",
          q: "What is the output?",
          code: "class Box {\n  int l;\n  Box(int l) { l = l; }\n}\nBox b = new Box(7);\nSystem.out.println(b.l);",
          o: ["7", "0", "Compile error", "null"], a: 1,
          e: ["Inside the constructor, 'l' refers to the parameter (it shadows the field).", "l = l just assigns the parameter to itself — the field stays at default 0.", "Fix: this.l = l;"],
        },
        {
          id: "ca-c-b2", type: "MCQ", d: "easy",
          q: "Which keyword is used to create an object (and invoke a constructor)?",
          o: ["this", "new", "class", "static"], a: 1,
          e: ["new allocates memory for the object and calls the constructor."],
        },
        {
          id: "ca-c-b3", type: "MCQ", d: "medium",
          q: "Which statement about constructors is FALSE?",
          o: ["They can be overloaded", "They have the same name as the class", "They must return void", "They initialise instance variables"], a: 2,
          e: ["Constructors have NO return type at all.", "Writing void turns it into an ordinary method."],
        },
        {
          id: "ca-c-b4", type: "Output", d: "hard",
          q: "How many times is 'Hi' printed?",
          code: "class T {\n  T() { System.out.print(\"Hi\"); }\n}\nT a = new T();\nT b = a;\nT c = new T();",
          o: ["1", "2", "3", "0"], a: 1,
          e: ["Constructor runs only when new creates an object.", "T b = a; copies a reference — no new object.", "Two 'new' calls ⇒ 'Hi' printed 2 times."],
        },
        {
          id: "ca-c-b5", type: "MCQ", d: "medium",
          q: "The default value of a char instance variable is:",
          o: ["'0'", "' ' (space)", "'\\u0000' (null character)", "null"], a: 2,
          e: ["Primitive char defaults to the null character '\\u0000' (Unicode 0).", "null is only for reference types."],
        },
        {
          id: "ca-c-b6", type: "Competency", d: "hard",
          q: "A Rectangle class needs objects created both as new Rectangle() (1×1 square) and new Rectangle(l, b). The best design is:",
          o: ["One parameterised constructor only", "Two overloaded constructors", "A static method setSize()", "Make variables public"], a: 1,
          e: ["Two different creation patterns need two signatures.", "Rectangle() { l = b = 1; } and Rectangle(int l, int b) { … }", "This is constructor overloading."],
        },
      ],
    },

    // ───────────────────────── ARRAYS ─────────────────────────
    {
      id: "arrays",
      title: "Arrays",
      summary: "1D & 2D arrays, linear & binary search, bubble & selection sort",
      badge: { id: "array-alchemist", name: "Array Alchemist", desc: "Defeated the Arrays boss", icon: "Grid3x3" },
      concept: [
        {
          heading: "Array Basics",
          points: [
            "An array is a collection of elements of the SAME data type stored in contiguous memory under one name.",
            "Indices run from 0 to length − 1. Accessing outside gives ArrayIndexOutOfBoundsException (runtime).",
            "length is a PROPERTY (a.length), not a method — unlike String's length().",
          ],
          formulas: ["int a[] = new int[5];", "int b[] = {3, 8, 1};", "Bytes = length × size of type (int 4, double 8, char 2)"],
        },
        {
          heading: "Searching",
          points: [
            "Linear search: compare each element one by one; works on unsorted arrays.",
            "Binary search: works only on SORTED arrays; repeatedly halves the search range.",
            "mid = (low + high) / 2. If key > a[mid] → low = mid + 1, else if key < a[mid] → high = mid − 1.",
          ],
          tip: "Binary search is much faster for large sorted arrays (log₂n comparisons).",
        },
        {
          heading: "Sorting",
          points: [
            "Bubble sort: compare ADJACENT pairs and swap if out of order; after each pass the largest goes to the end. Needs n − 1 passes.",
            "Selection sort: in each pass find the smallest of the unsorted part and swap it into position.",
          ],
        },
        {
          heading: "Double-Dimensional Arrays",
          points: [
            "int m[][] = new int[3][4]; → 3 rows, 4 columns, 12 elements.",
            "m.length gives number of rows; m[0].length gives number of columns.",
            "Traverse with nested loops: outer for rows, inner for columns.",
          ],
        },
      ],
      flashcards: [
        { front: "First index of a Java array", back: "0" },
        { front: "How to get array size?", back: "a.length (a property, no brackets)" },
        { front: "Exception for invalid index", back: "ArrayIndexOutOfBoundsException" },
        { front: "Pre-condition for binary search", back: "Array must be sorted." },
        { front: "Passes needed by bubble sort for n elements", back: "n − 1" },
        { front: "Bytes occupied by int a[10]", back: "40 bytes (10 × 4)" },
        { front: "Selection sort — idea", back: "Select the minimum of the unsorted part and swap it to the front each pass." },
        { front: "Rows in int m[][] = new int[3][5]?", back: "3 (m.length)" },
      ],
      quiz: [
        {
          id: "ca-a-q1", type: "MCQ", d: "easy",
          q: "Which statement correctly creates an integer array of 5 elements?",
          o: ["int a = new int[5];", "int a[] = new int[5];", "int a[5] = new int;", "int[] a = int[5];"], a: 1,
          e: ["Syntax: type name[] = new type[size];", "Only option B follows it."],
        },
        {
          id: "ca-a-q2", type: "Output", d: "easy",
          q: "What is printed?",
          code: "int x[] = {4, 8, 15, 16, 23, 42};\nSystem.out.println(x[2] + x.length);",
          o: ["21", "17", "156", "Error"], a: 0,
          e: ["x[2] = 15 (index starts at 0).", "x.length = 6.", "15 + 6 = 21 (both ints, so addition)."],
        },
        {
          id: "ca-a-q3", type: "MCQ", d: "medium",
          q: "Binary search can be applied only when the array is:",
          o: ["Of integers", "Sorted", "Of even length", "Two-dimensional"], a: 1,
          e: ["Binary search decides to go left or right by comparing with the middle element.", "That logic only works if elements are in order."],
        },
        {
          id: "ca-a-q4", type: "Competency", d: "medium",
          q: "Array {5, 1, 4, 2, 8} is sorted in ascending order using bubble sort. After the FIRST pass it becomes:",
          o: ["{1, 4, 2, 5, 8}", "{1, 2, 4, 5, 8}", "{1, 5, 4, 2, 8}", "{5, 1, 4, 2, 8}"], a: 0,
          e: ["(5,1) swap → 1 5 4 2 8", "(5,4) swap → 1 4 5 2 8", "(5,2) swap → 1 4 2 5 8", "(5,8) no swap → {1, 4, 2, 5, 8}"],
        },
        {
          id: "ca-a-q5", type: "MCQ", d: "easy",
          q: "Memory occupied by double d[] = new double[6]; is:",
          o: ["24 bytes", "48 bytes", "12 bytes", "6 bytes"], a: 1,
          e: ["A double takes 8 bytes.", "6 × 8 = 48 bytes."],
        },
        {
          id: "ca-a-q6", type: "Output", d: "medium",
          q: "What is the output?",
          code: "int m[][] = new int[3][4];\nSystem.out.println(m.length + \",\" + m[0].length);",
          o: ["4,3", "3,4", "12,4", "3,3"], a: 1,
          e: ["m.length = number of rows = 3.", "m[0].length = columns in row 0 = 4.", "Output: 3,4"],
        },
      ],
      boss: [
        {
          id: "ca-a-b1", type: "Competency", d: "hard",
          q: "Using binary search on {2, 5, 8, 12, 16, 23, 38} for key 23, how many times is a[mid] compared before it is found?",
          o: ["1", "2", "3", "4"], a: 1,
          e: ["low = 0, high = 6 ⇒ mid = 3, a[3] = 12 < 23 ⇒ low = 4.", "low = 4, high = 6 ⇒ mid = 5, a[5] = 23 ⇒ found.", "2 iterations."],
        },
        {
          id: "ca-a-b2", type: "Competency", d: "hard",
          q: "{64, 25, 12, 22, 11} is sorted ascending with selection sort. After the first pass:",
          o: ["{11, 25, 12, 22, 64}", "{25, 12, 22, 11, 64}", "{11, 12, 22, 25, 64}", "{12, 25, 64, 22, 11}"], a: 0,
          e: ["Find the minimum of the whole array: 11 (index 4).", "Swap it with index 0 (64).", "Result: {11, 25, 12, 22, 64}."],
        },
        {
          id: "ca-a-b3", type: "Output", d: "medium",
          q: "What is printed?",
          code: "int a[] = {3, 6, 9};\nint s = 0;\nfor (int i = 0; i < a.length; i++)\n  s += a[i] * i;\nSystem.out.println(s);",
          o: ["18", "24", "0", "27"], a: 1,
          e: ["i=0: 3×0 = 0", "i=1: 6×1 = 6", "i=2: 9×2 = 18", "s = 0 + 6 + 18 = 24"],
        },
        {
          id: "ca-a-b4", type: "MCQ", d: "medium",
          q: "What happens when the statement a[5] = 10; runs for int a[] = new int[5]; ?",
          o: ["Compile-time error", "ArrayIndexOutOfBoundsException at run time", "Array grows to 6 elements", "Value stored at a[4]"], a: 1,
          e: ["Valid indices are 0–4.", "Java checks bounds at run time and throws ArrayIndexOutOfBoundsException."],
        },
        {
          id: "ca-a-b5", type: "MCQ", d: "easy",
          q: "Which search technique works on an UNSORTED array?",
          o: ["Binary search", "Linear search", "Both", "Neither"], a: 1,
          e: ["Linear search checks every element, so order doesn't matter."],
        },
        {
          id: "ca-a-b6", type: "Output", d: "hard",
          q: "What is the output?",
          code: "char c[] = {'J','A','V','A'};\nint n = 0;\nfor (int i = 0; i < c.length; i++)\n  if (c[i] == 'A') n++;\nSystem.out.println(n * c.length);",
          o: ["4", "8", "2", "16"], a: 1,
          e: ["'A' appears 2 times ⇒ n = 2.", "c.length = 4.", "2 × 4 = 8."],
        },
      ],
    },

    // ───────────────────────── STRING HANDLING ─────────────────────────
    {
      id: "string-handling",
      title: "String Handling",
      summary: "String methods, immutability, compareTo, substring & more",
      badge: { id: "java-ninja", name: "Java Ninja", desc: "Defeated the String Handling boss", icon: "Swords" },
      concept: [
        {
          heading: "Strings in Java",
          points: [
            "String is a class in java.lang. Strings are IMMUTABLE — methods return a NEW string; the original is unchanged.",
            "Characters are indexed from 0 to length() − 1.",
            "length() is a METHOD for strings (array uses .length property).",
          ],
        },
        {
          heading: "Extraction & Search",
          points: [
            "charAt(i) → character at index i.",
            "indexOf(ch) / lastIndexOf(ch) → first / last position, −1 if absent.",
            "substring(b) → from b to end. substring(b, e) → from b to e − 1 (end is EXCLUSIVE).",
          ],
          formulas: ["\"COMPUTER\".substring(3, 6) → \"PUT\""],
        },
        {
          heading: "Comparison",
          points: [
            "equals() → case-sensitive boolean; equalsIgnoreCase() → ignores case.",
            "compareTo() → 0 if equal; else difference of Unicode values at the first mismatch; if one is a prefix of the other, the difference of lengths.",
            "startsWith() / endsWith() → boolean checks.",
          ],
          formulas: ["\"Apple\".compareTo(\"Ant\") → 'p' − 'n' = 2", "\"CAT\".compareTo(\"CATTLE\") → 3 − 6 = −3"],
        },
        {
          heading: "Transformation",
          points: [
            "toUpperCase(), toLowerCase(), trim() (removes leading/trailing spaces), concat(), replace(old, new).",
            "+ operator concatenates; 'A' + 1 is int 66, but \"A\" + 1 is \"A1\".",
          ],
          tip: "s.toUpperCase(); alone does nothing visible — you must assign: s = s.toUpperCase();",
        },
      ],
      flashcards: [
        { front: "Are Java Strings mutable?", back: "No — immutable. Methods return new String objects." },
        { front: "substring(2, 5) returns indices…", back: "2, 3, 4 (end index excluded)" },
        { front: "indexOf() when char not found", back: "Returns −1" },
        { front: "\"Hi\".compareTo(\"Hi\")", back: "0" },
        { front: "Method to remove leading & trailing spaces", back: "trim()" },
        { front: "equals vs equalsIgnoreCase", back: "equals is case-sensitive; equalsIgnoreCase ignores case." },
        { front: "Length of a string s", back: "s.length() — a method" },
        { front: "'A' + 1 in Java gives", back: "66 (char promoted to int)" },
      ],
      quiz: [
        {
          id: "ca-s-q1", type: "Output", d: "easy",
          q: "What is the value of \"COMPUTER\".substring(3, 6)?",
          o: ["\"PUT\"", "\"PUTE\"", "\"MPU\"", "\"UTE\""], a: 0,
          e: ["C0 O1 M2 P3 U4 T5 E6 R7", "substring(3, 6) takes indices 3, 4, 5.", "→ \"PUT\""],
        },
        {
          id: "ca-s-q2", type: "Output", d: "medium",
          q: "What does \"Apple\".compareTo(\"Ant\") return?",
          o: ["2", "-2", "1", "0"], a: 0,
          e: ["First mismatch at index 1: 'p' vs 'n'.", "Unicode: 'p' = 112, 'n' = 110.", "112 − 110 = 2."],
        },
        {
          id: "ca-s-q3", type: "Output", d: "medium",
          q: "For s = \"MISSISSIPPI\", what is s.indexOf('S') + s.lastIndexOf('S')?",
          o: ["8", "9", "6", "10"], a: 0,
          e: ["M0 I1 S2 S3 I4 S5 S6 I7 P8 P9 I10", "indexOf('S') = 2, lastIndexOf('S') = 6.", "2 + 6 = 8."],
        },
        {
          id: "ca-s-q4", type: "Competency", d: "medium",
          q: "What is printed?",
          code: "String s = \"Board\";\ns.toUpperCase();\nSystem.out.println(s);",
          o: ["BOARD", "Board", "board", "Error"], a: 1,
          e: ["Strings are immutable.", "toUpperCase() returns a new string, but it isn't assigned.", "s still refers to \"Board\"."],
        },
        {
          id: "ca-s-q5", type: "Output", d: "easy",
          q: "Value of \"  java \".trim().length()?",
          o: ["7", "4", "5", "6"], a: 1,
          e: ["trim() removes leading and trailing spaces → \"java\".", "length() = 4."],
        },
        {
          id: "ca-s-q6", type: "Output", d: "easy",
          q: "\"banana\".replace('a', 'o') returns:",
          o: ["\"bonana\"", "\"bonono\"", "\"banono\"", "\"banana\""], a: 1,
          e: ["replace(char, char) replaces ALL occurrences.", "b-a-n-a-n-a → b-o-n-o-n-o."],
        },
      ],
      boss: [
        {
          id: "ca-s-b1", type: "Output", d: "hard",
          q: "What does \"CAT\".compareTo(\"CATTLE\") return?",
          o: ["0", "-3", "3", "-1"], a: 1,
          e: ["All characters of \"CAT\" match the start of \"CATTLE\".", "When one is a prefix, result = difference of lengths.", "3 − 6 = −3."],
        },
        {
          id: "ca-s-b2", type: "Output", d: "medium",
          q: "What is printed?",
          code: "String a = \"ICSE\";\nString b = \"icse\";\nSystem.out.println(a.equals(b) + \" \" + a.equalsIgnoreCase(b));",
          o: ["true true", "false true", "false false", "true false"], a: 1,
          e: ["equals is case-sensitive → false.", "equalsIgnoreCase ignores case → true."],
        },
        {
          id: "ca-s-b3", type: "Output", d: "medium",
          q: "Value of \"abc\".concat(\"de\").length()?",
          o: ["3", "5", "2", "6"], a: 1,
          e: ["\"abc\".concat(\"de\") = \"abcde\".", "length = 5."],
        },
        {
          id: "ca-s-b4", type: "Output", d: "hard",
          q: "What is printed?",
          code: "String w = \"LEVEL\";\nString r = \"\";\nfor (int i = w.length() - 1; i >= 0; i--)\n  r += w.charAt(i);\nSystem.out.println(r.equals(w));",
          o: ["true", "false", "LEVEL", "Error"], a: 0,
          e: ["The loop builds the reverse of w: \"LEVEL\".", "\"LEVEL\" is a palindrome, so r equals w.", "Prints true."],
        },
        {
          id: "ca-s-b5", type: "Output", d: "medium",
          q: "What is printed by System.out.println('A' + 1);?",
          o: ["A1", "B", "66", "Error"], a: 2,
          e: ["'A' is a char (65). Adding an int promotes it to int.", "65 + 1 = 66, printed as an int."],
        },
        {
          id: "ca-s-b6", type: "Output", d: "hard",
          q: "What is printed?",
          code: "String s = \"Programming\";\nSystem.out.println(s.charAt(s.length() - 1) + s.substring(0, 3));",
          o: ["gPro", "GPro", "gPr", "Error"], a: 0,
          e: ["s.length() = 11 ⇒ charAt(10) = 'g'.", "s.substring(0, 3) = \"Pro\".", "char + String = \"gPro\"."],
        },
      ],
    },
  ],
};
