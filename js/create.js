/*
submit functionality for create event form
*/
const eventForm = document.getElementById("event-form");

eventForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(eventForm);
    const newEvent = Object.fromEntries(formData.entries());

    const joined = Number(newEvent["players-participated"]);
    const capacity = Number(newEvent["total-spots"]);

    if (joined > capacity) {
        alert("The number of participants cannot exceed the total number of spots available.");
        return;
    }

    const startTime = newEvent["event-start-time"];
    const endTime = newEvent["event-end-time"];

    if (startTime >= endTime) {
        alert("The start time must be earlier than the end time.");
        return;
    }

    const savedEvents = JSON.parse(localStorage.getItem("new-events")) || [];
    savedEvents.unshift(newEvent);
    localStorage.setItem("new-events", JSON.stringify(savedEvents));

    window.location.href = "index.html";
});
