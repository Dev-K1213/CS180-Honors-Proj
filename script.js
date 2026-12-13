//Lesson data:
// Each object in this array represents one Python-to-Java
// programming concept that students can learn about.
//
// Each lesson contain information this info:
// - title: The name of the concept
// - description: An explanation of the concept
// - pythonCode: An example written in Python
// - javaCode: The equivalent example written in Java


const TRAPS = [

{
    title: "Primitive Types vs. Objects",
    description: "Java distinguishes between primitive types and reference types. Python variables reference objects, and even numbers are objects. In Java, int, double, and boolean are primitives, while String and Integer are objects.",

    misconception: "Every Java variable is an object, just like every Python value is an object.",
    takeaway: "Java distinguishes between primitive types like int and double and reference types like String and Integer. Primitives are not objects.",

    pythonCode: `x = 10
y = "hello"

print(type(x))
print(type(y))

# Everything in Python is an object
print(isinstance(x, object))`,

    javaCode: `public class Main {
    public static void main(String[] args) {
        int x = 10;
        String y = "hello";
        Integer z = 10;

        System.out.println(((Object) x).getClass());
        System.out.println(y.getClass());
        System.out.println(z.getClass());
    }
}`
},

{
    title: "Pass-by-Value vs. Object References",
    description: "Python passes object references by assignment. Java always passes arguments by value, including when the value is an object reference. Both languages can mutate an object through a reference, but reassigning a parameter does not replace the caller's variable.",

    misconception: "Passing an object into a Java method allows that method to replace the original variable.",
    takeaway: "Java always passes arguments by value. For objects, the copied value is a reference, so methods can mutate the referenced object but cannot replace the caller's reference.",

    pythonCode: `def change(numbers):
    numbers.append(4)
    numbers = [100, 200]

values = [1, 2, 3]
change(values)

print(values)`,

    javaCode: `import java.util.ArrayList;

public class Main {
    static void change(ArrayList<Integer> numbers) {
        numbers.add(4);
        numbers = new ArrayList<>();
        numbers.add(100);
    }

    public static void main(String[] args) {
        ArrayList<Integer> values = new ArrayList<>();
        values.add(1);
        values.add(2);
        values.add(3);

        change(values);
        System.out.println(values);
    }
}`
},

{
    title: "Mutability and Immutable Objects",
    description: "Python lists are mutable, while strings are immutable. Java has similar distinctions: ArrayList is mutable, but String is immutable. Reassigning a variable is different from modifying the object it references.",

    misconception: "Changing a string variable modifies the original string object.",
    takeaway: "Java Strings are immutable. Operations like concatenation create a new String, while mutable objects like ArrayList can be modified in place.",

    pythonCode: `word = "hello"

# Strings cannot be modified in place
word = word + " world"

numbers = [1, 2, 3]
numbers.append(4)

print(word)
print(numbers)`,

    javaCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        String word = "hello";
        word = word + " world";

        ArrayList<Integer> numbers = new ArrayList<>();
        numbers.add(1);
        numbers.add(2);
        numbers.add(3);
        numbers.add(4);

        System.out.println(word);
        System.out.println(numbers);
    }
}`
},

{
    title: "Variable Scope and Braces",
    description: "Python uses indentation to define code blocks, while Java uses curly braces. Java also has block scope: variables declared inside a block cannot be accessed outside it.",

    misconception: "A variable declared inside an if statement or loop can be accessed anywhere in the method.",
    takeaway: "Java uses block scope. Variables declared inside a block are only accessible within that block.",

    pythonCode: `if True:
    message = "Hello"

print(message)

for i in range(3):
    number = i

print(number)`,

    javaCode: `public class Main {
    public static void main(String[] args) {
        if (true) {
            String message = "Hello";
            System.out.println(message);
        }

        // This would NOT compile:
        // System.out.println(message);
    }
}`
},

{
    title: "Default Values and Null",
    description: "Python variables can be assigned None, but Java distinguishes between null references and primitive values. Java instance fields receive default values, while local variables must be initialized before use.",

    misconception: "Java automatically initializes every variable to null or zero.",
    takeaway: "Java instance fields receive default values, but local variables must be initialized before they are used. null represents the absence of an object reference.",

    pythonCode: `x = None
numbers = [None, 10, 20]

print(x)
print(numbers)`,

    javaCode: `public class Main {
    int number;
    String name;

    public static void main(String[] args) {
        Main example = new Main();

        System.out.println(example.number);
        System.out.println(example.name);

        // A local variable must be initialized
        // before it can be used.
        // int local;
        // System.out.println(local);
    }
}`
},

{
    title: "Integer vs. Floating-Point Types",
    description: "Python integers can grow to very large sizes, and Python floats are floating-point numbers. Java requires you to choose numeric types such as int, long, float, or double, each with different ranges and precision.",

    misconception: "Java automatically handles numbers of any size and precision.",
    takeaway: "Java requires explicit numeric types such as int, long, float, and double. Each has different range and precision limitations.",

    pythonCode: `x = 100000000000000000000000
y = 5.5

