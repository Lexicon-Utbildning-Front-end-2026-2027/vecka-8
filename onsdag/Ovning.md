# Task Tracker 2.0 – Dag 12: Asynkron utveckling, Fetch och Promise

## Syfte

Under dagens övning ska vi lägga till den sista funktionen i vår Task Tracker.

Vi ska göra det möjligt för användaren att ladda in exempeluppgifter genom att hämta information från en JSON-fil med hjälp av `fetch()`.

Vi kommer att återanvända mycket av den kod vi redan har skapat under tidigare övningar.

## Lärandemål

Efter övningen ska du kunna:

- Använda `fetch()` för att hämta data.
- Arbeta med `async` och `await`.
- Hantera Promises.
- Beskriva hämtad information med TypeScript-typer.
- Hantera fel med `try`, `catch` och `finally`.
- Visa att en asynkron operation pågår.
- Integrera hämtad information i en befintlig applikation.

## Innan du börjar

Utgå från din Task Tracker från föregående övning, där du delade upp applikationen i olika moduler.

Du behöver inte ha genomfört tidigare extrauppgifter för att klara dagens övning.

---

## Del 1 – Skapa en JSON-fil med exempeluppgifter

Skapa en ny mapp i projektets rotmapp med namnet `data`.

Skapa sedan en fil med namnet `example-tasks.json` i den nya mappen.

Din projektstruktur ska nu ungefär se ut så här:

```text
task-tracker/
├── data/
│   └── example-tasks.json
├── css/
│   └── style.css
├── src/
│   ├── types.ts
│   ├── storage.ts
│   ├── tasks.ts
│   ├── render.ts
│   ├── events.ts
│   └── main.ts
├── index.html
├── package.json
└── tsconfig.json
```

Lägg in följande information i JSON-filen:

```json
[
    {
        "id": "example-1",
        "title": "Learn async and await",
        "description": "Practice asynchronous TypeScript programming.",
        "priority": "high",
        "status": "todo",
        "estimatedMinutes": 45,
        "spentMinutes": 0,
        "createdAt": "2026-12-01T10:00:00.000Z"
    },
    {
        "id": "example-2",
        "title": "Practice Fetch API",
        "description": "Retrieve and handle JSON data.",
        "priority": "medium",
        "status": "in-progress",
        "estimatedMinutes": 60,
        "spentMinutes": 15,
        "createdAt": "2026-12-01T11:00:00.000Z"
    },
    {
        "id": "example-3",
        "title": "Learn TypeScript modules",
        "description": "Organize application code into modules.",
        "priority": "low",
        "status": "completed",
        "estimatedMinutes": 90,
        "spentMinutes": 75,
        "createdAt": "2026-12-01T12:00:00.000Z"
    }
]
```

Informationen i JSON-filen följer strukturen i vårt befintliga `Task`-interface.

---

## Del 2 – Skapa en ny modul

Skapa en ny fil i `src`-mappen med namnet:

```text
api.ts
```

Denna modul ska ansvara för att hämta information från externa källor.

I vårt fall kommer informationen från en lokal JSON-fil.

Importera vårt befintliga `Task`-interface.

```typescript
import type { Task } from "./types.js";
```

Skapa sedan en asynkron funktion med namnet `fetchExampleTasks()`.

Funktionens signatur ska vara:

```typescript
export async function fetchExampleTasks(): Promise<Task[]>
```

Funktionen ska:

1. Hämta JSON-filen med hjälp av `fetch()`.
2. Kontrollera att HTTP-svaret indikerar att anropet lyckades.
3. Läsa informationen med `response.json()`.
4. Returnera en array med uppgifter.

Använd följande adress i ditt Fetch-anrop:

```typescript
const response = await fetch("./data/example-tasks.json");
```

Kom ihåg att `fetch()` använder webbsidans adress som utgångspunkt för den relativa sökvägen, inte platsen för `api.ts`.

### Kontrollera HTTP-svaret

Kom ihåg att ett HTTP-fel inte automatiskt innebär att `fetch()` kastar ett fel.

Använd därför:

```typescript
if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
}
```

### Läs JSON-innehållet

Använd `response.json()` för att läsa informationen.

```typescript
const data: unknown = await response.json();
```


---

## Del 3 – Testa att informationen kan hämtas

Innan vi kopplar ihop funktionen med resten av applikationen ska vi kontrollera att den fungerar.

Importera tillfälligt funktionen i `main.ts`.

```typescript
import { fetchExampleTasks } from "./api.js";
```

Lägg till följande kod längst ner i filen:

```typescript
fetchExampleTasks()
    .then(tasks => {
        console.log(tasks);
    })
    .catch(error => {
        console.error(error);
    });
```

