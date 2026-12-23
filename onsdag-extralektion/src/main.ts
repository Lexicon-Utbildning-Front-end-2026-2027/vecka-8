
/*
==== SHOPPING LIST ======

[✓] Milk
[ ] Bread
[ ] Coffee

*/

/* let itemName = "Milk";
let purchased = false;

console.log(itemName);
console.log(purchased);

 */

interface ShoppingItem {
    id: string;
    name: string;
    quantity: number;
    purchased: boolean;
};


const items: ShoppingItem[] = [
    {
        id: "1",
        name: "Milk",
        quantity: 2,
        purchased: true
    },
    {
        id: "2",
        name: "Coffee",
        quantity: 1,
        purchased: false
    },
    {
        id: "3",
        name: "Bread",
        quantity: 2,
        purchased: true
    },
    {
        id: "4",
        name: "apples",
        quantity: 3,
        purchased: false
    }
];


function addItem(name: string, quantity: number): void {

    const id = crypto.randomUUID();

    const newItem: ShoppingItem = {
        id,
        name,
        quantity,
        purchased: false
    };

    items.push(newItem);
}


function markAsPurchased(id: string): void {
    for (const item of items) {

        if (item.id === id) {
            if (item.purchased) {
                item.purchased = false;
            } else {
                item.purchased = true;
            }
            
        }
        
    }
}


function showItems(): void {
    console.log("==== SHOPPING LIST ====");
    for (const item of items) {
        if (item.purchased) {
            console.log(`[✓] ${item.name}`);
        } else {
            console.log(`[ ] ${item.name}`);
        }
        
    }
}


function removeItem(id: string): void {
    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        if (item.id === id) {
            items.splice(i, 1);
            return;
        }
    }
}



function sortItemsByName(): void {
    items.sort((a, b) => {
        return a.name.localeCompare(b.name);
    });
}


function sortItemsByStatus(): void {
    items.sort((a, b) => {
        if (a.purchased === b.purchased) {
            return 0;
        }

        if (a.purchased === false) {
            return -1;
        }

        return 1;
    })
}


function renderItems(): void {
    const list = document.querySelector<HTMLUListElement>("#shopping-list");

    if (!list) {
        return;
    }

    list.replaceChildren();

    for (const item of items) {
        const li = document.createElement("li");

        if (item.purchased) {
            li.textContent = `[✓] ${item.name} (${item.quantity} st.)`;
        } else {
            li.textContent = `[ ] ${item.name} (${item.quantity} st.)`;
        }

        // Mark as purchased button
        const purchasedbutton = document.createElement("button");
        purchasedbutton.textContent = "Toggle purchased";

        purchasedbutton.addEventListener("click", () => {
            markAsPurchased(item.id);
            renderItems();
        })

        li.append(" ", purchasedbutton);

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            removeItem(item.id);
            renderItems();
        })

        li.append(" ", deleteButton);


        list.append(li);
    }
}


function initializeEvents(): void {
    const form = document.querySelector<HTMLFormElement>("#shopping-form");
    const nameInput = document.querySelector<HTMLInputElement>("#item-name");
    const quantityInput = document.querySelector<HTMLInputElement>("#item-quantity");

    const sortByNameButton = document.querySelector<HTMLButtonElement>("#sortByNameButton");
    const sortByStatusButton = document.querySelector<HTMLButtonElement>("#sortByStatusButton");

    if (form && nameInput && quantityInput && sortByNameButton && sortByStatusButton ) {
        
        form.addEventListener("submit", event => {
            event.preventDefault();

            const name = nameInput.value.trim();
            const quantity = Number(quantityInput.value);

            addItem(name, quantity);

            renderItems();

            form.reset();
        });

        sortByNameButton.addEventListener("click", () => {
            sortItemsByName();
            renderItems();
        })

        sortByStatusButton.addEventListener("click", () => {
            sortItemsByStatus();
            renderItems();
        })
    }

    
}


initializeEvents();
renderItems();
