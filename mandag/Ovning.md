# Task Tracker – Day 10: JSON and localStorage

## Introduktion

Hittills har vår Task Tracker lagrat all information i en array i arbetsminnet. Det innebär att alla förändringar försvinner när vi laddar om sidan eller stänger webbläsaren.

Idag ska vi lösa detta problem genom att använda JSON och localStorage.

När dagens uppgift är färdig ska applikationen automatiskt spara alla uppgifter och läsa tillbaka dem när applikationen startar.

Du fortsätter att arbeta i ditt befintliga Task Tracker-projekt.

## Lärandemål

Efter dagens uppgift ska du kunna:

- Förstå hur JSON används för att representera data.
- Konvertera objekt och arrayer med `JSON.stringify()`.
- Konvertera JSON tillbaka till JavaScript-värden med `JSON.parse()`.
- Spara och hämta information med localStorage.
- Hantera grundläggande fel med `try` och `catch`.
- Skapa persistent lagring i en webbapplikation.
- Använda DevTools för att inspektera och felsöka lagrad information.

---

## Del 1 – Förbered applikationen

Starta ditt befintliga Task Tracker-projekt.

Starta TypeScript-kompilatorn:

```bash
npm run watch
```

Starta applikationen med Live Server.

Kontrollera att funktionaliteten från föregående lektion fungerar innan du fortsätter.

Skapa en ny uppgift och ladda sedan om sidan.

### Fundera på

- Varför försvinner den nya uppgiften?
- Varför kommer våra ursprungliga testuppgifter tillbaka?
- Var lagras informationen medan applikationen körs?

---

## Del 2 – Experimentera med JSON

Innan du förändrar applikationen ska du experimentera lite med JSON i webbläsarens Console.

Skapa följande objekt:

```js
const exampleTask = {
    title: "Learn localStorage",
    priority: "high",
    estimatedMinutes: 30,
    completed: false
};
```

Gör sedan följande:

1. Konvertera objektet till JSON med `JSON.stringify()`.
2. Skriv ut resultatet i Console.
3. Använd `typeof` för att kontrollera resultatets datatyp.
4. Konvertera JSON-strängen tillbaka till ett objekt med `JSON.parse()`.
5. Skriv ut objektets titel.
6. Ändra titeln på det nya objektet.
7. Kontrollera om det ursprungliga objektet också förändrades.

### Fundera på

- Vad är skillnaden mellan ett JavaScript-objekt och JSON?
- Vilken datatyp får vi tillbaka från `JSON.stringify()`?
- Varför behöver vi använda `JSON.parse()`?

Dessa experiment behöver inte sparas i projektets källkod.

---

## Del 3 – Experimentera med localStorage

Fortsätt arbeta i webbläsarens Console.

Spara en enkel sträng:

```js
localStorage.setItem("demo-username", "Alex");
```

Gör sedan följande:

1. Hämta värdet med `localStorage.getItem()`.
2. Ladda om sidan.
3. Kontrollera att värdet fortfarande finns kvar.
4. Uppdatera värdet till ett annat namn.
5. Kontrollera att värdet har uppdaterats.
6. Ta bort värdet med `localStorage.removeItem()`.
7. Försök hämta värdet igen.

### Spara ett objekt

Skapa ett valfritt JavaScript-objekt och spara det i localStorage med hjälp av JSON.

Använd nyckeln:

```text
demo-task
```

Hämta sedan informationen och konvertera tillbaka den till ett objekt.

Kontrollera att du kan läsa objektets egenskaper.

### Inspektera informationen

Öppna DevTools och navigera till:

```text
Application → Local Storage
```

Välj adressen där din Task Tracker körs.

Kontrollera att du kan:

- Hitta den sparade informationen.
- Läsa informationen.
- Ändra informationen.
- Ta bort informationen.

Ta bort dina tillfälliga demo-nycklar när du är färdig.

Använd `removeItem()` i stället för `clear()` så att du inte av misstag tar bort annan information.

---

## Del 4 – Skapa en lagringsnyckel

Nu ska du börja integrera localStorage i Task Tracker.

Öppna `src/main.ts`.

Lägg till följande konstant i Data-sektionen:

```ts
const STORAGE_KEY = "task-tracker-tasks";
```

Din Data-sektion bör nu se ut ungefär så här:

