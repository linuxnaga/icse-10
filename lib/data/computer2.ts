import { ar, ch, q } from "./dsl";

export const javaBasics = ch("java-basics", "Values, Data Types & Operators", "Primitive types, type conversion, operators, precedence and the Math class", ["Type Tamer", "Binary"],
  [
    ["Data Types", [
      "8 primitive types: byte (1 B), short (2), int (4), long (8), float (4), double (8), char (2, Unicode), boolean.",
      "Integer literals are int by default; decimal literals are double by default (use f for float: 3.5f).",
      "Implicit (widening) conversion: smaller → larger type automatically. Explicit (casting): (int) 3.7 → 3 (truncation).",
      "In mixed expressions, the result takes the larger type: int + double → double; char + int → int.",
    ]],
    ["Operators", [
      "Arithmetic: + − * / %. Integer division truncates: 7/2 = 3; 7 % 2 = 1; 7.0/2 = 3.5.",
      "Relational (==, !=, <, >…) give boolean. Logical: && (AND), || (OR), ! (NOT) — && and || short-circuit.",
      "Increment/decrement: prefix (++a) changes then uses; postfix (a++) uses then changes.",
      "Ternary: condition ? value1 : value2. Compound assignment: +=, −=, *=, /=.",
    ]],
    ["Math Class", [
      "Math.sqrt(16) = 4.0; Math.pow(2, 3) = 8.0; Math.cbrt(27) = 3.0; Math.abs(−5) = 5.",
      "Math.ceil(4.1) = 5.0; Math.floor(−4.1) = −5.0; Math.round(2.5) = 3; Math.round(−2.5) = −2.",
      "Math.max / Math.min; Math.random() returns a double in [0, 1).",
    ], undefined, "Math.sqrt, pow, ceil, floor return double — print shows a decimal point."],
  ],
  [["Size of int", "4 bytes"], ["Size of char in Java", "2 bytes (Unicode)"], ["Default type of 3.5", "double"], ["(int) 3.7", "3"], ["7 / 2 in Java", "3"], ["Math.round(−2.5)", "−2"], ["Math.ceil(4.1)", "5.0"], ["Postfix a++", "Use value first, then increment"]],
  [
    q("O", "e", "What is printed by System.out.println(10 / 4);?", ["2.5", "2", "3", "2.0"], 1, "Integer division truncates"),
    q("O", "e", "What is printed by System.out.println(10 % 3);?", ["1", "3", "0", "3.33"], 0, "Remainder"),
    q("O", "m", "Value of Math.round(−2.5):", ["−3", "−2", "−2.5", "2"], 1, "round(x) = floor(x + 0.5) = floor(−2.0)"),
    q("O", "m", "Value of Math.ceil(−4.5):", ["−5.0", "−4.0", "−4", "−5"], 1, "Smallest integer ≥ −4.5, returned as double"),
    q("O", "m", "What is printed?", ["12, 7", "11, 7", "12, 6", "10, 7"], 0, "a++ gives 5 (a = 6) | ++a makes a = 7, gives 7 | b = 12", "int a = 5;\nint b = a++ + ++a;\nSystem.out.println(b + \", \" + a);"),
    q("M", "e", "How many bytes does a double occupy?", ["4", "8", "2", "16"], 1, "64-bit"),
    q("O", "m", "Result of (int) 'A' + 2:", ["67", "C", "A2", "65"], 0, "'A' = 65 → 67"),
    q("O", "h", "What is printed?", ["10", "11", "5", "6"], 0, "x += x++ → x = 5 + 5 = 10", "int x = 5;\nx += x++;\nSystem.out.println(x);"),
    q("O", "m", "What does int m = (10 > 20) ? 10 : 20; store in m?", ["10", "20", "true", "false"], 1, "Condition false → second value"),
    q("C", "m", "Which assignment needs explicit casting?", ["double d = 5;", "int i = 7.5;", "long l = 10;", "float f = 2;"], 1, "Narrowing double → int needs a cast"),
  ],
  [
    q("O", "m", "Value of Math.pow(2, 3) + Math.sqrt(16):", ["12.0", "12", "10.0", "24.0"], 0, "8.0 + 4.0"),
    ar("m", "The expression 7.0 / 2 gives 3.5.", "If one operand is double, the other is promoted to double.", 0, "Mixed arithmetic"),
    q("O", "h", "What is printed?", ["true", "false", "Error", "1"], 1, "(5 > 3) is true, (2 > 4) false → && gives false", "System.out.println((5 > 3) && (2 > 4));"),
    q("M", "m", "Which is NOT a primitive type in Java?", ["int", "boolean", "String", "char"], 2, "String is a class"),
    q("O", "m", "Value of (char)('a' + 1):", ["b", "98", "a1", "B"], 0, "Cast back to char"),
    q("O", "e", "Value of Math.abs(−7) + Math.max(3, 9):", ["16", "2", "−4", "10"], 0, "7 + 9"),
  ]);

