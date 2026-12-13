//Challenge questions

const CHALLENGES = [

    {
        title: "Primitive Types vs. Objects",
        description: "Declare an int variable named age with a value of 18 and a String variable named name with a value of \"Alex\". Print both variables on separate lines.",
        starterCode: `public class Main {
    public static void main(String[] args) {
        // TODO: Declare your variables

        int age = 0;
        String name = "";

        System.out.println(age);
        System.out.println(name);
    }
}`,
        expectedOutput: "18\nAlex",
        hint: "Use int for whole numbers and String for text.",
        explanation: "Java requires variables to have declared types. int is a primitive type, while String is a reference type."
    },

    {
        title: "Pass-by-Value vs. Object References",
        description: "Complete the change method. It should add 4 to the original ArrayList, then reassign the parameter to a new list. The original list should still contain 1, 2, 3, and 4.",
        starterCode: `import java.util.ArrayList;

public class Main {

    static void change(ArrayList<Integer> numbers) {
        // TODO: Add 4 to the list

        // TODO: Reassign numbers to a new ArrayList
    }

    public static void main(String[] args) {
        ArrayList<Integer> values = new ArrayList<>();

        values.add(1);
        values.add(2);
        values.add(3);

        change(values);

        System.out.println(values);
    }
}`,
        expectedOutput: "[1, 2, 3, 4]",
        hint: "Use numbers.add(4), then assign numbers = new ArrayList<>();",
        explanation: "Java passes a copy of the object reference. Mutating the referenced object affects the original, but reassigning the local parameter does not."
    },

    {
        title: "Mutability and Immutable Objects",
        description: "Create a String named word with the value \"Java\". Concatenate \" Programming\" to it. Then create an ArrayList containing 1, 2, and 3, and add 4. Print both.",
        starterCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        String word = "Java";

        // TODO: Concatenate " Programming"

        ArrayList<Integer> numbers = new ArrayList<>();

        numbers.add(1);
        numbers.add(2);
        numbers.add(3);

        // TODO: Add 4

        System.out.println(word);
        System.out.println(numbers);
    }
}`,
        expectedOutput: "Java Programming\n[1, 2, 3, 4]",
        hint: "Strings can be reassigned after concatenation. ArrayLists can be modified with add().",
        explanation: "String objects are immutable, so concatenation creates a new String. ArrayList is mutable, so elements can be added to the existing object."
    },

    {
        title: "Variable Scope and Braces",
        description: "Declare a String variable named message outside the if statement. Assign it the value \"Hello Java\" inside the block, then print it after the block.",
        starterCode: `public class Main {
    public static void main(String[] args) {

        // TODO: Declare message here

        if (true) {
            // TODO: Assign "Hello Java" to message
        }

        // TODO: Print message here
    }
}`,
        expectedOutput: "Hello Java",
        hint: "A variable declared outside a block can be accessed inside that block and after it.",
        explanation: "Java uses block scope. Declaring the variable outside the if block allows it to be accessed both inside and outside."
    },

    {
        title: "Default Values and Null",
        description: "Create an instance of the Main class and print its number and name fields. The expected output should demonstrate Java's default field values.",
        starterCode: `public class Main {

    int number;
    String name;

    public static void main(String[] args) {
        // TODO: Create a Main object

        // TODO: Print its number field

        // TODO: Print its name field
    }
}`,
        expectedOutput: "0\nnull",
        hint: "Use new Main() to create an object, then access its fields using dot notation.",
        explanation: "Java initializes instance fields automatically. int fields default to 0, while reference fields default to null. Local variables do not receive these defaults."
    },

    {
        title: "Integer vs. Floating-Point Types",
        description: "Declare a long variable named population with the value 9000000000 and a double variable named average with the value 5.5. Print both.",
        starterCode: `public class Main {
    public static void main(String[] args) {

        // TODO: Declare a long variable

        // TODO: Declare a double variable

        System.out.println(population);
        System.out.println(average);
    }
}`,
        expectedOutput: "9000000000\n5.5",
        hint: "A long literal needs an L suffix. Use double for decimal values.",
        explanation: "Java uses fixed-size numeric types. A long can store larger whole numbers than an int, while double stores double-precision floating-point values."
    },

    {
        title: "Method Overloading",
        description: "Create two methods named describe: one accepting an int and one accepting a String. Each method should print its argument. Call both methods from main.",
        starterCode: `public class Main {

    // TODO: Create describe(int value)

    // TODO: Create describe(String value)

    public static void main(String[] args) {
        describe(42);
        describe("Hello");
    }
}`,
        expectedOutput: "42\nHello",
        hint: "Both methods can have the same name as long as their parameter types differ.",
        explanation: "Method overloading allows multiple methods to share a name with different parameter lists. Java selects the appropriate method based on the arguments."
    },

    {
        title: "Checked vs. Unchecked Exceptions",
        description: "Complete the program so that readData() declares that it may throw IOException. Handle that checked exception in main using try-catch. The provided StringReader supplies the text \"Java\".",
        starterCode: `import java.io.*;