print(x)
print(type(x))
print(type(y))`,

    javaCode: `public class Main {
    public static void main(String[] args) {
        long x = 1000000000000000000L;
        double y = 5.5;

        System.out.println(x);
        System.out.println(((Object) y).getClass());

        // An int cannot hold arbitrarily large numbers.
    }
}`
},

{
    title: "Method Overloading vs. Dynamic Arguments",
    description: "Python functions can accept different argument types and use default parameters. Java uses method overloading to define multiple methods with the same name but different parameter lists, and method signatures must be declared.",

    misconception: "A Java method can accept any type of argument just because Python functions can.",
    takeaway: "Java methods have declared parameter types. Method overloading lets you define multiple methods with the same name but different parameter lists.",

    pythonCode: `def describe(value):
    print(value)

describe(10)
describe("hello")
describe([1, 2, 3])`,

    javaCode: `public class Main {
    static void describe(int value) {
        System.out.println(value);
    }

    static void describe(String value) {
        System.out.println(value);
    }

    static void describe(int[] value) {
        System.out.println(java.util.Arrays.toString(value));
    }

    public static void main(String[] args) {
        describe(10);
        describe("hello");
        describe(new int[]{1, 2, 3});
    }
}`
},

{
    title: "Checked vs. Unchecked Exceptions",
    description: "Both Python and Java use try-catch-style exception handling. However, Java also has checked exceptions, which must be caught or declared with throws at compile time. Python does not enforce this requirement.",

    misconception: "If an exception can happen in Python without being declared, Java methods can also throw any exception without declaring it.",
    takeaway: "Java checked exceptions must be handled with try-catch or declared using throws. Unchecked exceptions do not have this requirement.",

    pythonCode: `def read_file():
    file = open("example.txt", "r")
    print(file.read())
    file.close()

try:
    read_file()
except FileNotFoundError:
    print("File not found!")`,

    javaCode: `import java.io.File;
import java.io.FileNotFoundException;
import java.util.Scanner;

public class Main {
    static void readFile() throws FileNotFoundException {
        File file = new File("example.txt");
        Scanner scanner = new Scanner(file);

        System.out.println(scanner.nextLine());
        scanner.close();
    }

    public static void main(String[] args) {
        try {
            readFile();
        } catch (FileNotFoundException e) {
            System.out.println("File not found!");
        }
    }
}`
},

{
    title: "Inheritance and Super",
    description: "Both languages support inheritance, but Java requires explicit inheritance declarations using extends. Java uses super to access parent-class constructors and methods, while Python uses super() with its own syntax.",

    misconception: "Java inheritance works exactly like Python inheritance, so parent constructors and methods can be accessed without explicitly using super.",
    takeaway: "Java uses extends to inherit from a class and super() to call a parent constructor. A superclass constructor must be initialized before the subclass constructor finishes.",

    pythonCode: `class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print("Animal sound")

class Dog(Animal):
    def __init__(self, name):
        super().__init__(name)

    def speak(self):
        print(self.name + " says woof!")

dog = Dog("Buddy")
dog.speak()`,

    javaCode: `class Animal {
    String name;

    Animal(String name) {
        this.name = name;
    }

    void speak() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }

    @Override
    void speak() {
        System.out.println(name + " says woof!");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog("Buddy");
        dog.speak();
    }
}`
},

{
    title: "Static vs. Instance Members",
    description: "Python typically uses class attributes and instance attributes, while Java explicitly declares static members that belong to the class rather than individual objects. Instance members belong to each object separately.",

    misconception: "A variable declared inside a Java class is automatically shared by every object created from that class.",
    takeaway: "Java instance variables belong to individual objects. Static variables belong to the class and are shared across its instances.",

    pythonCode: `class Counter:
    total = 0

    def __init__(self):
        self.count = 0
        Counter.total += 1

a = Counter()
b = Counter()

a.count += 1

print(a.count)
print(b.count)
print(Counter.total)`,

    javaCode: `class Counter {
    static int total = 0;
    int count = 0;

    Counter() {
        total++;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();

        a.count++;

        System.out.println(a.count);
        System.out.println(b.count);
        System.out.println(Counter.total);
    }
}`
},

{
    title: "Inheritance and Method Overriding",
    description: "Both languages support inheritance, but Java requires explicit class relationships and method signatures. Java also uses access modifiers and @Override to help enforce correct overriding.",

    misconception: "I can override a parent method in Java just as flexibly as I can in Python.",

    takeaway: "Java requires compatible method signatures when overriding methods. The @Override annotation helps the compiler detect mistakes.",

    pythonCode: `class Animal:
    def speak(self):
        print("Animal sound")

class Dog(Animal):
    def speak(self):
        print("Bark")

animal = Dog()
animal.speak()`,

    javaCode: `class Animal {
    void speak() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void speak() {
        System.out.println("Bark");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal animal = new Dog();
        animal.speak();
    }
}`
},


{
    title: "Generics and Type Erasure",
    description: "Python lists can contain values of different types. Java generics let collections enforce a particular reference type at compile time. Java implements generics through type erasure, so generic type information is generally not available at runtime.",

    misconception: "An ArrayList is just like a Python list and can hold anything without considering its type.",

    takeaway: "Use generics such as ArrayList<String> to enforce type safety. Java checks generic types during compilation, but generally erases those type parameters at runtime.",

    pythonCode: `values = [10, "hello", 3.14, True]

for value in values:
    print(value, type(value))`,

    javaCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();

        names.add("Alice");
        names.add("Bob");

        // This will not compile:
        // names.add(42);

        for (String name : names) {
            System.out.println(name);
        }
    }
}`
},


