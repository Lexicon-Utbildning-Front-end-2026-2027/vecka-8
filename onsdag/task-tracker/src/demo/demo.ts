/* import { increment } from "./counter.js";

increment(); */

/* import * as math from "./math.js";
import sayHello from "./greeting.js";

console.log(math.add(10, 5));
console.log(math.subtract(10, 5));
console.log(math.PI);

console.log(sayHello("Robert"));


. = aktuell mapp
.. = en mapp upp

 */

import { add } from "./math.js"; 
import type { Task, Priority } from "./types/types.js";

/* import {addTask, type Task} from "./task.js" */

const task: Task = {
  id: "1",
  title: "Learn Modules",
  priority: "high"
}

console.log(task);