export const conditionals = ch("conditional-constructs", "Conditional Constructs", "if, if-else, if-else-if ladder, nested if, switch-case and ternary", ["Decision Maker", "GitBranch"],
  [
    ["if Statements", [
      "if, if-else, if-else-if ladder, nested if.",
      "Condition must evaluate to a boolean.",
      "An else always pairs with the nearest unmatched if (dangling else).",
    ]],
    ["switch-case", [
      "Tests one variable/expression against constant case labels (int, char, String…).",
      "Without break, control FALLS THROUGH to the following cases.",
      "default executes when no case matches; it is optional.",
    ]],
    ["Ternary Operator", [
      "condition ? expr1 : expr2 — a compact if-else returning a value.",
    ], undefined, "switch cannot test ranges (like x > 10); use if-else-if for ranges."],
  ],
  [["Fall through", "Execution continues into next case without break"], ["default in switch", "Runs when no case matches"], ["switch can test", "int, char, String (constants)"], ["Range checks need", "if-else-if"], ["Ternary syntax", "cond ? a : b"], ["Dangling else", "else pairs with nearest if"], ["if condition type", "boolean"], ["break in switch", "Exits the switch block"]],
  [
    q("O", "m", "What is printed?", ["B", "BC", "BCD", "ABC"], 1, "x = 2 enters case 2 | no break → falls into case 3 | break after C", "int x = 2;\nswitch (x) {\n  case 1: System.out.print(\"A\");\n  case 2: System.out.print(\"B\");\n  case 3: System.out.print(\"C\"); break;\n  default: System.out.print(\"D\");\n}"),
    q("O", "e", "What is printed?", ["Pass", "Fail", "Error", "Nothing"], 0, "45 ≥ 40", "int m = 45;\nif (m >= 40) System.out.println(\"Pass\");\nelse System.out.println(\"Fail\");"),
    q("O", "m", "What is printed?", ["B", "C", "A", "D"], 0, "n = 75: not ≥ 90 | ≥ 60 → B", "int n = 75;\nif (n >= 90) System.out.print(\"A\");\nelse if (n >= 60) System.out.print(\"B\");\nelse if (n >= 40) System.out.print(\"C\");\nelse System.out.print(\"D\");"),
    q("M", "e", "Which keyword prevents fall-through in a switch?", ["continue", "break", "exit", "return only"], 1, "break"),
    q("M", "m", "The default case in a switch is:", ["compulsory", "optional", "always first", "not allowed"], 1, "Optional"),
    q("O", "m", "What is printed?", ["Even", "Odd", "Error", "0"], 1, "7 % 2 = 1", "int k = 7;\nString s = (k % 2 == 0) ? \"Even\" : \"Odd\";\nSystem.out.println(s);"),
    q("C", "h", "Which construct is best to print a grade for marks in ranges like 90–100, 75–89…?", ["switch-case", "if-else-if ladder", "for loop", "ternary only"], 1, "switch can't test ranges"),
    q("O", "h", "What is printed?", ["Z", "D", "ZD", "Nothing"], 1, "'d' matches no case → default", "char c = 'd';\nswitch (c) {\n  case 'a': System.out.print(\"A\"); break;\n  case 'z': System.out.print(\"Z\"); break;\n  default: System.out.print(\"D\");\n}"),
    q("O", "m", "What is printed?", ["X", "Y", "XY", "Nothing"], 1, "a = 5 > 3 true; inner a > 8 false → else Y", "int a = 5;\nif (a > 3)\n  if (a > 8) System.out.print(\"X\");\n  else System.out.print(\"Y\");"),
    q("M", "m", "The condition in an if statement must be of type:", ["int", "boolean", "String", "char"], 1, "Java requires boolean"),
  ],
  [
    q("O", "h", "What is printed?", ["1", "12", "123", "Error"], 2, "Starts at case 1 and falls through all", "int p = 1;\nswitch (p) {\n  case 1: System.out.print(1);\n  case 2: System.out.print(2);\n  case 3: System.out.print(3);\n}"),
    ar("m", "A switch statement cannot directly test conditions like x > 10.", "Case labels must be constant values.", 0, "Constants only"),
    q("O", "m", "Value of y after: int x = 4; int y = (x > 5) ? x * 2 : x + 2;", ["8", "6", "4", "10"], 1, "Condition false → x + 2"),
    q("M", "e", "Which statement selects one of many blocks based on a variable's value?", ["for", "switch", "while", "do-while"], 1, "Multi-way branch"),
    q("O", "h", "What is printed?", ["Big", "Small", "BigSmall", "Nothing"], 1, "15 is not > 20", "int v = 15;\nif (v > 20) System.out.print(\"Big\");\nelse System.out.print(\"Small\");"),
    q("M", "m", "A switch on a String variable is allowed in Java:", ["never", "yes, with String constants as case labels", "only for char", "only with default"], 1, "Since Java 7"),
  ]);