{
    title: "Static Binding vs. Dynamic Dispatch",
    description: "Python methods are dynamically dispatched based on the object's actual class. Java instance methods support dynamic dispatch, but static methods are resolved using the declared reference type.",

    misconception: "If a child class defines a method with the same name as its parent, Java always executes the child's version.",

    takeaway: "Overridden instance methods use runtime polymorphism. Static methods are hidden rather than overridden and are resolved using the reference's declared type.",

    pythonCode: `class Parent:
    def show(self):
        print("Parent")

class Child(Parent):
    def show(self):
        print("Child")

obj = Child()
obj.show()`,

    javaCode: `class Parent {
    static void show() {
        System.out.println("Parent");
    }
}

class Child extends Parent {
    static void show() {
        System.out.println("Child");
    }
}

public class Main {
    public static void main(String[] args) {
        Parent obj = new Child();

        obj.show();
        Child.show();
    }
}`
},


{
    title: "Equality, Hashing, and Object Identity",
    description: "Python classes can customize equality with __eq__. Java classes can customize equality with equals() and hashCode(). Without overriding equals(), Java compares object identity by default.",

    misconception: "Two Java objects with identical fields are automatically equal, just like dictionaries or lists with the same contents.",

    takeaway: "Override equals() to define logical equality and hashCode() consistently when objects will be used in hash-based collections such as HashMap and HashSet.",

    pythonCode: `class Student:
    def __init__(self, name):
        self.name = name

    def __eq__(self, other):
        return isinstance(other, Student) and self.name == other.name

a = Student("Alex")
b = Student("Alex")

print(a == b)
print(a is b)`,

    javaCode: `class Student {
    String name;

    Student(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Alex");
        Student b = new Student("Alex");

        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}`
}



];

//LEARNING PATH DATA

const MODULES = [
    {
        title: "Module 1: Java Foundations",
        description: "Learn how Java handles data, variables, and references.",
        start: 0,
        end: 4
    },
    {
        title: "Module 2: Working with Java",
        description: "Explore numbers, methods, and exception handling.",
        start: 4,
        end: 8
    },
    {
        title: "Module 3: Object-Oriented Programming",
        description: "Understand classes, inheritance, and polymorphism.",
        start: 8,
        end: 11
    },
    {
        title: "Module 4: Advanced Java Concepts",
        description: "Explore generics, method dispatch, and object equality.",
        start: 11,
        end: 14
    }
];

//Lesson Arrays
const LESSON_DETAILS = [
    {
        objectives: [
            "Identify Java primitive and reference types.",
            "Understand how Java differs from Python's type system.",
            "Recognize when a value is an object."
        ],
        practice: "Declare an int, a double, a boolean, and a String. Print each variable and identify its type."
    },
    {
        objectives: [
            "Understand how Java passes arguments to methods.",
            "Distinguish an object from the reference pointing to it.",
            "Explain why reassigning a parameter does not replace the caller's variable."
        ],
        practice: "Write a method that adds an element to an ArrayList, then reassigns its parameter. Observe what happens to the original list."
    },
    {
        objectives: [
            "Distinguish mutable and immutable objects.",
            "Understand why Java Strings cannot be changed in place.",
            "Recognize the difference between modifying and reassigning an object."
        ],
        practice: "Create a String and an ArrayList. Change both and observe which operations modify an existing object."
    },
    {
        objectives: [
            "Understand Java block scope.",
            "Identify where local variables can be accessed.",
            "Compare Python indentation with Java braces."
        ],
        practice: "Declare a variable inside an if block. Try accessing it outside the block and observe the compiler behavior."
    },
    {
        objectives: [
            "Understand Java's default field values.",
            "Distinguish null from primitive values.",
            "Explain why local variables must be initialized."
        ],
        practice: "Create a class with an int, double, boolean, and String field. Print their default values."
    },
    {
        objectives: [
            "Understand the differences between int, long, float, and double.",
            "Explain integer division.",
            "Use casting to control numeric calculations."
        ],
        practice: "Calculate 5 divided by 2 and make sure the result is 2.5 rather than 2."
    },
    {
        objectives: [
            "Understand Java method signatures.",
            "Learn how method overloading works.",
            "Recognize how Java selects an overloaded method."
        ],
        practice: "Create two methods named calculateArea: one that accepts an int and another that accepts a double."
    },
    {
        objectives: [
            "Understand checked and unchecked exceptions.",
            "Learn how try-catch works in Java.",
            "Use throws to declare a checked exception."
        ],
        practice: "Write a method that reads a file and handles a possible FileNotFoundException."
    },
    {
        objectives: [
            "Understand parent and child classes.",
            "Use extends to inherit from another class.",
            "Use super to call a parent constructor."
        ],
        practice: "Create a Vehicle class and a Car subclass. Give Vehicle a constructor that accepts a name."
    },
    {
        objectives: [
            "Understand static and instance variables.",
            "Learn what belongs to a class versus an individual object.",
            "Recognize when to use static methods."
        ],
        practice: "Create a Counter class with a static variable that tracks the number of objects created."
    },
    {
        objectives: [
            "Understand method overriding.",
            "Use the @Override annotation.",
            "Explain polymorphism using parent-class references."
        ],
        practice: "Create an Animal class and Dog and Cat subclasses that override a speak() method."
    },
    {
        objectives: [
            "Understand why Java uses generics.",
            "Use generic collections to enforce type safety.",
            "Explain type erasure at a basic level."
        ],
        practice: "Create an ArrayList<String> and a generic Box<T> class that can store different types of values."
    },
    {
        objectives: [
            "Understand static binding and dynamic dispatch.",
            "Distinguish method hiding from method overriding.",
            "Predict which method Java executes."
        ],
        practice: "Create a parent and child class with both static and overridden instance methods. Predict their outputs."
    },
    {
        objectives: [
            "Understand the difference between == and equals().",
            "Learn why hashCode() matters.",
            "Understand how HashSet uses equals() and hashCode()."
        ],
        practice: "Create a Student class that considers two students with the same name equal. Override both equals() and hashCode()."
    }
];


