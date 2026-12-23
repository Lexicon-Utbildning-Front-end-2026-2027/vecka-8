/* console.log("First");

setTimeout(() => {
  console.log("Second");
}, 2000);

console.log("Third");

 */
/* 
function fetchData(): void {
  console.log("Fetching data...");

  setTimeout(() => {
    console.log("Data received!");
  }, 3000);
}

fetchData();

console.log("Application continues...");
 */


/* console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");
 */

/* const success = false;

const promise = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    if (success) {
      resolve("Data is ready!");
    } else {
      reject(new Error("Could not recieive data"));
    }
    
  }, 2000)
})

promise.then(result => {
  console.log(result);
})
  .catch(error => {
    console.log(error);
})

 */


/* async function getMessage(): Promise<string> {
  return "Hello";
}

async function displayMessage(): Promise<void> {
  const message = await getMessage();

  console.log(message);
}

displayMessage();
 */

/* 
function getData(): Promise<string> {
  return new Promise<string>(resolve => {
    setTimeout(() => {
      resolve("Data received!");
    }, 2000);
  })
}

async function displayData(): Promise<void> {
  console.log("Fetching data....");

  const data = await getData();

  console.log(data);
}

displayData();

console.log("Application continous...");


/* async function displayData2(): void {
  const data = await getData();

  console.log(data);
} */


/*
HTTP-metod	Vanligt användningsområde

GET	        Hämta information
POST	      Skicka information, exempelvis skapa något
PUT	        Ersätta en befintlig resurs
PATCH	      Uppdatera delar av en resurs
DELETE	    Ta bort en resurs

*/

/*
200   OK
400   Bad request
401   Unauthoraized
403   Forbidden
404   Not found
500   Internet Server Error
*/

const url = "https://jsonplaceholder.typicode.com/users";

interface User {
  id: number;
  name: string;
}

async function getUsers(): Promise<User[] | null> {


  try {
    const response = await fetch("./users.json");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();

    return users;

  } catch (error) {
    console.log("Could not retreive users", error);
    return null;

  } 

  
}

async function displayUsers(): Promise<void> {
  try {
    const users = await getUsers();

    if (users) {
      for (const user of users) {
        console.log(user.name);
      }
    }
  }
  catch (error) {
    console.log("Could not display users: ", error);
  }
}

displayUsers();