```ts
// Data

const STORAGE_KEY = "task-tracker-tasks";

const tasks: Task[] = [];

let editingTaskId: string | null = null;
```

Använd konstanten varje gång du läser eller sparar uppgifter i localStorage.

### Fundera på

Varför är det bättre att använda en konstant än att skriva samma sträng på flera olika platser i koden?

---

## Del 5 – Spara uppgifter

Skapa en ny sektion mellan Data och Application logic:

```ts
// Storage
```

Skapa följande funktion:

```ts
function saveTasks(): void {
    // Your code here
}
```

Funktionen ska:

1. Konvertera hela `tasks`-arrayen till JSON.
2. Spara JSON-strängen i localStorage.
3. Använda `STORAGE_KEY` som nyckel.
4. Hantera eventuella exceptions med `try/catch`.
5. Skriva ut ett tydligt felmeddelande i Console om lagringen misslyckas.

### Tips

Du kommer att behöva:

```ts
JSON.stringify()
```

och:

```ts
localStorage.setItem()
```

Du behöver inte konvertera varje uppgift individuellt. Hela arrayen kan konverteras på en gång.

---

## Del 6 – Läsa sparade uppgifter

Skapa ytterligare en funktion i Storage-sektionen:

```ts
function loadTasks(): Task[] {
    // Your code here
}
```

Funktionen ska:

1. Hämta informationen från localStorage.
2. Returnera en tom array om informationen saknas.
3. Konvertera den sparade JSON-strängen med `JSON.parse()`.
4. Kontrollera att resultatet är en array.
5. Returnera den hämtade arrayen.
6. Hantera eventuella exceptions med `try/catch`.
7. Returnera en tom array om ett fel uppstår.

### Tips – saknad information

Kom ihåg att `localStorage.getItem()` returnerar `null` om nyckeln inte finns.

### Tips – kontrollera informationen

Använd:

```ts
Array.isArray()
```

Du kan kasta ett eget fel med:

```ts
throw new Error("Stored tasks must be an array");
```

Använd gärna typen `unknown` för informationen som kommer från `JSON.parse()` innan du kontrollerar den.

### Viktigt

I dagens grunduppgift räcker det att kontrollera att informationen är en array.

Du behöver inte kontrollera samtliga egenskaper i varje enskilt Task-objekt.

Det innebär dock att vår validering ännu inte kan garantera att alla sparade uppgifter är giltiga.

---

## Del 7 – Spara information vid förändringar

Nu har du en funktion som kan spara uppgifterna.

Du behöver anropa den varje gång informationen i `tasks`-arrayen förändras.

Uppdatera följande befintliga funktioner:

| Funktion | När informationen ska sparas |
| --- | --- |
| `addTask()` | Efter att en uppgift har skapats |
| `updateTask()` | Efter att en uppgift har redigerats |
| `updateTaskStatus()` | Efter att status har ändrats |
| `addSpentTime()` | Efter att tid har registrerats |
| `removeTask()` | Efter att en uppgift har tagits bort |

Anropa:

```ts
saveTasks();
```

efter att respektive funktion har förändrat informationen.

### Viktigt

Informationen ska endast sparas efter en lyckad förändring.

Om exempelvis valideringen misslyckas eller en uppgift inte kan hittas behöver du inte spara informationen igen.

Du ska inte anropa `saveTasks()` i funktioner som enbart läser eller presenterar information.

Exempel på sådana funktioner är:

- `getTasks()`
- `getTaskById()`
- `searchTasks()`
- `getVisibleTasks()`
- `renderTasks()`
- `renderStatistics()`
- `renderApp()`

Att söka, filtrera eller sortera uppgifter förändrar inte innehållet i vår ursprungliga tasks-array.

---

## Del 8 – Uppdatera applikationens uppstart

Längst ned i `main.ts` har du sedan tidigare en Application-sektion där du skapar ett antal testuppgifter.

Dessa uppgifter skapas varje gång applikationen startar.

Ta bort all hårdkodad testdata, inklusive de anrop som uppdaterar testuppgifternas status och registrerar tid.

Applikationen ska i stället:

1. Läsa sparade uppgifter från localStorage.
2. Lägga in uppgifterna i `tasks`-arrayen.
3. Initiera applikationens eventhanterare.
4. Rendera applikationen.

### Tips

Eftersom vår `tasks`-array är deklarerad med `const` kan vi inte tilldela den en helt ny array.

