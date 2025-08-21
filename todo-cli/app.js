const readline = require("readline-sync");
const fs = require("fs");

const FILE = "tasks.json";

// Load tasks from file if exists
let tasks = [];
if (fs.existsSync(FILE)) {
  const data = fs.readFileSync(FILE, "utf8");
  tasks = JSON.parse(data || "[]");
}

function saveTasks() {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

function showMenu() {
  console.log("\n=== To-Do List CLI ===");
  console.log("1. Add Task");
  console.log("2. View Tasks");
  console.log("3. Delete Task");
  console.log("4. Exit");
}

while (true) {
  showMenu();
  let choice = readline.question("Choose an option: ");

  if (choice === "1") {
    let task = readline.question("Enter task: ");
    tasks.push(task);
    saveTasks();
    console.log("✅ Task added!");

  } else if (choice === "2") {
    console.log("\nYour Tasks:");
    if (tasks.length === 0) {
      console.log("No tasks yet.");
    } else {
      tasks.forEach((t, i) => console.log(`${i + 1}. ${t}`));
    }

  } else if (choice === "3") {
    let index = readline.questionInt("Enter task number to delete: ");
    if (index > 0 && index <= tasks.length) {
      tasks.splice(index - 1, 1);
      saveTasks();
      console.log("🗑️ Task deleted!");
    } else {
      console.log("❌ Invalid task number.");
    }

  } else if (choice === "4") {
    console.log("👋 Goodbye!");
    break;

  } else {
    console.log("❌ Invalid choice, try again.");
  }
}