public class Main {

    static String readData() throws IOException {
        BufferedReader reader = new BufferedReader(
            new StringReader("Java")
        );

        // TODO: Return the first line
        return "";
    }

    public static void main(String[] args) {
        try {
            System.out.println(readData());
        } catch (IOException e) {
            // TODO: Print "Could not read data"
        }
    }
}`,
        expectedOutput: "Java",
        hint: "Use reader.readLine() to return the first line. IOException must be caught or declared.",
        explanation: "Java checked exceptions must be caught or declared with throws. Unchecked exceptions do not have this requirement."
    },

    {
        title: "Inheritance and Super",
        description: "Complete the Dog constructor so that it passes the dog's name to the Animal constructor using super(). Then print the dog's name.",
        starterCode: `class Animal {
    String name;

    Animal(String name) {
        this.name = name;
    }
}

class Dog extends Animal {

    Dog(String name) {
        // TODO: Call the parent constructor
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog("Buddy");
        System.out.println(dog.name);
    }
}`,
        expectedOutput: "Buddy",
        hint: "Use super(name) as the first statement in the Dog constructor.",
        explanation: "Java uses extends to inherit from a parent class. The super() call invokes the parent constructor and must come before other statements in the constructor."
    },

    {
        title: "Static vs. Instance Members",
        description: "Complete the Counter constructor so that every new Counter increments the shared total. Then increment a's individual count. Print a.count, b.count, and Counter.total.",
        starterCode: `class Counter {
    static int total = 0;
    int count = 0;

    Counter() {
        // TODO: Increment total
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
}`,
        expectedOutput: "1\n0\n2",
        hint: "Use total++ inside the constructor.",
        explanation: "Static variables are shared by all objects of a class. Instance variables belong to individual objects."
    },

    {
        title: "Inheritance and Method Overriding",
        description: "Override the speak() method in Dog so that it prints \"Bark\" instead of the parent's message. Keep the @Override annotation.",
        starterCode: `class Animal {
    void speak() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {

    @Override
    void speak() {
        // TODO: Print "Bark"
    }
}

public class Main {
    public static void main(String[] args) {
        Animal animal = new Dog();
        animal.speak();
    }
}`,
        expectedOutput: "Bark",
        hint: "The child class should provide its own implementation of speak().",
        explanation: "Method overriding lets a subclass provide a new implementation of an inherited instance method. The @Override annotation helps the compiler check that the method signature is valid."
    },

    {
        title: "Generics and Type Erasure",
        description: "Create an ArrayList<String> named names. Add \"Alice\" and \"Bob\", then print each name using an enhanced for loop.",
        starterCode: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {

        // TODO: Create an ArrayList<String>

        // TODO: Add Alice and Bob

        // TODO: Loop through the list and print each name
    }
}`,
        expectedOutput: "Alice\nBob",
        hint: "Use ArrayList<String> names = new ArrayList<>();",
        explanation: "Generics enforce type safety at compile time. ArrayList<String> accepts String values rather than arbitrary types. Java generally implements generics through type erasure."
    },

    {
        title: "Static Binding vs. Dynamic Dispatch",
        description: "Create a Child object but store it in a Parent reference. The static show() method should print \"Parent\", while the overridden instance speak() method should print \"Child\".",
        starterCode: `class Parent {
    static void show() {
        System.out.println("Parent");
    }

    void speak() {
        System.out.println("Parent speaks");
    }
}

class Child extends Parent {

    static void show() {
        System.out.println("Child");
    }

    @Override
    void speak() {
        System.out.println("Child");
    }
}

public class Main {
    public static void main(String[] args) {

        // TODO: Create a Parent reference to a Child object

        // TODO: Call show() using the Parent reference

        // TODO: Call speak() using the Parent reference
    }
}`,
        expectedOutput: "Parent\nChild",
        hint: "Use Parent obj = new Child(); Then call obj.show() and obj.speak().",
        explanation: "Static methods are hidden, not overridden, and are resolved using the declared reference type. Overridden instance methods use dynamic dispatch and are selected based on the actual object."
    },

    {
        title: "Equality, Hashing, and Object Identity",
        description: "Override equals() in Student so that two students with the same name are considered equal. Then print the result of comparing the two objects with == and equals().",
        starterCode: `import java.util.Objects;

class Student {
    String name;

    Student(String name) {
        this.name = name;
    }

    @Override
    public boolean equals(Object obj) {
        // TODO: Check whether obj is a Student
        // TODO: Compare the names
        return false;
    }

    @Override
    public int hashCode() {
        // TODO: Generate a hash code based on name
        return 0;
    }
}

public class Main {
    public static void main(String[] args) {
        Student a = new Student("Alex");
        Student b = new Student("Alex");

        System.out.println(a == b);
        System.out.println(a.equals(b));
    }
}`,
        expectedOutput: "false\ntrue",
        hint: "Use instanceof to check the type, cast obj to Student, and compare names with Objects.equals(). Use Objects.hash(name) for hashCode().",
        explanation: "The == operator compares object identity. equals() can be overridden to compare logical contents. When overriding equals(), hashCode() should also be implemented consistently."
    }

];