Starta applikationen med Live Server och öppna DevTools.

Kontrollera att:

- JSON-filen hämtas.
- Informationen skrivs ut i konsolen.
- Resultatet innehåller tre uppgifter.
- Det inte uppstår några fel.

Undersök även anropet i Network-fliken i DevTools.

När du har kontrollerat att funktionen fungerar ska du ta bort den tillfälliga testkoden och importen från `main.ts`.

---

## Del 4 – Skapa en knapp för exempeluppgifter

Lägg till en ny knapp i din `index.html`.

Placera den på en lämplig plats i användargränssnittet, exempelvis tillsammans med dina befintliga knappar för datahantering eller i närheten av listan med uppgifter.

```html
<button
    id="load-example-tasks-button"
    class="button"
    type="button"
>
    Load example tasks
</button>
```

När användaren klickar på knappen ska exempeluppgifterna hämtas.

Du behöver inte lägga tid på att skapa någon ny design för knappen.

---

## Del 5 – Hantera knappens click-event

Öppna `events.ts`.

Importera funktionen från din nya modul.

```typescript
import { fetchExampleTasks } from "./api.js";
```

Skapa en funktion för att initiera händelsehanteringen för den nya knappen.

```typescript
function initializeExampleTasksEvents(): void {
    // Hämta knappen och koppla en event listener.
}
```

Anropa funktionen från din befintliga `initializeEvents()`.

Använd `querySelector()` för att hämta knappen.

Kom ihåg att funktionen som hanterar knappens click-event behöver vara asynkron, eftersom vi vill använda `await` inuti den.

Exempel:

```typescript
button.addEventListener("click", async () => {
    const exampleTasks = await fetchExampleTasks();

    console.log(exampleTasks);
});
```

Testa att uppgifterna skrivs ut i konsolen när du klickar på knappen.

Glöm inte att kontrollera att knappen existerar innan du kopplar din event listener.

---

## Del 6 – Lägg in exempeluppgifterna i applikationen

Nu ska vi göra någonting med den information som vi hämtar.

Återanvänd dina befintliga funktioner från `tasks.ts`, `storage.ts` och `render.ts`.

I gårdagens lösning finns bland annat följande funktioner:

- `getTasks()`
- `initializeTasks()`
- `saveTasks()`
- `renderApp()`

### Förhindra att befintliga uppgifter skrivs över

Vi vill inte att användaren av misstag ska förlora sina befintliga uppgifter.

Kontrollera därför att task-arrayen är tom innan exempeluppgifterna hämtas.

```typescript
if (getTasks().length > 0) {
    // Informera användaren om att uppgifter redan finns.
    return;
}
```

Kontrollera även att arrayen fortfarande är tom när Fetch-anropet är färdigt.

Användaren kan ha hunnit skapa en ny uppgift medan hämtningen pågick.

### Spara och visa exempeluppgifterna

När uppgifterna har hämtats och du har kontrollerat att det är säkert att lägga in dem ska du:

1. Spara exempeluppgifterna i Local Storage.
2. Kontrollera att sparningen lyckades.
3. Läsa in exempeluppgifterna i task-arrayen med `initializeTasks()`.
4. Rendera applikationen på nytt med `renderApp()`.

Kom ihåg att `saveTasks()` i gårdagens facit tar emot arrayen med uppgifter som parameter och returnerar en boolean som visar om sparningen lyckades.

```typescript
if (!saveTasks(exampleTasks)) {
    throw new Error("Could not save example tasks");
}
```

På så sätt behöver vi inte skapa nya funktioner för att hantera uppgifter som vi redan har implementerat.

---

## Del 7 – Felhantering

Det finns alltid en risk att ett asynkront anrop misslyckas.

Använd därför `try/catch` i din event listener för att hantera eventuella fel.

Strukturen kan exempelvis se ut så här:

```typescript
button.addEventListener("click", async () => {
    try {
        // Hämta exempeluppgifterna.

        // Kontrollera att arrayen fortfarande är tom.

        // Spara och visa uppgifterna.

    } catch (error) {
        console.error(error);

        // Visa ett felmeddelande för användaren.
    }
});
```

Visa ett lämpligt felmeddelande i användargränssnittet.

Exempel:

```text
Could not load example tasks.
```

Om du har en befintlig funktion för feedbackmeddelanden kan du återanvända den.

Du kan annars använda ett enkelt `p`-element med `role="status"` och uppdatera dess `textContent`.

Testa felhanteringen genom att tillfälligt ändra sökvägen till JSON-filen så att den inte längre är korrekt.

Kom ihåg att återställa sökvägen efter testet.

---

## Del 8 – Loading State

När en operation pågår är det bra att ge användaren någon form av feedback.