Vi kan däremot förändra innehållet i den.

Använd `push()` tillsammans med spread operator:

```ts
tasks.push(...loadTasks());
```

Kom ihåg att informationen ska läsas innan applikationen renderas.

### Första besöket

Om det inte finns några sparade uppgifter ska applikationen starta med en tom lista.

Användaren ska själv kunna skapa sina första uppgifter.

---

## Del 9 – Testa applikationen

Det är viktigt att du testar hela applikationen efter dagens förändringar.

### Test 1 – Skapa uppgifter

- [ ] Skapa minst tre uppgifter.
- [ ] Ladda om sidan.
- [ ] Kontrollera att alla uppgifter finns kvar.
- [ ] Kontrollera att inga dubbletter har skapats.

### Test 2 – Redigera uppgifter

- [ ] Redigera titeln på en uppgift.
- [ ] Ändra uppgiftens beskrivning.
- [ ] Ändra uppgiftens prioritet.
- [ ] Ladda om sidan.
- [ ] Kontrollera att förändringarna finns kvar.

### Test 3 – Status och tid

- [ ] Ändra status på en uppgift.
- [ ] Registrera tid med knappen `+15 min`.
- [ ] Ladda om sidan.
- [ ] Kontrollera att status och registrerad tid finns kvar.
- [ ] Kontrollera att statistiken är korrekt.

### Test 4 – Ta bort uppgifter

- [ ] Ta bort en uppgift.
- [ ] Ladda om sidan.
- [ ] Kontrollera att uppgiften inte kommer tillbaka.
- [ ] Ta bort samtliga uppgifter.
- [ ] Ladda om sidan.
- [ ] Kontrollera att listan fortfarande är tom.

### Test 5 – Sökning, filtrering och sortering

- [ ] Kontrollera att sökfunktionen fortfarande fungerar.
- [ ] Kontrollera att statusfiltret fungerar.
- [ ] Kontrollera att prioritetsfiltret fungerar.
- [ ] Kontrollera att sorteringen fungerar.
- [ ] Kontrollera att statistiken fortfarande baseras på samtliga uppgifter.

Filterinställningarna behöver inte finnas kvar efter omladdning i grunduppgiften.

### Test 6 – Saknad information

Använd endast testdata i de följande testerna, eftersom de innebär att sparad information förändras eller tas bort.

Öppna DevTools och ta bort nyckeln:

```text
task-tracker-tasks
```

Ladda om sidan.

- [ ] Applikationen startar utan att krascha.
- [ ] Uppgiftslistan är tom.
- [ ] Statistiken visar korrekta värden.
- [ ] Det går att skapa nya uppgifter.

### Test 7 – Ogiltig JSON

Öppna webbläsarens Console och kör:

```js
localStorage.setItem("task-tracker-tasks", "Invalid JSON");
```

Ladda om sidan.

- [ ] Applikationen startar utan att krascha.
- [ ] Ett felmeddelande visas i Console.
- [ ] Uppgiftslistan är tom.
- [ ] Det går fortfarande att skapa nya uppgifter.

### Test 8 – Felaktig datastruktur

Spara giltig JSON som inte representerar en array:

```js
localStorage.setItem(
    "task-tracker-tasks",
    JSON.stringify({ name: "Alex" })
);
```

Ladda om sidan.

- [ ] Applikationen upptäcker att informationen inte är en array.
- [ ] Ett felmeddelande visas i Console.
- [ ] Applikationen startar med en tom uppgiftslista.

Ta bort den felaktiga informationen när du är färdig.

Observera att nästa lyckade lagring också kan skriva över den felaktiga informationen.

---

# Frivilliga extrauppgifter

Gör klart grunduppgiften och testa den ordentligt innan du börjar med extrauppgifterna.

Du behöver inte göra samtliga extrauppgifter.

---

## Extra 1 – Spara filter och sorteringsinställningar

**Svårighetsgrad: Enkel**

Just nu återställs våra filter och sorteringsinställningar varje gång vi laddar om sidan.

Gör det möjligt för applikationen att komma ihåg användarens inställningar.

Spara exempelvis:

- Söktext.
- Valt statusfilter.
- Valt prioritetsfilter.
- Vald sortering.

Skapa ett interface för inställningarna:

```ts
interface UserPreferences {
    search: string;
    status: string;
    priority: string;
    sort: string;
}
```