export const loops = ch("iterative-constructs", "Iterative Constructs & Nested Loops", "for, while, do-while, break, continue and nested loops", ["Loop Legend", "Repeat2"],
  [
    ["Loops", [
      "for: when the number of iterations is known. while: entry-controlled (condition first). do-while: exit-controlled — body runs at least once.",
      "Parts of a loop: initialisation, test condition, update, body.",
      "Infinite loop: condition never false, e.g., for(;;).",
    ]],
    ["Jump Statements", [
      "break: exits the loop immediately. continue: skips the rest of the current iteration.",
    ]],
    ["Nested Loops", [
      "A loop inside another loop; for each outer iteration the inner loop runs completely.",
      "Used for patterns and 2D arrays. Total iterations = product (or sum pattern) of the loop counts.",
    ], undefined, "Trace loops with a small table: variable values per iteration."],
  ],
  [["Entry-controlled loops", "for, while"], ["Exit-controlled loop", "do-while"], ["Loop that runs at least once", "do-while"], ["break", "Terminates the loop"], ["continue", "Skips to the next iteration"], ["Infinite for loop", "for(;;)"], ["Inner loop runs", "Fully for each outer iteration"], ["Digit sum loop", "s += n % 10; n /= 10;"]],
  [
    q("O", "e", "What is printed?", ["9", "15", "6", "25"], 0, "i = 1, 3, 5 → 1 + 3 + 5", "int s = 0;\nfor (int i = 1; i <= 5; i += 2)\n  s += i;\nSystem.out.println(s);"),
    q("O", "m", "What is printed?", ["10", "4321", "1234", "24"], 0, "Digits 4 + 3 + 2 + 1", "int n = 1234, s = 0;\nwhile (n > 0) {\n  s += n % 10;\n  n /= 10;\n}\nSystem.out.println(s);"),
    q("O", "m", "What is printed?", ["10", "11", "5", "Nothing"], 1, "do-while runs once: i = 11 | 11 < 5 false", "int i = 10;\ndo {\n  i++;\n} while (i < 5);\nSystem.out.println(i);"),
    q("O", "m", "What is printed?", ["1245", "12", "345", "12345"], 0, "i = 3 is skipped", "for (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  System.out.print(i);\n}"),
    q("O", "m", "What is printed?", ["12", "123", "1245", "3"], 0, "Loop stops when i becomes 3", "for (int i = 1; i <= 5; i++) {\n  if (i == 3) break;\n  System.out.print(i);\n}"),
    q("O", "h", "How many times is count incremented?", ["3", "6", "9", "5"], 1, "1 + 2 + 3", "int count = 0;\nfor (int i = 1; i <= 3; i++)\n  for (int j = 1; j <= i; j++)\n    count++;"),
    q("O", "m", "What is printed?", ["10 7 4 1 ", "10 7 4 ", "10 7 4 1 -2 ", "1 4 7 10 "], 0, "Stops when i ≤ 0", "for (int i = 10; i > 0; i -= 3)\n  System.out.print(i + \" \");"),
    q("M", "e", "Which loop executes its body at least once?", ["for", "while", "do-while", "none"], 2, "Exit-controlled"),
    q("O", "h", "What is printed?", ["120", "24", "720", "15"], 0, "1 × 2 × 3 × 4 × 5", "int f = 1;\nfor (int k = 1; k <= 5; k++)\n  f *= k;\nSystem.out.println(f);"),
    q("C", "m", "Which loop suits reading input until the user enters 0, when the count is unknown?", ["for with fixed count", "while / do-while", "switch", "nested for"], 1, "Condition-driven"),
  ],
  [
    q("O", "h", "What pattern is printed?", ["*\n**\n***", "***\n**\n*", "***\n***\n***", "*\n*\n*"], 0, "Row i prints i stars", "for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= i; j++)\n    System.out.print(\"*\");\n  System.out.println();\n}"),
    ar("m", "A while loop may not execute even once.", "Its condition is checked before the body executes.", 0, "Entry-controlled"),
    q("O", "m", "How many times does this loop run? for (int i = 0; i < 10; i += 2)", ["5", "10", "4", "6"], 0, "i = 0, 2, 4, 6, 8"),
    q("O", "h", "What is printed?", ["4321", "1234", "10", "0"], 0, "Builds the reverse: 4, 43, 432, 4321", "int n = 1234, r = 0;\nwhile (n != 0) {\n  r = r * 10 + n % 10;\n  n = n / 10;\n}\nSystem.out.println(r);"),
    q("M", "e", "for(;;) creates:", ["an error", "an infinite loop", "a loop that runs once", "no loop"], 1, "No condition"),
    q("O", "m", "Value of x after: int x = 0; for (int i = 1; i <= 4; i++) x += i * i;", ["30", "10", "16", "20"], 0, "1 + 4 + 9 + 16"),
  ]);

