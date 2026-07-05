import { initDB, closeDB } from "./db.js";
import {
    showMainMenu,
    registerMenu,
    loginMenu,
    showTodoMenu,
    addTaskMenu,
    viewTaskMenu,
    editTaskMenu,
    deleteTaskMenu,
    searchTaskMenu
} from "./menu.js";

await initDB();

let exit = false;

while (!exit) {

    const choice = showMainMenu();

    switch (choice) {

        case "1":
            await registerMenu();
            break;

        case "2":
            const loggedInUser = await loginMenu();

            if (loggedInUser) {

    let logout = false;

    while (!logout) {

        const taskChoice = showTodoMenu();

        switch (taskChoice) {

            case "1":
                await addTaskMenu(loggedInUser.id);
                break;

            case "2":
                await viewTaskMenu(loggedInUser.id);
                break;

            case "3":
                await editTaskMenu(loggedInUser.id);
                break;

            case "4":
                await deleteTaskMenu(loggedInUser.id);
                break;

            case "5":
                await searchTaskMenu(loggedInUser.id);
                break;

            case "6":
                console.log("Logged out successfully.");
                logout = true;
                break;

            default:
                console.log("Invalid choice.");
        }

    }

}
            break;

        case "3":
            console.log("Goodbye!");
            exit = true;
            break;

        default:
            console.log("Invalid choice.");
    }
}

await closeDB();
