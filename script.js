// 1. Initial predefined array of events
let events = [
    { id: 1, name: "Tech Innovations Summit", date: "2026-08-12", description: "Explore upcoming framework designs and front-end tools." },
    { id: 2, name: "Retro Music Night", date: "2026-02-14", description: "An evening featuring classic jazz tracks and vinyl records." },
    { id: 3, name: "Local Art Exhibition", date: "2026-10-05", description: "Showcasing visual installations from regional contemporary artists." }
];

// DOM Elements
const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warningMessage = document.getElementById("warningMessage");
const searchBar = document.getElementById("searchBar");

// 2. Function to render events onto the page
function renderEvents(eventsArray) {
    // Clear out the container first
    eventList.innerHTML = "";

    // Sort events by date in ascending order automatically
    eventsArray.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Get today's system date to evaluate past events
    const today = new Date();

    eventsArray.forEach(event => {
        const eventDate = new Date(event.date);
        
        // Determine if the event date is in the past
        const isPast = eventDate < today;

        // Create the card element
        const card = document.createElement("div");
        card.className = `event-card ${isPast ? 'past-event' : ''}`;

        card.innerHTML = `
            <h3>${event.name}</h3>
            <div class="event-date">Date: ${event.date}</div>
            <p class="event-desc">${event.description}</p>
            <button class="delete-btn" onclick="deleteEvent(${event.id})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// 3. Add Event Dynamic Handler
eventForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Stop standard form page reloading

    const nameInput = document.getElementById("eventName").value.trim();
    const dateInput = document.getElementById("eventDate").value;
    const descInput = document.getElementById("eventDesc").value.trim();

    // Form Validation: Ensure all fields are filled out
    if (!nameInput || !dateInput || !descInput) {
        warningMessage.className = "warning-visible";
        return;
    }

    // Hide warning if form passes validation
    warningMessage.className = "warning-hidden";

    // Create and add new object
    const newEvent = {
        id: Date.now(), // Creates a unique ID
        name: nameInput,
        date: dateInput,
        description: descInput
    };

    events.push(newEvent);
    
    // Reset form fields
    eventForm.reset();

    // Re-render updated array list
    renderEvents(events);
});

// 4. Delete Event Handler
function deleteEvent(id) {
    // Keep elements that don't match the selected card ID
    events = events.filter(event => event.id !== id);
    renderEvents(events);
}

// 5. Search Bar Filter Implementation
searchBar.addEventListener("input", function(e) {
    const searchTerm = e.target.value.toLowerCase();
    
    const filteredEvents = events.filter(event => {
        return event.name.toLowerCase().includes(searchTerm) || event.date.includes(searchTerm);
    });

    renderEvents(filteredEvents);
});

// Run rendering function immediately upon page load execution
renderEvents(events);