export const classBasis = ch("class-basis", "Class as the Basis of All Computation", "Objects, classes, state and behaviour, OOP principles", ["Blueprint Builder", "Box"],
  [
    ["Objects & Classes", [
      "An object has STATE (data members/attributes) and BEHAVIOUR (methods).",
      "A class is a blueprint/template (object factory) from which objects are created; an object is an INSTANCE of a class.",
      "A class is a user-defined (composite) data type.",
      "new allocates memory for an object and returns its reference.",
    ]],
    ["OOP Principles", [
      "Encapsulation: wrapping data and methods into a single unit (class); data hiding.",
      "Abstraction: showing essential features, hiding details.",
      "Inheritance: a class acquires properties of another (reusability).",
      "Polymorphism: one name, many forms (method overloading).",
    ]],
    ["Members", [
      "Instance variables: separate copy for every object. Class (static) variables: one shared copy.",
      "Methods operate on data members; objects communicate by calling methods (message passing).",
    ], undefined, "Class = blueprint; object = real thing built from it."],
  ],
  [["Object", "Instance of a class with state and behaviour"], ["Class", "Blueprint / object factory"], ["Class is a ___ data type", "User-defined (composite)"], ["Keyword to create an object", "new"], ["Encapsulation", "Wrapping data and methods together"], ["Polymorphism", "One name, many forms"], ["Inheritance gives", "Reusability"], ["Abstraction", "Essential features only, hiding details"]],
  [
    q("M", "e", "An object is an instance of a:", ["method", "class", "variable", "package"], 1, "Instance"),
    q("M", "e", "A class is also called an:", ["object factory", "operator", "loop", "array"], 0, "Creates objects"),
    q("M", "m", "Wrapping data and methods into a single unit is:", ["inheritance", "encapsulation", "polymorphism", "abstraction"], 1, "Encapsulation"),
    q("M", "m", "Method overloading is an example of:", ["inheritance", "polymorphism", "encapsulation", "abstraction"], 1, "Many forms"),
    q("M", "m", "The state of an object is represented by its:", ["methods", "data members", "constructor", "package"], 1, "Attributes"),
    q("M", "m", "Acquiring properties of one class into another is:", ["inheritance", "polymorphism", "abstraction", "encapsulation"], 0, "Reusability"),
    q("M", "h", "A class is called a composite data type because:", ["it holds only ints", "it combines data members of different types", "it is primitive", "it has no methods"], 1, "User-defined"),
    q("C", "m", "In a class Car, 'speed' and 'accelerate()' represent respectively:", ["behaviour and state", "state and behaviour", "both state", "both behaviour"], 1, "Variable vs method"),
    q("M", "e", "Which keyword allocates memory for a new object?", ["class", "new", "this", "static"], 1, "new"),
    q("M", "m", "Showing only essential details and hiding the rest is:", ["abstraction", "inheritance", "overloading", "casting"], 0, "Abstraction"),
  ],
  [
    ar("m", "Many objects can be created from one class.", "A class is a template describing common attributes and behaviour.", 0, "Blueprint"),
    q("M", "m", "A static (class) variable is:", ["copied in each object", "shared by all objects of the class", "local to a method", "a constant always"], 1, "One copy"),
    q("O", "h", "How many objects are created?", ["1", "2", "3", "0"], 1, "Only two 'new' calls; c3 just refers to c1", "Car c1 = new Car();\nCar c2 = new Car();\nCar c3 = c1;"),
    q("M", "e", "Objects interact by:", ["sharing memory directly", "calling each other's methods (message passing)", "renaming", "casting"], 1, "Messages"),
    q("M", "m", "Which is NOT an OOP principle?", ["encapsulation", "inheritance", "compilation", "polymorphism"], 2, "Process, not principle"),
    q("M", "m", "Behaviour of an object is defined by its:", ["variables", "methods", "constructor only", "package"], 1, "Methods"),
  ]);