// Quiz state
let currentQuestion = 0;
let score = 0;
let completed = false;
let attempted = false;


// HTML elements
const questionElement = document.getElementById("question");
const descriptionElement = document.getElementById("description");
const editorElement = document.getElementById("code-editor");
const outputElement = document.getElementById("output");
const feedbackElement = document.getElementById("feedback");

const questionCount = document.getElementById("question-count");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

const runButton = document.getElementById("run-button");
const resetButton = document.getElementById("reset-button");
const nextButton = document.getElementById("next-button");

const hintButton = document.getElementById("hint-button");
const hintElement = document.getElementById("hint");

const quizContent = document.getElementById("quiz-content");
const resultsSection = document.getElementById("results");

const finalScore = document.getElementById("final-score");
const finalMessage = document.getElementById("final-message");
const restartButton = document.getElementById("restart-button");


// Display a challenge
function displayQuestion() {
    const challenge = CHALLENGES[currentQuestion];

    completed = false;
    attempted = false;

    questionElement.textContent = challenge.title;
    descriptionElement.textContent = challenge.description;

    questionCount.textContent =
        `Challenge ${currentQuestion + 1} of ${CHALLENGES.length}`;

    scoreElement.textContent = `Score: ${score}`;

    progressBar.style.width =
        `${(currentQuestion / CHALLENGES.length) * 100}%`;

    editorElement.value = challenge.starterCode;

    outputElement.textContent =
        "Your program's output will appear here.";

    feedbackElement.textContent = "";
    feedbackElement.className = "quiz-feedback";

    hintElement.textContent = challenge.hint;
    hintElement.hidden = true;
    hintButton.textContent = "Show Hint";

    runButton.disabled = false;
    resetButton.disabled = false;
    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === CHALLENGES.length - 1
            ? "See Results"
            : "Next Challenge →";
}