Inaktivera därför knappen innan Fetch-anropet påbörjas.

```typescript
button.disabled = true;
button.textContent = "Loading...";
```

Använd sedan ett `finally`-block för att återställa knappen.

```typescript
finally {
    button.disabled = false;
    button.textContent = "Load example tasks";
}
```

På så sätt återställs knappen oavsett om operationen lyckas eller misslyckas.

Det förhindrar även att användaren startar flera hämtningar genom att klicka upprepade gånger på knappen.

När exempeluppgifterna har laddats in ska du visa ett meddelande för användaren.

Exempel:

```text
Example tasks loaded successfully!
```

---

## Del 9 – Testa applikationen

Kontrollera att den nya funktionaliteten fungerar tillsammans med resten av din Task Tracker.

### Checklista

- [ ] Projektet kompileras utan TypeScript-fel.
- [ ] JSON-filen hämtas med `fetch()`.
- [ ] Det går att ladda in exempeluppgifterna.
- [ ] Uppgifterna visas i listan.
- [ ] Statistiken uppdateras.
- [ ] Uppgifterna sparas i Local Storage.
- [ ] Uppgifterna finns kvar efter omladdning.
- [ ] Det går inte att skriva över befintliga uppgifter.
- [ ] Knappen inaktiveras medan informationen hämtas.
- [ ] Knappen återställs när hämtningen är färdig.
- [ ] Ett felmeddelande visas om hämtningen misslyckas.
- [ ] Tidigare funktionalitet fungerar fortfarande.

Om du har en aktiv sökning eller filtrering kan du behöva återställa filtren för att se alla hämtade uppgifter.

---

## Extrauppgift 1 – Simulera en långsam internetanslutning

Öppna Network-fliken i DevTools.

Använd Network throttling för att simulera en långsam anslutning.

Testa att ladda in exempeluppgifterna och kontrollera att:

- Användaren får information om att hämtningen pågår.
- Knappen inte går att klicka på under tiden.
- Resten av applikationen fortfarande går att använda.

Kontrollera även att en uppgift som skapas medan hämtningen pågår inte skrivs över av exempeluppgifterna.

Återställ nätverksinställningen efter testet.

---

## Extrauppgift 2 – Hämta uppgifter från ett externt API

Prova att hämta information från följande test-API:

https://jsonplaceholder.typicode.com/todos

Undersök hur informationen från API:et är strukturerad.

Skapa ett interface som beskriver de externa uppgifterna.

Fundera sedan över hur du skulle kunna omvandla informationen till samma struktur som vårt befintliga `Task`-interface.

Använd exempelvis `map()` för att skapa nya Task-objekt.

Eftersom det externa API:et innehåller många uppgifter räcker det att hämta eller använda de första fem.

Du kan börja med att skriva ut de omvandlade uppgifterna i konsolen. Om du vill integrera dem i applikationen ska du fortfarande förhindra att befintliga uppgifter skrivs över.

---

## Extrauppgift 3 – Förbättra loading state

Försök att göra det ännu tydligare för användaren att information hämtas.

Du kan exempelvis:

- Visa ett separat loading-meddelande.
- Visa en enkel loading spinner.
- Använda `aria-busy` på en lämplig del av gränssnittet.
- Visa olika feedbackmeddelanden beroende på vad som har hänt.

Fokusera på funktionaliteten och användarupplevelsen. Lägg inte onödigt mycket tid på CSS.

---

## Reflektionsfrågor

1. Varför returnerar `fetch()` ett Promise?
2. Vad är skillnaden mellan `fetch()` och `response.json()`?
3. Varför kontrollerar vi `response.ok`?
4. Vad är skillnaden mellan `try`, `catch` och `finally`?
5. Varför betyder inte ett TypeScript-interface automatiskt att informationen från ett API är korrekt?
6. Varför skapade vi en separat modul för att hämta information?

---

## När du är klar

Gör en Git-commit med dina förändringar och pusha projektet till GitHub.

```bash
git add .
git commit -m "Add asynchronous loading of example tasks"
git push
```

## Förväntat resultat

Din Task Tracker ska nu kunna hämta, visa och spara information som kommer från en extern källa, i det här fallet en JSON-fil på webbservern.

Detta är den sista vidareutvecklingen av vår gemensamma Task Tracker.

Du har under de senaste veckorna gått från att skriva enkla TypeScript-program i terminalen till att bygga en fungerande webbapplikation med typad data, funktioner, objekt, DOM, events, formulär, Local Storage, moduler och asynkron programmering.

Bra jobbat!

Använd eventuell återstående tid till att repetera tidigare moment, felsöka din kod och förbereda dig inför den kommande individuella uppgiften.