export const methods = ch("user-defined-methods", "User-defined Methods", "Method definition, signature, pure/impure, call by value/reference, overloading, static methods", ["Method Maestro", "Braces"],
  [
    ["Defining Methods", [
      "Syntax: access-specifier return-type name(parameter list) { body }.",
      "Method signature = name + parameter list (number, type, order). Return type is NOT part of the signature.",
      "void methods return nothing; others must return a value of the declared type with return.",
      "Formal parameters appear in the definition; actual parameters (arguments) appear in the call.",
    ]],
    ["Call by Value vs Reference", [
      "Primitives are passed BY VALUE — changes inside the method don't affect the caller.",
      "Objects/arrays are passed by reference (the reference is copied) — changes to the object's contents are visible to the caller.",
      "Pure methods don't change the object's state; impure methods (mutators) do.",
    ]],
    ["Overloading & static", [
      "Overloading: same name, different parameter lists in the same class — compile-time polymorphism.",
      "Differing only in return type is NOT valid overloading.",
      "static methods belong to the class; called with ClassName.method(); they cannot directly use instance variables.",
    ], undefined, "Write the method prototype first: double area(double r)."],
  ],
  [["Method signature", "Name + parameter list"], ["Is return type part of the signature?", "No"], ["Primitives are passed by", "Value"], ["Arrays/objects are passed by", "Reference"], ["Pure method", "Does not change object state"], ["Valid overloading needs", "Different parameter lists"], ["Calling a static method", "ClassName.methodName()"], ["Formal vs actual parameters", "Definition vs call"]],
  [
    q("M", "m", "Which pair is valid method overloading?", ["int f(int a) and double f(int a)", "int f(int a) and int f(double a)", "void f() and int f()", "none"], 1, "Parameter lists must differ"),
    q("O", "m", "What is printed?", ["5", "10", "15", "0"], 0, "Primitive passed by value — caller's x unchanged", "static void change(int x) { x = 10; }\n// main:\nint x = 5;\nchange(x);\nSystem.out.println(x);"),
    q("O", "h", "What is printed?", ["1", "99", "0", "Error"], 1, "Array reference copied — the same array is modified", "static void set(int a[]) { a[0] = 99; }\n// main:\nint arr[] = {1, 2, 3};\nset(arr);\nSystem.out.println(arr[0]);"),
    q("M", "e", "A method that does not return any value has return type:", ["int", "void", "null", "empty"], 1, "void"),
    q("M", "m", "The method signature consists of:", ["return type and name", "name and parameter list", "access specifier and name", "body only"], 1, "Signature"),
    q("O", "m", "What is printed?", ["25", "10", "5", "Error"], 0, "sq(5) returns 25", "static int sq(int n) { return n * n; }\n// main:\nSystem.out.println(sq(5));"),
    q("M", "m", "Parameters in the method call are called:", ["formal parameters", "actual parameters (arguments)", "local variables", "static variables"], 1, "Actual"),
    q("M", "h", "A method that changes the state of an object is:", ["pure", "impure (mutator)", "static only", "abstract"], 1, "Side effects"),
    q("C", "h", "Which call is correct for static method area(double r) of class Circle?", ["area.Circle(5)", "Circle.area(5.0)", "new area(5)", "Circle(5).area"], 1, "ClassName.method"),
    q("O", "m", "Which version runs for sum(2, 3.5) if sum(int,int) and sum(double,double) exist?", ["sum(int, int)", "sum(double, double)", "compile error", "both"], 1, "3.5 is double → 2 widened to double"),
  ],
  [
    ar("m", "Two methods differing only in return type cannot be overloaded.", "The compiler uses the parameter list, not the return type, to choose a method.", 0, "Signature rule"),
    q("O", "h", "What is printed?", ["8", "6", "2", "Error"], 0, "max(5, 8) returns 8", "static int max(int a, int b) { return (a > b) ? a : b; }\n// main:\nSystem.out.println(max(5, 8));"),
    q("M", "m", "A static method can directly access:", ["instance variables", "static variables", "this", "local variables of other methods"], 1, "Class-level only"),
    q("M", "e", "The keyword used to send a value back from a method is:", ["break", "return", "void", "exit"], 1, "return"),
    q("M", "m", "Overloading is a form of:", ["runtime polymorphism", "compile-time polymorphism", "inheritance", "encapsulation"], 1, "Resolved by compiler"),
    q("O", "m", "Value returned by f(3) if int f(int n) { return n * 2 + 1; }", ["7", "6", "9", "4"], 0, "3 × 2 + 1"),
  ]);

