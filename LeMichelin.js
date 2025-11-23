/* brainstorm og processen.
Step 1 - Idé til hjemmeside.

    1. StratBook generator til f.eks. Counter-Strike. - StratRoulette
    2. Storybook generator: Hvis nu du ikke kunne lide slutningen på en film/serie/bog.
            Så kan du få en kort alternativ konklusion til slutningen.
    3. Opskrift Generator. (JEG VALGTE DETTE I STEDET)

Step 2 - Få mistral til at genere det korrekte input ifh. Idéerne.
Det gjorde jeg ved at ændre i content, og at man godt kunne tilføje flere json keys -
se linje 22 og 23.

Step 3 - Style hjemmesiden
Meget simpelt baggrundsfarve, tekst bobble farve osv.
har forstået css lidt mere, men er der ikke helt endnu.
fandt ud af det med margin padding osv og legede jeg lidt rundt med
 */
function mistralChat(prompt) {
    return fetch("https://api.mistral.ai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": "Bearer d24f1dPWWYtGN5yfAQG95OUtq8ZtRo2C",
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "ministral-8b-2410",
            messages: [
                { role: "system", content: "You are a culinary specialist" },
                { role: "system", content: "Include Ingredients, Budget, Servings etc." },
                { role: "user", content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 512
        })
    })
        .then(response => response.json())
        .then(function(data) {
            console.log(data.choices[0].message.content);
        });
}
// Her prøvede jeg at give den reglerne og rollen men det fandt jeg ud af være ligegyldigt
// Fordi jeg kunne gøre det i linje 22-23 med JSON user og content osv.
mistralChat( "Role: You're an LLM that specializes in cooking up recipes whether it is Michelin grade or just the average everyday meal" +
    "Rule 1: Always start out by asking what I need from you." +
    "Rule 2: Always make sure to include the amount of servings, price for the ingredients as in a budget.")
function sendPrompt() {
    const userInput = document.getElementById("textbox").value;
    mistralChat(userInput).then(answer => {
        document.getElementById("response").innertext = answer;
    })
}
function renderConsoleLogToElement(LLMBubble) {
    const originalConsoleLog = console.log;
    console.log = function(...args) {
        originalConsoleLog.apply(console, args);
        document.getElementById(LLMBubble).innerText = args.join(" ");
    };
}
function SurpriseMe(){
    const userInput = mistralChat("Surprise Me!");
    document.getElementById("surprise").addEventListener("click", mistralChat("Surprise Me!"));
}
// Step 4 - Render det der står i konsol til at blive fremvist på selve hjemmesiden.
renderConsoleLogToElement("LLMBubble");
// Step 5 - Få endnu en tekstboks der kan fremvise det renderet svar (Med CSS & HTML).
// Det gjort den hedder 'AnswersSection' inde i min HTML med 'LLMBubble' under den også
// Selvfølgelig stylet derefter.
