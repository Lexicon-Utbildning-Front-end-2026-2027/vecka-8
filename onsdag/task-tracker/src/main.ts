
import { loadTasks } from "./storage.js";
import {initializeTasks} from "./tasks.js";
import { initializeEvents } from "./events.js";
import { renderApp } from "./render.js";


/* tasks.push(...loadTasks()); */
initializeTasks(loadTasks());


// Initialize application

initializeEvents();

renderApp();







// ========================================
// NOTES
// ========================================



/*
Ansvarsområde               Uppgift
Types                       Beskriva hur vår information ser ut
Storage                     Läsa och spara informationen
Application logic           Hantera uppgifter och data
Rendering                   Visa informationen för användaren
Events                      Hantera användarens interaktioner


Fil	Exempel på innehåll
types.ts	Task, Priority, TaskStatus
tasks.ts	addTask(), removeTask(), searchTasks()
storage.ts	saveTasks(), loadTasks()
render.ts	createTaskCard(), renderTasks(), renderStatistics()
events.ts	initializeEvents(), initializeFormEvents()
main.ts	    Applikationens uppstart

*/



/* function validateAge(age: number): void {
    if (age < 0) {
        throw new Error("Age cannot be negative!");
    }

    console.log("Valid age");
}


try {
    validateAge(-5);
} catch (error) {
    console.error(error);
}
 */




/* const invalidJson = '{"title": "Learn JSON"';
 /* const invalidJson = '{"title":"Learn JSON"}'; */

/* try {
    const data = JSON.parse(invalidJson);

    console.log(data);
} catch (error) {
    console.log("Could not parse JSON", error);
} finally {
    console.log("Finished");
}

console.log("Application continues here..."); 
 */



/*
Egenskap	                localStorage	    sessionStorage
Finns kvar vid omladdning	Ja	                Ja
Finns normalt kvar när fliken stängs	Ja	    Nej
Finns normalt kvar när webbläsaren stängs	Ja	Nej
Lagrar värden som strängar	Ja	                Ja
Kräver en server	        Nej	                Nej



localStorage
Key	        Value
username	Peter
theme	    dark


*/



/* const json = { "title": "Learn JSON" };

const data = JSON.parse(json);

 */
/* 
{
    title: "Learn JSON",
    priority: "high",
    completed: false
} */

/* 
{
    "name": "Robert",
    "age": 28,
    "isActive": true
} */

/*
Datatyp     Exempel
string      "Learn TS"
Number      42
Boolean     true
Null        null
Object      {"name": "Peter"}
Array       ["HTML", "CSS"]

{
    "name": "Peter",
    "age": 52,
    "isActive": true,
    "phone": null,
    "address": {
        "city": "Nora",
        "country": "Sweden"
    },
    "skills": [
        "HTML",
        "CSS",
        "TypeScript"
    ]
}



*/




/*
<form>      HTMLFormElement
<input>     HTMLInputElement
<textarea>  HTMLTextAreaElement
<select>    HTMLSelectElement
<button>    HTMLButtonElement
*/


/*
Event  -> State  -> Render
*/



/* 
const button = document.createElement("button");

button.textContent = "Delete";

button.addEventListener("click", () => {
    console.log("Delete button clicked");
})
 */






/* function handleNewTaskClick(event: Event): void {
    console.log(event.currentTarget);
}

const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");

if (newTaskButton) {
    newTaskButton.disabled = false;

    newTaskButton.addEventListener("click", handleNewTaskClick);
}



const searchInput = document.querySelector<HTMLInputElement>("#task-search");

if (searchInput) {
    searchInput.disabled = false;

    searchInput.addEventListener("change", () => {
        console.log(searchInput.value);
    })
} */



/*
Klickar på en knapp
Click -event
removeTask()
renderTasks()

*/


/*
click
input
change
submit
keydown
focus
blur
*/