export const libraryClasses = ch("library-classes", "Library Classes & Wrapper Classes", "Wrapper classes, autoboxing, parse methods and Character class methods", ["Wrapper Wizard", "Library"],
  [
    ["Wrapper Classes", [
      "Each primitive has a wrapper class in java.lang: byte–Byte, short–Short, int–Integer, long–Long, float–Float, double–Double, char–Character, boolean–Boolean.",
      "Autoboxing: automatic conversion of a primitive to its wrapper object (Integer i = 10;). Unboxing: wrapper to primitive (int x = i;).",
      "java.lang is imported by default.",
    ]],
    ["Conversion Methods", [
      "Integer.parseInt(\"25\") → 25; Double.parseDouble(\"2.5\") → 2.5; Integer.valueOf(\"7\") → Integer 7.",
      "Integer.toString(10) → \"10\"; String.valueOf(3.5) → \"3.5\".",
      "Parsing an invalid string (\"abc\") throws NumberFormatException.",
    ]],
    ["Character Class Methods", [
      "Character.isLetter, isDigit, isLetterOrDigit, isWhitespace, isUpperCase, isLowerCase → boolean.",
      "Character.toUpperCase('b') → 'B'; Character.toLowerCase('Q') → 'q'.",
    ], undefined, "\"12\" + 3 is \"123\" but Integer.parseInt(\"12\") + 3 is 15."],
  ],
  [["Wrapper of int", "Integer"], ["Wrapper of char", "Character"], ["Autoboxing", "Primitive → wrapper automatically"], ["Unboxing", "Wrapper → primitive"], ["String to int", "Integer.parseInt()"], ["Exception for bad parse", "NumberFormatException"], ["Character.isDigit('5')", "true"], ["Package imported by default", "java.lang"]],
  [
    q("M", "e", "The wrapper class for int is:", ["Int", "Integer", "Number", "Long"], 1, "Integer"),
    q("O", "m", "Value of Integer.parseInt(\"12\") + 3:", ["123", "15", "\"15\"", "Error"], 1, "Numeric addition"),
    q("O", "e", "Value of \"12\" + 3:", ["15", "\"123\"", "Error", "123 (int)"], 1, "String concatenation"),
    q("O", "m", "Value of Character.isLetterOrDigit('@'):", ["true", "false", "@", "Error"], 1, "Symbol"),
    q("O", "e", "Value of Character.toUpperCase('b'):", ["'B'", "\"B\"", "66", "'b'"], 0, "char result"),
    q("M", "m", "Converting int to Integer automatically is called:", ["unboxing", "autoboxing", "casting", "parsing"], 1, "Autoboxing"),
    q("M", "h", "Integer.parseInt(\"abc\") results in:", ["0", "NumberFormatException", "null", "\"abc\""], 1, "Runtime exception"),
    q("O", "m", "Value of Character.isDigit('7'):", ["true", "false", "7", "Error"], 0, "Digit character"),
    q("M", "m", "Which package contains wrapper classes and is imported by default?", ["java.util", "java.lang", "java.io", "java.awt"], 1, "java.lang"),
    q("O", "h", "What is printed?", ["2.55", "4.5", "2.52", "Error"], 1, "2.5 + 2.0", "double d = Double.parseDouble(\"2.5\");\nSystem.out.println(d + 2);"),
  ],
  [
    q("O", "m", "Value of Character.isUpperCase('a'):", ["true", "false", "A", "Error"], 1, "Lowercase"),
    ar("m", "Wrapper classes allow primitives to be used where objects are required.", "They wrap a primitive value inside an object.", 0, "Purpose"),
    q("M", "e", "The wrapper class for boolean is:", ["Bool", "Boolean", "Binary", "Logic"], 1, "Boolean"),
    q("O", "h", "What is printed?", ["10", "\"10\"", "1010", "20"], 2, "toString gives \"10\"; + \"10\" concatenates", "String s = Integer.toString(10);\nSystem.out.println(s + \"10\");"),
    q("O", "m", "Value of Character.isWhitespace(' '):", ["true", "false", "space", "Error"], 0, "Blank"),
    q("M", "m", "Unboxing converts:", ["int to Integer", "Integer to int", "String to int", "char to String"], 1, "Wrapper → primitive"),
  ]);