//Lesson quizes
const LESSON_QUIZZES = [
    [
        { q: "Which of these is a Java primitive type?", options: ["String", "Integer", "int", "ArrayList"], answer: 2, explanation: "int is a primitive type. String, Integer, and ArrayList are reference types." },
        { q: "Which statement about Java is correct?", options: ["Every value is an object.", "Java requires declared variable types.", "Variables never have types.", "Java uses Python's dynamic typing."], answer: 1, explanation: "Java is statically typed, meaning variables have declared types." },
        { q: "Which is a reference type?", options: ["boolean", "double", "char", "String"], answer: 3, explanation: "String is a class, so String variables hold object references." }
    ],
    [
        { q: "How does Java pass arguments to methods?", options: ["Always by reference", "Always by value", "Only primitives by value", "It depends on the method"], answer: 1, explanation: "Java always passes arguments by value. For objects, the copied value is a reference." },
        { q: "What happens when a method modifies an ArrayList passed to it?", options: ["The original list can change.", "The original list is automatically copied.", "The program always crashes.", "The list becomes null."], answer: 0, explanation: "The copied reference points to the same object, so the method can modify it." },
        { q: "What happens when a method reassigns its object parameter?", options: ["The caller's variable is reassigned.", "The original object is deleted.", "Only the local parameter is reassigned.", "Java throws an exception."], answer: 2, explanation: "The method changes its own copy of the reference, not the caller's reference." }
    ],
    [
        { q: "Which Java type is immutable?", options: ["ArrayList", "String", "StringBuilder", "Array"], answer: 1, explanation: "String objects cannot be modified after they are created." },
        { q: "What does numbers.add(4) do to an ArrayList?", options: ["Creates a completely unrelated list.", "Modifies the existing list.", "Makes the list immutable.", "Deletes the list."], answer: 1, explanation: "ArrayList is mutable, so add() changes the existing object." },
        { q: "What does word.toUpperCase() do?", options: ["Changes the original String.", "Deletes the original String.", "Returns a new String.", "Converts the String into an int."], answer: 2, explanation: "String methods return a new String because String objects are immutable." }
    ],
    [
        { q: "What defines a block in Java?", options: ["Parentheses", "Curly braces", "Quotation marks", "Semicolons"], answer: 1, explanation: "Curly braces define blocks of code and their scope." },
        { q: "Can you access a local variable declared inside an if block outside that block?", options: ["Yes, always", "Only if it is an int", "No", "Only in static methods"], answer: 2, explanation: "A variable declared inside a block is only accessible within that block." },
        { q: "What does Python use to organize code blocks?", options: ["Curly braces", "Indentation", "Semicolons", "Access modifiers"], answer: 1, explanation: "Python uses indentation to define blocks." }
    ],
    [
        { q: "What is the default value of an int instance field?", options: ["null", "1", "0", "Undefined"], answer: 2, explanation: "Java initializes int instance fields to 0." },
        { q: "What is the default value of a reference-type instance field?", options: ["0", "false", "null", "An empty object"], answer: 2, explanation: "Reference fields default to null." },
        { q: "Can a local variable be used before it is initialized?", options: ["Yes", "No", "Only if it is an int", "Only in a constructor"], answer: 1, explanation: "Java requires local variables to be definitely assigned before use." }
    ],
    [
        { q: "What is the result of 5 / 2 when both operands are integers?", options: ["2", "2.5", "3", "An error"], answer: 0, explanation: "Integer division discards the fractional portion." },
        { q: "Which expression produces a floating-point division result?", options: ["5 / 2", "(double) 5 / 2", "5 % 2", "5 * 2"], answer: 1, explanation: "Casting one operand to double makes the division floating-point." },
        { q: "Which type is generally used for decimal values with double precision?", options: ["int", "boolean", "double", "char"], answer: 2, explanation: "double is Java's standard double-precision floating-point type." }
    ],
    [
        { q: "What is method overloading?", options: ["Using the same method name with different parameter lists", "Creating two classes with the same name", "Changing a method's return type only", "Calling a method repeatedly"], answer: 0, explanation: "Overloaded methods share a name but have different parameter lists." },
        { q: "Can two methods differ only by return type?", options: ["Yes", "No", "Only if both are static", "Only in subclasses"], answer: 1, explanation: "Java cannot distinguish overloaded methods using only their return types." },
        { q: "What helps Java choose an overloaded method?", options: ["The method's comments", "The parameter types and arguments", "The variable's name", "The order of methods in the file"], answer: 1, explanation: "The compiler selects a compatible overload based on the arguments and method signatures." }
    ],
    [
        { q: "What must you do with a checked exception?", options: ["Ignore it", "Catch it or declare it", "Convert it into a String", "Make the method static"], answer: 1, explanation: "Java requires checked exceptions to be caught or declared with throws." },
        { q: "Is NullPointerException checked or unchecked?", options: ["Checked", "Unchecked", "Neither", "Both"], answer: 1, explanation: "NullPointerException is a RuntimeException and is unchecked." },
        { q: "What does throws do in a method declaration?", options: ["Handles an exception automatically", "Declares an exception the method may pass to its caller", "Prevents all exceptions", "Restarts the method"], answer: 1, explanation: "throws declares exceptions that callers may need to handle." }
    ],
    [
        { q: "Which keyword establishes class inheritance in Java?", options: ["inherits", "extends", "super", "implements"], answer: 1, explanation: "A class uses extends to inherit from another class." },
        { q: "What does super() call inside a constructor?", options: ["The current object's method", "The parent-class constructor", "A static method", "The main method"], answer: 1, explanation: "super() invokes a superclass constructor." },
        { q: "Can a subclass directly access a private field declared in its parent?", options: ["Yes, always", "No", "Only if the field is static", "Only from main"], answer: 1, explanation: "Private fields cannot be accessed directly by subclasses. A parent class can expose appropriate methods instead." }
    ],
    [
        { q: "What does a static variable belong to?", options: ["One individual object", "The class", "A constructor only", "A method parameter"], answer: 1, explanation: "A static variable belongs to the class and is shared across its instances." },
        { q: "Can a static method directly access an instance variable?", options: ["Yes, always", "No, not without an object reference", "Only if it is public", "Only in main"], answer: 1, explanation: "A static method has no implicit this object, so it needs an object reference to access instance members." },
        { q: "Which is the usual way to call a static method?", options: ["ClassName.methodName()", "this.methodName()", "new methodName()", "super.methodName()"], answer: 0, explanation: "Calling a static method through its class name makes its class-level behavior clear." }
    ],
    [
        { q: "What does @Override do?", options: ["Creates a new class", "Tells the compiler a method is intended to override a parent method", "Makes a method static", "Prevents inheritance"], answer: 1, explanation: "@Override helps the compiler detect mistakes in intended method overrides." },
        { q: "What happens when a child class overrides an instance method?", options: ["The parent method is deleted.", "The child implementation can run for a child object.", "The method becomes static.", "The program cannot compile."], answer: 1, explanation: "Java uses dynamic dispatch to select the overridden method based on the actual object." },
        { q: "Can an override change the method's parameter types?", options: ["Yes, that is always overriding.", "No, changing parameters creates an overload instead.", "Only for static methods.", "Only for constructors."], answer: 1, explanation: "An override must have a compatible signature. Changing parameters generally creates an overload." }
    ],
    [
        { q: "Why use ArrayList<String>?", options: ["It allows every type.", "It enforces String elements at compile time.", "It makes the list immutable.", "It prevents all runtime errors."], answer: 1, explanation: "Generics let the compiler check that only compatible values are added." },
        { q: "What is type erasure?", options: ["Deleting all objects", "Removing generic type parameters from most runtime representations", "Removing methods during compilation", "Converting Java into Python"], answer: 1, explanation: "Java generally erases generic type parameters when compiling to bytecode." },
        { q: "Which check is legal?", options: ["obj instanceof ArrayList<String>", "obj instanceof ArrayList<?>", "obj instanceof T<String>", "obj instanceof String<Integer>"], answer: 1, explanation: "ArrayList<?> is reifiable, so it can be used with instanceof." }
    ],
    [
        { q: "Are static methods overridden in Java?", options: ["Yes", "No, they are hidden", "Only in interfaces", "Only when public"], answer: 1, explanation: "Static methods are hidden, not overridden." },
        { q: "What determines which overridden instance method runs?", options: ["The actual object's class", "The variable's name", "The source file name", "The reference's declared type only"], answer: 0, explanation: "Dynamic dispatch chooses an overridden instance method using the actual object type at runtime." },
        { q: "Animal animal = new Dog(); animal.speak(); Which implementation runs if Dog overrides speak()?", options: ["Animal's implementation", "Dog's implementation", "Both", "Neither"], answer: 1, explanation: "The actual object is a Dog, so dynamic dispatch selects Dog's overridden method." }
    ],
    [
        { q: "What does == compare for object references?", options: ["Whether their fields match", "Whether they refer to the same object", "Whether their hash codes match", "Whether their classes have the same name"], answer: 1, explanation: "For references, == checks object identity." },
        { q: "What is equals() commonly used for?", options: ["Comparing logical equality", "Creating objects", "Converting objects to integers", "Finding a class's parent"], answer: 0, explanation: "equals() can be overridden to define when two objects should be considered logically equal." },
        { q: "If a.equals(b) is true, what must be true?", options: ["a and b must be the same object", "Their hash codes must be equal", "Their hash codes must be different", "They must have different classes"], answer: 1, explanation: "The equals/hashCode contract requires equal objects to have equal hash codes." }
    ]
];