Använd en separat lagringsnyckel:

```ts
const PREFERENCES_STORAGE_KEY = "task-tracker-preferences";
```

Skapa funktioner för att spara och läsa inställningarna:

```ts
function savePreferences(): void {
    // Your code here
}

function loadPreferences(): void {
    // Your code here
}
```

### Krav

- Inställningarna ska sparas när användaren förändrar dem.
- Inställningarna ska läsas vid uppstart.
- Inställningarna ska återställas innan uppgiftslistan renderas.
- Reset filters ska även uppdatera de sparade inställningarna.
- Saknad eller felaktig information ska hanteras.

### Fundera på

Varför är det bra att använda en separat lagringsnyckel för användarinställningar?

---

## Extra 2 – Clear all tasks

**Svårighetsgrad: Enkel**

Lägg till en knapp som gör det möjligt att ta bort samtliga uppgifter.

Knappen ska ha texten:

```text
Clear all tasks
```

Skapa en funktion:

```ts
function clearTasks(): void {
    // Your code here
}
```

### Krav

- Användaren ska få en bekräftelse innan uppgifterna tas bort.
- Samtliga uppgifter ska tas bort från arrayen.
- Den tomma arrayen ska sparas i localStorage.
- Gränssnittet ska uppdateras.
- Statistiken ska uppdateras.
- Uppgifterna får inte komma tillbaka efter omladdning.
- Eventuella användarinställningar ska finnas kvar.

### Tips

Eftersom arrayen är deklarerad med `const` kan du exempelvis tömma den genom att förändra dess `length`.

Använd inte `localStorage.clear()`.

---

## Extra 3 – Visa när informationen senast sparades

**Svårighetsgrad: Enkel**

Lägg till information i gränssnittet som visar när uppgifterna senast sparades.

Exempel:

```text
Last saved: 2026-12-21 14:35:12
```

Använd en separat lagringsnyckel:

```ts
const LAST_SAVED_STORAGE_KEY = "task-tracker-last-saved";
```

### Krav

- Tidpunkten ska uppdateras efter en lyckad lagring av uppgifterna.
- Tidpunkten ska sparas i localStorage.
- Tidpunkten ska visas i gränssnittet.
- Informationen ska finnas kvar efter omladdning.
- Om ingen lagring har gjorts ska ett lämpligt meddelande visas.
- Tidpunkten ska inte uppdateras om lagringen av uppgifterna misslyckas.

### Tips

Skapa en ISO-sträng med:

```ts
new Date().toISOString()
```

Du kan sedan formatera datumet med:

```ts
new Date(savedDate).toLocaleString("sv-SE")
```

---

## Extra 4 – Exportera uppgifter till en JSON-fil

**Svårighetsgrad: Medel**

Gör det möjligt för användaren att ladda ned en säkerhetskopia av sina uppgifter.

Lägg till en knapp med texten:

```text
Export tasks
```

När användaren klickar på knappen ska en JSON-fil laddas ned.

Filnamn:

```text
task-tracker-backup.json
```

### Krav

- Samtliga uppgifter ska inkluderas i filen.
- Informationen ska representeras som giltig JSON.
- JSON-filen ska vara formaterad så att den är enkel att läsa.
- Exporten får inte förändra innehållet i tasks-arrayen.
- Exporten ska fungera även om listan är tom.
- Tillfälliga object URLs ska frigöras efter användning.

### Tips

Undersök hur följande fungerar:

```ts
JSON.stringify()
```

```ts
Blob
```

```ts
URL.createObjectURL()
```

```ts
URL.revokeObjectURL()
```

Du kan skapa ett tillfälligt länkelement med:

```ts
document.createElement("a")
```

Undersök även egenskapen `download` på ett länkelement.

---

## Extra 5 – Importera uppgifter från en JSON-fil

**Svårighetsgrad: Avancerad**

Gör det möjligt för användaren att importera en tidigare exporterad JSON-fil.

Lägg till ett filfält eller en knapp med texten:

```text
Import tasks
```

Du kan använda ett filfält:

```html
<input type="file" accept=".json,application/json">
```

### Krav