export const encapsulation = ch("encapsulation", "Encapsulation & Scope of Variables", "Access specifiers, data hiding, instance/class/local variables and their scope", ["Access Guardian", "Lock"],
  [
    ["Encapsulation", [
      "Binding data and the methods that operate on it into a single unit (class); achieved with access specifiers.",
      "Data hiding: making data members private and providing public getter/setter (accessor/mutator) methods.",
    ]],
    ["Access Specifiers", [
      "private: accessible only within the same class.",
      "default (no keyword): within the same package.",
      "protected: same package + subclasses in other packages.",
      "public: accessible from everywhere.",
    ]],
    ["Scope of Variables", [
      "Instance variables: declared in the class, one copy per object; default values given.",
      "Class (static) variables: one copy shared by all objects.",
      "Local variables: declared inside a method/block; visible only there; NO default value — must be initialised before use.",
      "Argument (parameter) variables: local to the method.",
    ], undefined, "Visibility order: private < default < protected < public."],
  ],
  [["private access", "Within the same class only"], ["default access", "Within the same package"], ["protected access", "Package + subclasses"], ["public access", "Everywhere"], ["Data hiding uses", "private members + public getters/setters"], ["Local variable default value", "None — must be initialised"], ["Static variable copies", "One, shared"], ["Instance variable copies", "One per object"]],
  [
    q("M", "e", "The most restrictive access specifier is:", ["public", "protected", "default", "private"], 3, "Same class only"),
    q("M", "m", "A member with no access specifier is accessible:", ["everywhere", "within the same package", "only in the class", "only in subclasses"], 1, "Package-private"),
    q("M", "m", "Data hiding is achieved by declaring data members:", ["public", "private", "static", "final"], 1, "Private"),
    q("M", "m", "A local variable:", ["gets a default value", "must be initialised before use", "is shared by all objects", "is public"], 1, "No default"),
    q("M", "m", "A static variable has:", ["one copy per object", "one copy shared by all objects", "no memory", "local scope"], 1, "Class variable"),
    q("O", "h", "What is printed?", ["1", "2", "3", "0"], 2, "Static counter shared; incremented by 3 constructors", "class T {\n  static int count = 0;\n  T() { count++; }\n}\n// main:\nnew T(); new T(); new T();\nSystem.out.println(T.count);"),
    q("M", "m", "Methods used to read private data are called:", ["mutators", "accessors (getters)", "constructors", "destructors"], 1, "Getters"),
    q("M", "h", "protected members are accessible in:", ["only the class", "the package and subclasses", "nowhere", "only other packages"], 1, "Protected"),
    q("C", "h", "To prevent other classes from setting a negative balance directly, you should:", ["make balance public", "make balance private and validate in a setter", "make balance static", "remove the variable"], 1, "Encapsulation"),
    q("M", "e", "Variables declared inside a method are:", ["instance variables", "local variables", "class variables", "global variables"], 1, "Local"),
  ],
  [
    ar("m", "Encapsulation improves security of data.", "Direct access to data members can be restricted using private.", 0, "Protection"),
    q("O", "m", "What happens?", ["prints 0", "compile error — x might not be initialised", "prints garbage", "prints null"], 1, "Local variables have no default", "void f() {\n  int x;\n  System.out.println(x);\n}"),
    q("M", "e", "Which access specifier allows access from any class?", ["private", "public", "protected", "default"], 1, "public"),
    q("M", "m", "Instance variables get default values. For int it is:", ["null", "0", "1", "undefined"], 1, "0"),
    q("M", "h", "The scope of a variable declared in a for loop header (for(int i…)) is:", ["the whole class", "only within that loop", "the whole method", "global"], 1, "Block scope"),
    q("M", "m", "Setter methods are also called:", ["accessors", "mutators", "constructors", "wrappers"], 1, "Change state"),
  ]);