//Page Elements + Progress

const lessonList = document.getElementById("content");
const navigation = document.getElementById("nav");

const STORAGE_KEY = "pythonJavaLearningProgress";

function loadProgress() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
        return {};
    }
}

let progress = loadProgress();

function saveProgress() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
        console.warn("Could not save learning progress:", error);
    }
}

function isCompleted(index) {
    return progress[index]?.completed === true;
}

function completedCount() {
    return TRAPS.filter((trap, index) => isCompleted(index)).length;
}

function updateProgressDisplay() {
    const count = completedCount();
    const percentage = Math.round((count / TRAPS.length) * 100);

    const countElement = document.getElementById("progress-count");
    const barElement = document.getElementById("course-progress-bar");
    const percentElement = document.getElementById("progress-percent");

    if (countElement) {
        countElement.textContent = `${count} of ${TRAPS.length} lessons completed`;
    }

    if (barElement) {
        barElement.style.width = `${percentage}%`;
    }

    if (percentElement) {
        percentElement.textContent = `${percentage}%`;
    }

    document.querySelectorAll(".module-progress").forEach(element => {
        const start = Number(element.dataset.start);
        const end = Number(element.dataset.end);

        let completed = 0;

        for (let i = start; i < end; i++) {
            if (isCompleted(i)) completed++;
        }

        element.textContent = `${completed}/${end - start} completed`;
    });

    document.querySelectorAll(".module-lesson-link").forEach(link => {
        const index = Number(link.dataset.lessonIndex);
        const status = link.querySelector(".nav-status");

        if (status) {
            status.textContent = isCompleted(index) ? "✓" : "";
        }

        link.classList.toggle("completed", isCompleted(index));
    });

    document.querySelectorAll(".lesson-card").forEach(card => {
    const index = Number(card.id.replace("lesson-", ""));
    const status = card.querySelector(".lesson-status");

    if (status) {
        status.textContent = isCompleted(index)
            ? "✓ Completed"
            : "Not completed";

        status.classList.toggle("completed", isCompleted(index));
    }
});
}