// Run Java code through Judge0
async function runJava() {
    if (completed) return;

    runButton.disabled = true;
    runButton.textContent = "Running...";

    outputElement.textContent = "Compiling and running your code...";
    feedbackElement.textContent = "";
    feedbackElement.className = "quiz-feedback";

    const challenge = CHALLENGES[currentQuestion];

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
                    source_code: editorElement.value,
                    language_id: 62,
                    stdin: ""
                })
            }
        );

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const result = await response.json();

        // Display compiler errors or runtime errors.
        if (result.compile_output || result.stderr ||
            (result.status && result.status.id !== 3)) {

            const error =
                result.compile_output ||
                result.stderr ||
                result.status.description;

            outputElement.textContent = error;

            feedbackElement.textContent =
                "Your code did not run successfully. Check the error and try again.";

            feedbackElement.classList.add("incorrect");

            return;
        }

        const actualOutput = (result.stdout || "").trim();
        const expectedOutput = challenge.expectedOutput.trim();

        outputElement.textContent =
            actualOutput || "Program finished with no output.";

        if (actualOutput === expectedOutput) {
            feedbackElement.textContent =
                "Correct! " + challenge.explanation;

            feedbackElement.classList.add("correct");

            if (!attempted) {
                score++;
                scoreElement.textContent = `Score: ${score}`;
            }

            completed = true;
            nextButton.disabled = false;

        } else {
            attempted = true;

            feedbackElement.textContent =
                "Your output does not match the expected result. Check your code and try again.";

            feedbackElement.classList.add("incorrect");
        }

    } catch (error) {
        console.error(error);

        outputElement.textContent =
            "Unable to execute your code. Please check your internet connection and try again.";

        feedbackElement.textContent =
            "The Java execution service could not be reached.";

        feedbackElement.classList.add("incorrect");

    } finally {
        runButton.disabled = completed;
        runButton.textContent = "▶ Run Code";
    }
}


// Reset the editor
function resetCode() {
    editorElement.value = CHALLENGES[currentQuestion].starterCode;

    outputElement.textContent =
        "Your program's output will appear here.";

    feedbackElement.textContent = "";
    feedbackElement.className = "quiz-feedback";

    completed = false;
    attempted = false;

    runButton.disabled = false;
    nextButton.disabled = true;
}


// Show or hide hint
function toggleHint() {
    hintElement.hidden = !hintElement.hidden;

    hintButton.textContent =
        hintElement.hidden ? "Show Hint" : "Hide Hint";
}


// Move to the next challenge
function nextQuestion() {
    if (!completed) return;

    currentQuestion++;

    if (currentQuestion < CHALLENGES.length) {
        displayQuestion();
    } else {
        showResults();
    }
}


// Show final results
function showResults() {
    quizContent.hidden = true;
    resultsSection.hidden = false;

    progressBar.style.width = "100%";

    finalScore.textContent =
        `You passed ${score} out of ${CHALLENGES.length} challenges!`;

    const percentage = (score / CHALLENGES.length) * 100;

    if (percentage === 100) {
        finalMessage.textContent =
            "Perfect score! You've mastered these Java concepts.";
    } else if (percentage >= 80) {
        finalMessage.textContent =
            "Excellent work! You have a strong understanding of Java.";
    } else if (percentage >= 60) {
        finalMessage.textContent =
            "Good effort! Review the challenges you struggled with.";
    } else {
        finalMessage.textContent =
            "Keep practicing! Review the field guide and try again.";
    }

    questionCount.textContent = "Challenges completed";
    scoreElement.textContent = `Final Score: ${score}`;
}


// Restart the coding test
function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    completed = false;
    attempted = false;

    resultsSection.hidden = true;
    quizContent.hidden = false;

    displayQuestion();
}


// Button event listeners
runButton.addEventListener("click", runJava);
resetButton.addEventListener("click", resetCode);
nextButton.addEventListener("click", nextQuestion);
hintButton.addEventListener("click", toggleHint);
restartButton.addEventListener("click", restartQuiz);


// Keyboard shortcuts
editorElement.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
        event.preventDefault();

        const start = editorElement.selectionStart;
        const end = editorElement.selectionEnd;

        editorElement.setRangeText(
            "    ",
            start,
            end,
            "end"
        );
    }

    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        runButton.click();
    }
});


// Start the coding test
displayQuestion();