- Användaren ska kunna välja en JSON-fil.
- Filens innehåll ska läsas.
- Informationen ska konverteras med `JSON.parse()`.
- Informationen ska valideras innan den används.
- Användaren ska få en bekräftelse innan befintliga uppgifter ersätts.
- Befintliga uppgifter ska ersättas med de importerade uppgifterna.
- Den nya informationen ska sparas i localStorage.
- Gränssnittet och statistiken ska uppdateras.
- Felaktiga filer ska hanteras utan att applikationen kraschar.
- Befintliga uppgifter ska inte förändras om importen misslyckas.

### Validering

Till skillnad från grunduppgiften ska du här kontrollera att varje importerat objekt faktiskt representerar en giltig uppgift.

Kontrollera bland annat:

- Att informationen är en array.
- Att varje uppgift är ett objekt.
- Att obligatoriska egenskaper finns.
- Att egenskaperna har korrekta datatyper.
- Att titel och eventuell beskrivning följer våra valideringsregler.
- Att prioritet har ett giltigt värde.
- Att status har ett giltigt värde.
- Att uppskattad tid är ett positivt heltal.
- Att registrerad tid är ett ändligt, icke-negativt tal.
- Att `createdAt` innehåller en giltig datumsträng.
- Att uppgifterna har unika och icke-tomma ID:n.

### Tips

Undersök:

```ts
FileReader
```

eller:

```ts
File.text()
```

Du kan även undersöka hur egna type guards fungerar i TypeScript.

Den här extrauppgiften innehåller koncept som vi ännu inte har gått igenom fullt ut. Du behöver därför undersöka och experimentera på egen hand.

---

# Reflektionsfrågor

Fundera på följande frågor när du är färdig med dagens uppgift.

1. Vad är skillnaden mellan ett JavaScript-objekt och JSON?
2. Varför behöver vi använda `JSON.stringify()` tillsammans med localStorage?
3. Vad händer om vi försöker tolka ogiltig JSON?
4. Vad returnerar `localStorage.getItem()` om en nyckel saknas?
5. Varför använder vi `try/catch` när vi läser och sparar information?
6. Varför behöver vi inte spara information varje gång vi renderar gränssnittet?
7. Varför är TypeScript-typer inte tillräckliga för att validera information som hämtas från localStorage?
8. Vilka begränsningar finns med localStorage?
9. Varför bör vi inte lagra känslig information i localStorage?
10. Vad händer med den sparade informationen om vi byter port i Live Server?

---

# Checklista innan du avslutar

- [ ] Applikationen kompileras utan TypeScript-fel.
- [ ] Applikationen startar utan oväntade fel i Console.
- [ ] Uppgifter sparas automatiskt.
- [ ] Uppgifter läses automatiskt vid uppstart.
- [ ] Skapade uppgifter finns kvar efter omladdning.
- [ ] Redigerade uppgifter finns kvar efter omladdning.
- [ ] Statusändringar finns kvar efter omladdning.
- [ ] Registrerad tid finns kvar efter omladdning.
- [ ] Borttagna uppgifter kommer inte tillbaka.
- [ ] En tom uppgiftslista förblir tom efter omladdning.
- [ ] Saknad information hanteras.
- [ ] Ogiltig JSON hanteras.
- [ ] Felaktig datastruktur hanteras på arraynivå.
- [ ] Ingen hårdkodad testdata skapas vid uppstart.
- [ ] Tidigare funktionalitet fungerar fortfarande.
- [ ] Koden är tydlig och strukturerad.
- [ ] Tillfällig testkod har tagits bort.

---

# Git och GitHub

Bygg projektet:

```bash
npm run build
```

Kontrollera dina förändringar:

```bash
git status
```

Skapa en commit:

```bash
git add .
git commit -m "Add persistent task storage with localStorage"
git push
```

---

# Inför nästa lektion

Vår Task Tracker har nu stöd för:

- Skapa uppgifter.
- Visa uppgifter.
- Redigera uppgifter.
- Ta bort uppgifter.
- Ändra status.
- Registrera tid.
- Söka, filtrera och sortera.
- Visa statistik.
- Hantera formulär och validering.
- Spara information mellan olika besök.

Applikationen börjar bli ganska omfattande, och all TypeScript-kod ligger fortfarande i en enda fil.

Under nästa lektion ska vi arbeta med moduler, import, export och projektstruktur.

Vi ska dela upp vår befintliga kod i mindre filer med tydliga ansvarsområden, utan att förlora den funktionalitet vi har byggt upp.

---

**Lycka till!**