//Python Execution

let pyodide = null;

async function initializePython() {
    try {
        pyodide = await loadPyodide();
        console.log("Python environment is ready");
    } catch (error) {
        console.error("Failed to initialize Python:", error);
    }
}

initializePython();


//Helper funcs

function createElement(tag, text = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
}

function showOutput(element, output) {
    element.textContent = output;
}


//Run Python

async function runPython(source, outputElement, runButton) {
    if (!pyodide) {
        showOutput(outputElement, "Python is still loading. Please try again shortly.");
        return;
    }

    if (runButton) runButton.disabled = true;

    let output = "";

    try {
        pyodide.setStdout({
            batched: text => {
                output += text + "\n";
            }
        });

        const result = await pyodide.runPythonAsync(source);

        if (result !== undefined && result !== null) {
            output += String(result);
        }

        showOutput(outputElement, output || "Program finished with no output.");
    } catch (error) {
        showOutput(outputElement, "Error: " + error.message);
    } finally {
        if (runButton) runButton.disabled = false;
    }
}


//Run Java

async function runJava(source, outputElement, runButton) {
    if (runButton) runButton.disabled = true;

    showOutput(outputElement, "Compiling and running Java...");

    try {
        const response = await fetch(
            "https://ce.judge0.com/submissions?base64_encoded=false&wait=true",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    source_code: source,
                    language_id: 62
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || `Judge0 returned HTTP ${response.status}`);
        }

        const output =
            result.stdout ||
            result.compile_output ||
            result.stderr ||
            result.message ||
            result.status?.description ||
            "Program finished with no output.";

        showOutput(outputElement, output);
    } catch (error) {
        showOutput(outputElement, "Unable to run Java: " + error.message);
    } finally {
        if (runButton) runButton.disabled = false;
    }
}


// ============================================================
// 8. CODE EDITOR PANELS
// ============================================================

function createCodePanel(language, initialCode) {
    const panel = document.createElement("div");
    panel.className = `code-panel ${language}-panel`;

    const heading = createElement(
        "h3",
        language === "python" ? "Python" : "Java"
    );
    heading.className = "code-panel-heading";

    const editor = document.createElement("textarea");
    editor.className = "code-editor";
    editor.value = initialCode;
    editor.spellcheck = false;
    editor.setAttribute("aria-label", `${language} code editor`);

    const actions = document.createElement("div");
    actions.className = "code-actions";

    const runButton = createElement("button", "▶ Run");
    runButton.className = "btn run";

    const copyButton = createElement("button", "Copy");
    copyButton.className = "btn";

    const resetButton = createElement("button", "Reset");
    resetButton.className = "btn";

    const outputBox = document.createElement("div");
    outputBox.className = "output";

    const outputHeading = createElement("div", "OUTPUT");
    outputHeading.className = "output-heading";

    const outputElement = document.createElement("pre");
    outputElement.textContent = "Run the code to see its output.";

    outputBox.append(outputHeading, outputElement);

    runButton.addEventListener("click", () => {
        if (language === "python") {
            runPython(editor.value, outputElement, runButton);
        } else {
            runJava(editor.value, outputElement, runButton);
        }
    });

    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(editor.value);
            copyButton.textContent = "Copied!";

            setTimeout(() => {
                copyButton.textContent = "Copy";
            }, 1500);
        } catch (error) {
            showOutput(outputElement, "Unable to copy code: " + error.message);
        }
    });

    resetButton.addEventListener("click", () => {
        editor.value = initialCode;
        showOutput(outputElement, "Code reset. Run the code to see its output.");
    });

    editor.addEventListener("keydown", event => {
        if (event.key === "Tab") {
            event.preventDefault();
            editor.setRangeText(
                "    ",
                editor.selectionStart,
                editor.selectionEnd,
                "end"
            );
        }

        if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
            event.preventDefault();
            runButton.click();
        }
    });

    actions.append(runButton, copyButton, resetButton);
    panel.append(heading, editor, actions, outputBox);

    return panel;
}


