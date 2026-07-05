import promptSync from "prompt-sync";
import { addTask,viewTasks,editTask,deleteTask,searchTasks  } from "./task.js";
import { userRegistration, loginUser } from "./user.js";
const prompt = promptSync();

function showMainMenu() {
    console.log("\n========================");
    console.log("Welcome to Todo App");
    console.log("========================");
    console.log("1. Register");
    console.log("2. Login");
    console.log("3. Exit");

    const choice = prompt("Enter your choice: ");

    return choice;
}

export { showMainMenu };

export async function registerMenu() {

    console.log("\n=== Register ===");

    let name;
    let email;
    let password;

    // Name validation
    while (true) {
        name = prompt("Enter your name: ");

        if (name.trim() === "") {
            console.log("Name cannot be empty.");
        } else {
            break;
        }
    }

    // Email validation
    while (true) {
        email = prompt("Enter your email: ");

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            console.log("Invalid email format.");
        } else {
            break;
        }
    }

    // Password validation
    while (true) {
        password = prompt("Enter your password: ");

        if (password.length < 4) {
            console.log("Password must be at least 4 characters.");
        } else {
            break;
        }
    }

    await userRegistration(name, email, password);
}
//login
export async function loginMenu() {

    console.log("\n=== Login ===");

    const email = prompt("Enter your email: ");
    const password = prompt("Enter your password: ");

    return await loginUser(email, password);

}

//todomenu
export function showTodoMenu() {

    console.log("\n======== Todo Menu ========");
    console.log("1. Add Task");
    console.log("2. View All Tasks");
    console.log("3. Edit Task");
    console.log("4. Delete Task");
    console.log("5. Search Tasks");
    console.log("6. Logout");

    return prompt("Enter your choice: ");
}
export async function addTaskMenu(userId) {

    console.log("\n=== Add Task ===");

    let title;

    while (true) {

        title = prompt("Enter task title: ");

        if (title.trim() === "") {
            console.log("Task title cannot be empty.");
        } else {
            break;
        }

    }

    const description = prompt("Enter task description: ");
    //const dueDate = prompt("Enter due date (YYYY-MM-DD): ");
    let dueDate;

while (true) {

    dueDate = prompt("Enter due date (YYYY-MM-DD): ");

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (dateRegex.test(dueDate)) {
        break;
    }

    console.log("Invalid date format. Please use YYYY-MM-DD.");
}

    let priority;

    while (true) {

        priority = prompt("Enter priority (Low/Medium/High): ");

        if (
            priority === "Low" ||
            priority === "Medium" ||
            priority === "High"
        ) {
            break;
        }

        console.log("Priority must be Low, Medium, or High.");
    }

    await addTask(
        userId,
        title,
        description,
        dueDate,
        priority
    );

}
export async function viewTaskMenu(userId) {

    await viewTasks(userId);

}
export async function editTaskMenu(userId) {

    console.log("\n=== Edit Task ===");

    const taskId = Number(prompt("Enter task ID to edit: "));

    let title;
    while (true) {
        title = prompt("Enter new title: ");
        if (title.trim() === "") {
            console.log("Task title cannot be empty.");
        } else {
            break;
        }
    }

    const description = prompt("Enter new description: ");

    let dueDate;
    while (true) {
        dueDate = prompt("Enter new due date (YYYY-MM-DD): ");
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (dateRegex.test(dueDate)) {
            break;
        }
        console.log("Invalid date format.");
    }

    let priority;
    while (true) {
        priority = prompt("Enter new priority (Low/Medium/High): ");
        if (["Low", "Medium", "High"].includes(priority)) {
            break;
        }
        console.log("Priority must be Low, Medium, or High.");
    }

    await editTask(userId, taskId, title, description, dueDate, priority);
}

export async function deleteTaskMenu(userId) {

    console.log("\n=== Delete Task ===");

    const taskId = Number(prompt("Enter task ID to delete: "));

    const confirm = prompt("Are you sure? (yes/no): ");

    if (confirm.toLowerCase() !== "yes") {
        console.log("Delete cancelled.");
        return;
    }

    await deleteTask(userId, taskId);
}

export async function searchTaskMenu(userId) {

    console.log("\n=== Search Tasks ===");

    const keyword = prompt("Enter search keyword: ");

    await searchTasks(userId, keyword);

}