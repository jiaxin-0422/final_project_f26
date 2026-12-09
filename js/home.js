const savedEventsString = localStorage.getItem("new-events");
const savedEvents = savedEventsString ? JSON.parse(savedEventsString) : [];
const eventGrid = document.querySelector(".event-grid");
const sampleCard = eventGrid.querySelector(".event-card");

for (const savedEvent of savedEvents) {
    const newCard = sampleCard.cloneNode(true);

    const newTitle = newCard.querySelector(".event-front h3");
    newTitle.textContent = savedEvent["event-name"];
    const newTags = newCard.querySelector(".event-tags");
    newTags.replaceChildren();
    const tags = savedEvent["event-tags"].split(",").map(tag => tag.trim());
    for (const tag of tags) {
        if (tag == "") {continue;}
        const newTag = document.createElement("li");
        newTag.textContent = tag;
        newTags.appendChild(newTag);
    }

    const newDate = newCard.querySelector(".event-info li");
    newDate.lastChild.textContent = ` ${savedEvent["event-date"]} · ${savedEvent["event-start-time"]}–${savedEvent["event-end-time"]}`;
    const newLocation = newCard.querySelector(".event-info li:nth-child(2)");
    newLocation.lastChild.textContent = ` ${savedEvent["event-location"]}`;
    const newPlayers = newCard.querySelector(".event-info li:nth-child(3)");
    const spotsLeft = Number(savedEvent["total-spots"])-Number(savedEvent["players-participated"]);
    newPlayers.lastChild.textContent = ` ${spotsLeft} spots left (${savedEvent["players-participated"]} / ${savedEvent["total-spots"]})`;

    const newGames = newCard.querySelector(".event-details > h4 + ul");
    newGames.replaceChildren();
    const games = savedEvent["event-games"].split("\n").map(game => game.trim());
    for (const game of games) {
        if (game == "") {continue;}
        const newGame = document.createElement("li");
        newGame.textContent = game;
        newGames.appendChild(newGame);
    }
    if (newGames.children.length == 0) {
        const newGame = document.createElement("li");
        newGame.textContent = "The actual game is not displayed.";
        newGames.appendChild(newGame);
    }

    const newDescription = newCard.querySelector(".event-description");
    newDescription.querySelectorAll("p").forEach(p => p.remove());
    const descriptionText = document.createElement("p");
    descriptionText.textContent = savedEvent["event-description"];
    newDescription.appendChild(descriptionText);

    const detailsButton = newCard.querySelector(".event-front .event-button");
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "event-button";
    deleteButton.textContent = "Delete Event";
    detailsButton.after(deleteButton);

    deleteButton.addEventListener("click", () => {
        if (localStorage.getItem("new-events") != savedEventsString) {
            window.location.reload();
            return;
        }
        const remainingEvents = savedEvents.filter(event => event != savedEvent);
        localStorage.setItem("new-events", JSON.stringify(remainingEvents));
        window.location.reload();
    });

    eventGrid.insertBefore(newCard, sampleCard);

}

/*
card flip functionality for event cards
*/
for (const card of document.querySelectorAll(".event-card")) {
    const front = card.querySelector(".event-front");
    const details = card.querySelector(".event-details");
    const viewButton = front.querySelector(".event-button");
    const backButton = details.querySelector(".back-to-event");

    viewButton.addEventListener("click", () => {
        card.classList.add("flipped");
        front.hidden = true;
        details.hidden = false;
        viewButton.setAttribute("aria-expanded", "true");
        details.querySelector("h3").focus();
    });

    backButton.addEventListener("click", () => {
        card.classList.remove("flipped");
        front.hidden = false;
        details.hidden = true;
        viewButton.setAttribute("aria-expanded", "false");
        viewButton.focus();
    });
}