//Lesson quiz

function renderLessonQuiz(index) {
    const quiz = LESSON_QUIZZES[index];

    const section = document.createElement("section");
    section.className = "lesson-quiz";

    const heading = createElement("h3", "Knowledge Check");
    const intro = createElement(
        "p",
        "Answer all three questions. You need at least two correct answers to complete this lesson."
    );

    section.append(heading, intro);

    const questionElements = [];

    quiz.forEach((question, questionIndex) => {
        const questionBox = document.createElement("div");
        questionBox.className = "quiz-question";

        const questionTitle = createElement(
            "h4",
            `${questionIndex + 1}. ${question.q}`
        );

        const options = document.createElement("div");
        options.className = "lesson-quiz-options";

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            label.className = "lesson-quiz-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `lesson-${index}-question-${questionIndex}`;
            radio.value = optionIndex;

            const text = createElement("span", option);

            label.append(radio, text);
            options.appendChild(label);
        });

        const feedback = document.createElement("p");
        feedback.className = "question-feedback";
        feedback.hidden = true;

        questionBox.append(questionTitle, options, feedback);
        section.appendChild(questionBox);

        questionElements.push({
            box: questionBox,
            options,
            feedback
        });
    });

    const submitButton = createElement("button", "Check Answers");
    submitButton.className = "btn run quiz-submit";

    const result = document.createElement("div");
    result.className = "quiz-result";
    result.hidden = true;

    section.append(submitButton, result);

    submitButton.addEventListener("click", () => {
        let score = 0;
        let answered = 0;

        questionElements.forEach((item, questionIndex) => {
            const selected = item.options.querySelector("input:checked");

            if (!selected) {
                item.box.classList.add("unanswered");
                return;
            }

            answered++;

            const selectedAnswer = Number(selected.value);
            const correctAnswer = quiz[questionIndex].answer;
            const isCorrect = selectedAnswer === correctAnswer;

            if (isCorrect) score++;

            item.box.classList.remove("unanswered");
            item.feedback.hidden = false;
            item.feedback.textContent =
                (isCorrect ? "Correct! " : `Incorrect. Correct answer: ${quiz[questionIndex].options[correctAnswer]}. `) +
                quiz[questionIndex].explanation;

            item.feedback.className =
                `question-feedback ${isCorrect ? "correct" : "incorrect"}`;

            item.options.querySelectorAll("input").forEach(input => {
                input.disabled = true;
            });
        });

        if (answered !== quiz.length) {
            result.hidden = false;
            result.className = "quiz-result incomplete";
            result.textContent = "Please answer all three questions before submitting.";
            return;
        }

        const passed = score >= 2;

        result.hidden = false;
        result.className = `quiz-result ${passed ? "passed" : "failed"}`;
        result.textContent = `You scored ${score} out of ${quiz.length}. ` +
            (passed
                ? "Lesson completed! You can move on to the next lesson."
                : "You need at least 2 correct answers. Review the explanations and try again.");

        if (passed) {
            const oldBest = progress[index]?.bestScore || 0;

            progress[index] = {
                completed: true,
                bestScore: Math.max(oldBest, score)
            };

            saveProgress();
            updateProgressDisplay();

            submitButton.disabled = true;
            submitButton.textContent = "Lesson Completed";

            const nextButton = createElement(
                "a",
                index === TRAPS.length - 1
                    ? "Finish Learning Path →"
                    : "Continue to Next Lesson →"
            );

            nextButton.className = "next-lesson-button";
            nextButton.href = index === TRAPS.length - 1
                ? "quiz.html"
                : `#lesson-${index + 1}`;

            result.appendChild(nextButton);
} else {
    const retryButton = createElement("button", "Try Quiz Again");
    retryButton.className = "btn run quiz-submit";

    retryButton.addEventListener("click", () => {
        section.replaceWith(renderLessonQuiz(index));
    });

    submitButton.replaceWith(retryButton);
}
    });

    // If the lesson was completed earlier show best score.
    if (isCompleted(index)) {
        const savedScore = progress[index].bestScore || 0;

        const completedNote = createElement(
            "p",
            `Previously completed. Best score: ${savedScore}/3. You can retake this quiz to practice.`
        );

        completedNote.className = "completed-note";
        section.insertBefore(completedNote, submitButton);
    }

    return section;
}


//Rendering

