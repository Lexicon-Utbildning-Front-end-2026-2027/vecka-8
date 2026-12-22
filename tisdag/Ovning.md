# Task Tracker 2.0 – Dag 11: Moduler och refaktorering

## Syfte

Hittills har vi samlat all vår TypeScript-kod i en enda fil, `main.ts`.

I takt med att vår applikation har vuxit har filen blivit allt större och börjar bli svårare att underhålla.

I dagens övning ska vi därför refaktorera vår Task Tracker genom att dela upp koden i flera mindre filer, så kallade moduler.

Varje modul ska ha ett tydligt ansvarsområde.

## Lärandemål

Efter övningen ska du kunna:

- Dela upp en applikation i flera TypeScript-moduler.
- Använda `export` och `import`.
- Använda `import type` för typer och interfaces.
- Skapa en tydligare projektstruktur.
- Separera applikationslogik, datalagring och användargränssnitt.
- Förstå hur olika delar av en applikation samarbetar.

## Viktigt innan du börjar

Utgå från din Task Tracker från föregående övning.

Du ska inte bygga någon ny funktionalitet idag. Målet är att förbättra strukturen på den kod du redan har.

Om du inte har genomfört tidigare extrauppgifter behöver du inte göra dem nu.

Gör gärna en Git-commit innan du börjar, så att du kan gå tillbaka till en fungerande version av applikationen.

---

## Del 1 – Skapa projektstrukturen

Skapa följande filer i din `src`-mapp:

```text
task-tracker/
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

Varje fil ska ansvara för en specifik del av applikationen.

| Fil | Ansvarsområde |
|---|---|
| `types.ts` | Typer och interfaces |
| `storage.ts` | Datalagring |
| `tasks.ts` | Applikationslogik och hantering av uppgifter |
| `render.ts` | DOM och användargränssnitt |
| `events.ts` | Händelsehantering |
| `main.ts` | Start av applikationen |

Flytta koden stegvis. Försök inte flytta all kod på en gång.

---

## Del 2 – Flytta typer och interfaces

Börja med filen `types.ts`.

Flytta dina befintliga typer och interfaces från `main.ts` till den nya filen.

Det kan exempelvis vara:

- `Task`
- `Priority`
- `TaskStatus`
- `UserPreferences` (om du har gjort extrauppgiften)

Använd `export` för att göra dem tillgängliga för andra moduler.

Exempel:

```typescript
export type Priority = "low" | "medium" | "high";
```

Importera sedan de typer som behövs i respektive fil.

Exempel:

```typescript
import type { Task, Priority, TaskStatus } from "./types.js";
```

### Varför använder vi .js?

TypeScript kompileras till JavaScript.

När webbläsaren kör vår applikation är det JavaScript-filerna i `dist`-mappen som importeras.

Därför använder vi filändelsen `.js` i våra importer, även när vi skriver TypeScript.

Kontrollera att applikationen fortfarande fungerar innan du går vidare.

---

## Del 3 – Flytta datalagringen

Filen `storage.ts` ska ansvara för kommunikationen med Local Storage.

Flytta dina befintliga funktioner för att spara och läsa in uppgifter.

Det kan exempelvis vara:

- `saveTasks()`
- `loadTasks()`

Om du har genomfört extrauppgifterna från föregående övning kan du även flytta funktionerna för:

- Sparade användarinställningar.
- Tidpunkt för senaste sparning.
- Validering av sparad JSON-data.

### Viktigt

Modulen ska inte själv behöva känna till applikationens task-array.

Funktionen `saveTasks()` ska istället ta emot den array som ska sparas som en parameter.

```typescript
export function saveTasks(tasks: Task[]): boolean {
    // Spara uppgifterna i Local Storage.
}
```

Funktionen `loadTasks()` ska returnera en array med uppgifter.

```typescript
export function loadTasks(): Task[] {
    // Läs in uppgifterna från Local Storage.
}
```

Exemplen ovan visar funktionernas struktur. Använd din befintliga kod för att implementera dem.

Försök att hålla DOM-manipulation utanför `storage.ts`.

Modulens ansvar är att hantera datalagringen, inte att uppdatera användargränssnittet.

---

## Del 4 – Flytta applikationslogiken

Filen `tasks.ts` ska ansvara för våra uppgifter och den logik som hör till dem.

Börja med att flytta din task-array till denna fil.

```typescript
const tasks: Task[] = [];
```

Vi vill inte exportera själva variabeln direkt. Istället kan andra delar av applikationen hämta uppgifterna genom en funktion.

```typescript
export function getTasks(): Task[] {
    return tasks;
}
```

### Flytta funktionerna

Flytta dina befintliga funktioner som exempelvis används för att:

- Skapa uppgifter.
- Hämta uppgifter.
- Uppdatera uppgifter.
- Ta bort uppgifter.
- Uppdatera status.
- Registrera spenderad tid.
- Söka bland uppgifter.
- Filtrera uppgifter.
- Sortera uppgifter.
- Beräkna statistik.
- Validera uppgifter.

Exportera de funktioner som behöver användas av andra moduler.

### Spara förändringar

Importera funktionen `saveTasks()` från `storage.ts`.

```typescript
import { saveTasks } from "./storage.js";
```

När en förändring görs i task-arrayen ska den fortfarande sparas i Local Storage.

### Initiera uppgifterna

Skapa även en funktion som kan ta emot de uppgifter som lästs in från Local Storage.

```typescript
export function initializeTasks(initialTasks: Task[]): void {
    tasks.length = 0;
    tasks.push(...initialTasks);
}
```

Denna funktion kommer vi senare att använda i `main.ts`.

Kontrollera att applikationen fortfarande fungerar.

---

## Del 5 – Flytta användargränssnittet

Filen `render.ts` ska ansvara för den kod som arbetar med vårt användargränssnitt.

Flytta funktioner som exempelvis:

- `createTaskCard()`
- `renderTasks()`
- `renderStatistics()`
- `renderApp()`
- `getVisibleTasks()`
- `openTaskForm()`
- `closeTaskForm()`
- `showFormError()`

Om du har genomfört tidigare extrauppgifter kan du även flytta funktioner som hanterar:

- Feedbackmeddelanden.
- Teckenräknare.
- Information om senaste sparning.
- Visning och återställning av sparade filterinställningar.

Importera de funktioner och typer som modulen behöver från övriga filer.

### Hantera formulärets redigeringsläge

Variabeln `editingTaskId` ska också flyttas till `render.ts`.

```typescript
let editingTaskId: string | null = null;
```

Variabeln används av funktionerna som öppnar och stänger vårt formulär.

Eftersom andra moduler behöver kunna läsa värdet skapar vi en funktion för detta.

```typescript
export function getEditingTaskId(): string | null {
    return editingTaskId;
}
```

Vi exporterar alltså funktionen, men inte själva variabeln.

### Event listeners i task-korten

De event listeners som skapas tillsammans med våra dynamiska task-kort kan ligga kvar i `createTaskCard()`.

Det gäller exempelvis knapparna för att:

- Redigera en uppgift.
- Ta bort en uppgift.
- Registrera tid.
- Ändra status.

På så sätt behöver `render.ts` inte importera funktioner från `events.ts`.

---

## Del 6 – Flytta händelsehanteringen

Filen `events.ts` ska ansvara för de event listeners som kopplas till applikationens befintliga HTML-element.

Flytta exempelvis händelsehanteringen för:

- Knappen för att skapa en ny uppgift.
- Formulärets `submit`-event.
- Knappen för att avbryta formuläret.
- Sökfältet.
- Statusfiltret.
- Prioritetsfiltret.
- Sorteringen.
- Återställning av filter.
- Import och export av uppgifter, om du har implementerat detta.

Skapa en funktion som ansvarar för att initiera händelsehanteringen.

```typescript
export function initializeEvents(): void {
    // Koppla applikationens event listeners.
}
```

Du kan även dela upp händelsehanteringen i mindre funktioner.

Exempel:

```typescript
export function initializeEvents(): void {
    initializeFilterEvents();
    initializeFormEvents();
    initializeStorageEvents();
}
```

Anpassa funktionerna efter den kod och funktionalitet som finns i din egen applikation.

### Hantera formulärets redigeringsläge

När formuläret skickas behöver vi veta om användaren skapar en ny uppgift eller redigerar en befintlig uppgift.

Importera därför funktionen `getEditingTaskId()` från `render.ts`.

```typescript
import { getEditingTaskId } from "./render.js";
```

I formulärets event listener kan du sedan använda:

```typescript
const editingTaskId = getEditingTaskId();
```

Använd värdet för att avgöra om en uppgift ska skapas eller uppdateras.

---

## Del 7 – Förenkla main.ts

När du har flyttat all kod ska `main.ts` vara betydligt mindre än tidigare.

Filen ska framför allt ansvara för att starta applikationen och samordna de olika modulerna.

Den kan exempelvis se ut så här:

```typescript
import { loadTasks } from "./storage.js";
import { initializeTasks } from "./tasks.js";
import { initializeEvents } from "./events.js";
import { renderApp } from "./render.js";

