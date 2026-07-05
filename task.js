import { Task } from "./db.js";
import { Op } from "sequelize";
export async function addTask(userId, title, description, dueDate, priority) {

    await Task.create({
        userId,
        title,
        description,
        dueDate,
        priority,
        status: "Pending"
    });

    console.log("\nTask added successfully!");
}
export async function viewTasks(userId) {

    const tasks = await Task.findAll({
        where: { userId }
    });

    if (tasks.length === 0) {
        console.log("\nNo tasks found.");
        return;
    }

    console.log("\n===== Your Tasks =====");

    tasks.forEach(task => {

        console.log(`
ID: ${task.id}
Title: ${task.title}
Description: ${task.description}
Due Date: ${task.dueDate}
Priority: ${task.priority}
Status: ${task.status}
---------------------------`);

    });

}
export async function editTask(userId, taskId, title, description, dueDate, priority) {

    const task = await Task.findOne({
        where: {
            id: taskId,
            userId: userId
        }
    });

    if (!task) {
        console.log("Task not found.");
        return;
    }

    task.title = title;
    task.description = description;
    task.dueDate = dueDate;
    task.priority = priority;

    await task.save();

    console.log("Task updated successfully!");
}

export async function deleteTask(userId, taskId) {

    const task = await Task.findOne({
        where: {
            id: taskId,
            userId: userId
        }
    });

    if (!task) {
        console.log("Task not found.");
        return;
    }

    await task.destroy();

    console.log("Task deleted successfully!");
}

//search
export async function searchTasks(userId, keyword) {

    const tasks = await Task.findAll({
        where: {
            userId,
            [Op.or]: [
                {
                    title: {
                        [Op.like]: `%${keyword}%`
                    }
                },
                {
                    description: {
                        [Op.like]: `%${keyword}%`
                    }
                }
            ]
        }
    });

    if (tasks.length === 0) {
        console.log("No matching tasks found.");
        return;
    }

    console.log("\n===== Search Results =====");

    tasks.forEach(task => {

        console.log(`
ID: ${task.id}
Title: ${task.title}
Due Date: ${task.dueDate}
Priority: ${task.priority}
Status: ${task.status}
--------------------------
`);

    });

}