function renderLesson(trap, index) {
    const details = LESSON_DETAILS[index];

    const card = document.createElement("section");
    card.className = "lesson-card";
    card.id = `lesson-${index}`;

    const header = document.createElement("div");
    header.className = "lesson-header";

    const lessonNumber = createElement("span", `LESSON ${index + 1}`);
    lessonNumber.className = "lesson-number";

    const status = createElement(
        "span",
        isCompleted(index) ? "✓ Completed" : "Not completed"
    );
    status.className = `lesson-status ${isCompleted(index) ? "completed" : ""}`;

    header.append(lessonNumber, status);

    const title = createElement("h2", trap.title);
    const description = createElement("p", trap.description);

    const objectives = document.createElement("div");
    objectives.className = "lesson-section";

    objectives.appendChild(createElement("h3", "Learning Objectives"));

    const objectiveList = document.createElement("ul");

    details.objectives.forEach(objective => {
        objectiveList.appendChild(createElement("li", objective));
    });

    objectives.appendChild(objectiveList);

    const misconception = document.createElement("div");
    misconception.className = "misconception";
    misconception.appendChild(
        createElement("strong", "Common misconception")
    );
    misconception.appendChild(createElement("p", trap.misconception));

    const comparison = document.createElement("div");
    comparison.className = "lesson-section";

    comparison.appendChild(createElement("h3", "Compare Python and Java"));

    const panels = document.createElement("div");
    panels.className = "compare";

    panels.append(
        createCodePanel("python", trap.pythonCode),
        createCodePanel("java", trap.javaCode)
    );

    comparison.appendChild(panels);

    const takeaway = document.createElement("div");
    takeaway.className = "takeaway";
    takeaway.appendChild(createElement("strong", "Key takeaway"));
    takeaway.appendChild(createElement("p", trap.takeaway));

    const practice = document.createElement("div");
    practice.className = "practice-box";
    practice.appendChild(createElement("h3", "Try It Yourself"));
    practice.appendChild(createElement("p", details.practice));

    const quiz = renderLessonQuiz(index);

    const footer = document.createElement("div");
    footer.className = "lesson-footer";

    if (index > 0) {
        const previous = createElement("a", "← Previous Lesson");
        previous.href = `#lesson-${index - 1}`;
        previous.className = "lesson-navigation-button";
        footer.appendChild(previous);
    }

    if (index < TRAPS.length - 1) {
        const next = createElement("a", "Next Lesson →");
        next.href = `#lesson-${index + 1}`;
        next.className = "lesson-navigation-button";
        footer.appendChild(next);
    } else {
        const finalQuiz = createElement("a", "Take Final Coding Quiz →");
        finalQuiz.href = "quiz.html";
        finalQuiz.className = "lesson-navigation-button";
        footer.appendChild(finalQuiz);
    }

    card.append(
        header,
        title,
        description,
        objectives,
        misconception,
        comparison,
        takeaway,
        practice,
        quiz,
        footer
    );

    return card;
}

//Building the page

function renderCourseOverview() {
    const overview = document.createElement("section");
    overview.className = "course-overview";

    const eyebrow = createElement("p", "YOUR LEARNING PATH");
    eyebrow.className = "lesson-number";

    const title = createElement("h2", "Learn Java by Understanding Python");
    const description = createElement(
        "p",
        "Follow the four modules in order. Each lesson introduces a concept, compares Python and Java, gives you an opportunity to practice, and ends with a short quiz."
    );

    const progressRow = document.createElement("div");
    progressRow.className = "progress-row";

    const count = createElement("span", "0 of 14 lessons completed");
    count.id = "progress-count";

    const percent = createElement("span", "0%");
    percent.id = "progress-percent";

    progressRow.append(count, percent);

    const track = document.createElement("div");
    track.className = "course-progress-track";

    const bar = document.createElement("div");
    bar.id = "course-progress-bar";
    bar.className = "course-progress-bar";

    track.appendChild(bar);

    overview.append(eyebrow, title, description, progressRow, track);

    lessonList.appendChild(overview);
}

function buildCourse() {
    lessonList.innerHTML = "";
    navigation.innerHTML = "";

    renderCourseOverview();

    MODULES.forEach((module, moduleIndex) => {
        const moduleGroup = document.createElement("div");
        moduleGroup.className = "module-group";

        const moduleHeading = createElement("h3", module.title);
        moduleHeading.className = "module-nav-heading";

        const moduleProgress = createElement("span", "");
        moduleProgress.className = "module-progress";
        moduleProgress.dataset.start = module.start;
        moduleProgress.dataset.end = module.end;

        moduleHeading.appendChild(moduleProgress);
        moduleGroup.appendChild(moduleHeading);

        for (let index = module.start; index < module.end; index++) {
            const trap = TRAPS[index];

            const navLink = createElement("a", trap.title);
            navLink.href = `#lesson-${index}`;
            navLink.className = "lesson-nav-link module-lesson-link";
            navLink.dataset.lessonIndex = index;

            const navText = createElement("span", trap.title);
            const navStatus = createElement(
                "span",
                isCompleted(index) ? "✓" : ""
            );

            navStatus.className = "nav-status";

            navLink.innerHTML = "";
            navLink.append(navText, navStatus);
            moduleGroup.appendChild(navLink);

            lessonList.appendChild(renderLesson(trap, index));
        }

        navigation.appendChild(moduleGroup);
    });

    updateProgressDisplay();
}


//Highlight current lesson

let lessonObserver = null;

function observeLessons() {
    if (!("IntersectionObserver" in window)) return;

    if (lessonObserver) {
        lessonObserver.disconnect();
    }

    lessonObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const index = Number(entry.target.id.replace("lesson-", ""));

            document.querySelectorAll(".module-lesson-link").forEach(link => {
                link.classList.toggle(
                    "active",
                    Number(link.dataset.lessonIndex) === index
                );
            });
        });
    }, {
        threshold: 0.2,
        rootMargin: "-10% 0px -55% 0px"
    });

    document.querySelectorAll(".lesson-card").forEach(card => {
        lessonObserver.observe(card);
    });
}


//Commence Learning
buildCourse();
observeLessons();