initializeTasks(loadTasks());
initializeEvents();
renderApp();
```

Om du har implementerat sparade användarinställningar ska även dessa läsas in innan applikationen renderas.

Tanken är att vi genom att läsa `main.ts` snabbt ska kunna förstå hur applikationen startas, utan att behöva läsa all programkod.

---

## Del 8 – Testa applikationen

Nu är det dags att kontrollera att refaktoreringen inte har förstört någon befintlig funktionalitet.

Kompilera projektet med TypeScript.

```bash
npm run build
```

Du kan även använda ditt befintliga watch-kommando under arbetets gång.

Kontrollera sedan applikationen i webbläsaren.

### Checklista

- [ ] Projektet kompileras utan TypeScript-fel.
- [ ] Det finns inga fel i webbläsarens konsol.
- [ ] Det går att skapa en uppgift.
- [ ] Det går att redigera en uppgift.
- [ ] Det går att ta bort en uppgift.
- [ ] Det går att ändra status.
- [ ] Det går att registrera spenderad tid.
- [ ] Sökningen fungerar.
- [ ] Filtreringen fungerar.
- [ ] Sorteringen fungerar.
- [ ] Statistiken uppdateras korrekt.
- [ ] Formulärvalideringen fungerar.
- [ ] Uppgifterna sparas i Local Storage.
- [ ] Uppgifterna finns kvar efter omladdning av sidan.

Om du tidigare har implementerat extrauppgifter ska du även kontrollera att dessa fortfarande fungerar.

---

## Extrauppgift 1 – Separera valideringen

Skapa en ny modul med namnet:

```text
validation.ts
```

Flytta relevanta valideringsfunktioner till den nya modulen.

Exportera funktionerna och importera dem där de behövs.

Fundera över varför validering kan vara ett eget ansvarsområde.

---

## Extrauppgift 2 – Skapa en modul för hjälpfunktioner

Skapa en fil med namnet:

```text
utils.ts
```

Undersök om du har några generella hjälpfunktioner som inte behöver känna till task-arrayen eller vårt användargränssnitt.

Flytta lämpliga funktioner till denna modul.

Undvik att flytta funktioner enbart för att göra en annan fil kortare. Det ska finnas ett tydligt syfte med uppdelningen.

---

## Extrauppgift 3 – Separera ytterligare ansvarsområden

Om du har genomfört extrauppgifterna från Local Storage-övningen kan du prova att dela upp ytterligare delar av applikationen.

Skapa exempelvis:

```text
preferences.ts
backup.ts
```

Låt `preferences.ts` ansvara för sparade användarinställningar.

Låt `backup.ts` ansvara för import och export av JSON-backuper.

Var uppmärksam på vilka moduler som behöver importera varandra.

---

## Extrauppgift 4 – Organisera modulerna i mappar

När en applikation växer kan det vara lämpligt att organisera modulerna i olika mappar.

Prova att skapa en struktur som exempelvis:

```text
src/
├── models/
│   └── types.ts
├── services/
│   ├── storage.ts
│   ├── preferences.ts
│   └── backup.ts
├── features/
│   └── tasks.ts
├── ui/
│   ├── render.ts
│   └── events.ts
├── utils/
│   ├── validation.ts
│   └── utils.ts
└── main.ts
```

Anpassa strukturen efter vilka moduler du har skapat.

Kom ihåg att uppdatera dina importsökvägar när du flyttar filer.

Exempel:

```typescript
import type { Task } from "../models/types.js";
```

Kontrollera att applikationen fortfarande fungerar efter förändringen.

---

## Reflektionsfrågor

Fundera över följande frågor när du är klar med övningen:

1. Vilka fördelar finns det med att dela upp koden i moduler?
2. Vad är skillnaden mellan `import` och `import type`?
3. Varför vill vi inte ha all kod i `main.ts`?
4. Varför ska `storage.ts` inte behöva känna till vårt användargränssnitt?
5. Varför exporterar vi funktionen `getEditingTaskId()` istället för variabeln `editingTaskId`?
6. Finns det någon risk med att dela upp en applikation i för många små moduler?

---

## När du är klar

Gör en Git-commit med dina förändringar och pusha projektet till GitHub.

Exempel på commit-meddelande:

```bash
git add .
git commit -m "Refactor Task Tracker into TypeScript modules"
git push
```

## Förväntat resultat

När du är klar ska din Task Tracker fungera på samma sätt som före övningen.

Skillnaden är att koden nu är uppdelad i flera moduler med tydliga ansvarsområden.

Det viktigaste idag är inte hur många filer du har skapat, utan att du förstår varför koden har delats upp och hur modulerna samarbetar.