
/* ============================================
   YANGONPEDIA TRAVEL
   EXPERIENCE COLLECTION
============================================ */


/* ============================================
   1. EXPERIENCE DATA
============================================ */

const experiences = [

    {
        name: "Bagan – Popa Cycling Trip",
        page: "experiences/popa-cycling.html",
        meta: "Cycling · Bagan / Mount Popa",
        region: "Bagan / Mount Popa",
        type: "Cycling",
        description: "Start your day early at 7:00 AM and leave the temples of Bagan behind for a scenic cycling journey through Myanmar’s countryside. The route takes you approximately 65 km one way to the Popa area, passing through rural villages, palm plantations and local communities.",
        image: "picture/popa-bike.webp"
    },

    {
        name: "Biking in Bagan — Full Day",
        page: "experiences/bagan-full-day.html",
        meta: "Full day · Cycling · Bagan",
        region: "Bagan",
        type: "Cycling",
        description: "Experience the timeless beauty of Bagan from a different perspective — by bicycle, at a pace that gives you time to look beyond the famous landmarks and enjoy the landscapes, stories and local life along the way.",
        image: "picture/bagan-full-day.jpg"
    },

    {
        name: "Biking in Bagan — Half Day",
        page: "experiences/bagan-half-day.html",
        meta: "Half day · Cycling · Bagan",
        region: "Bagan",
        type: "Cycling",
        description: "There is a different way to experience Bagan — one that moves a little slower, follows the quiet roads, and leaves room to notice the little things along the way.",
        image: "picture/bagan-half-day.jpg"
    },

    {
        name: "BAGAN BY E-BIKE",
        page: "experiences/bagan-ebike.html",
        meta: "E-bike · Bagan",
        region: "Bagan",
        type: "Cycling",
        description: "There is something special about exploring Bagan on two wheels. Instead of watching the landscape pass by through a car window, an e-bike gives you the freedom to move at your own pace — stopping whenever a temple catches your eye, pausing for a beautiful view, browsing a local shop, or simply taking a quiet moment to enjoy the landscape.",
        image: "picture/bagan-ebike.jpg"
    },

    {
        name: "CYCLING JOURNEYS",
        page: "experiences/cycling-journeys.html",
        meta: "Cycling · Across Myanmar",
        region: "Across Myanmar",
        type: "Cycling",
        description: "Some journeys are better when you slow down. At Yangonpedia Travel, our Cycling Journeys are designed for travellers who want to experience Myanmar beyond the usual sightseeing route — not simply passing through places by car, but discovering them on two wheels, at your own pace.",
        image: "picture/cycling-journeys.jpg"
    },

    {
        name: "CROW'S BEAK CAVE TREK",
        page: "experiences/crows-beak-trek.html",
        meta: "Trekking · Nature · Kyaikhtiyo",
        region: "Kyaikhtiyo",
        type: "Trekking",
        description: "Beyond the Golden Rock and the well-known pilgrimage route, Kyaikhtiyo has another experience for travellers willing to explore a little further. The trek to Crow’s Beak Cave (Kyee Kan Pa Sak Cave) takes you into the mountain landscape surrounding Kyaikhtiyo, following a natural trail away from the main tourist route.",
        image: "picture/cave.webp"
    },

    {
        name: "What would you like to experience?",
        page: "experiences/discover-myanmar.html",
        meta: "Discover · Myanmar",
        region: "Myanmar",
        type: "Discover",
        description: "You may want to spend your days exploring old cities and stories from the past. You may prefer a quiet place by the water, good food shared around a table, or simply the chance to see how people live beyond the usual tourist routes. Start with what interests you. We’ll help you find the journey that feels right.",
        image: "picture/old-city.jpg"
    },

    {
        name: "Luxury River Journey",
        page: "experiences/luxury-river-journey.html",
        meta: "River journey · Ayeyarwady",
        region: "Ayeyarwady",
        type: "River",
        description: "Step aboard and let the river set the pace as you travel through the heart of Myanmar. From a quiet sunset cruise beside the ancient landscapes of Bagan to longer river journeys along the Ayeyarwady, this is a chance to see the country from a different perspective — unhurried, peaceful and beautifully close to the life along its banks.",
        image: "picture/luxury-river.jpg"
    },

    {
        name: "Hidden Village Discovery",
        page: "experiences/hidden-village.html",
        meta: "Local life · Bagan · Inle · Dala",
        region: "Dala",
        type: "Local life",
        description: "In Bagan and Nyaung-U, it might be a quiet bicycle ride through village paths and fields. Around Inle Lake and Nyaungshwe, it could be a slow journey through small communities where traditional ways of life are still part of the everyday. And in Dala, just across the river from Yangon, a trishaw ride offers a glimpse into neighbourhoods, local markets and the simple rhythm of daily life.",
        image: "picture/hidden-village.jpg"
    },

    {
        name: "Traditional Myanmar Cooking Experience",
        page: "experiences/myanmar-cooking.html",
        meta: "Food & culture · Myanmar",
        region: "Myanmar",
        type: "Culture",
        description: "Step into a local kitchen and discover the flavors, traditions, and hospitality that define Myanmar cuisine. Learn family recipes, explore local markets, and share a meal that connects cultures around the table.",
        image: "picture/cooking.webp"
    }

];


/* ============================================
   2. GET HTML ELEMENTS
============================================ */

const grid = document.getElementById("experienceGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const filterPills = document.getElementById("filterPills");

let active = "All";


/*SHORTEN EXPERIENCE DESCRIPTIONS */

function excerpt(text) {

    if (text.length > 120) {
        return text.slice(0, 127).trimEnd() + "…";
    }

    return text;

}


/* CREATE IMAGE PLACEHOLDER*/

function imagePlaceholder() {

    return `
        <div class="experience-no-image">
            <span>Y<span>P</span></span>
        </div>
    `;

}


/* DISPLAY EXPERIENCE CARDS*/

function render() {

    // Get search keyword
    const term = search.value.trim().toLowerCase();

    // Filter experiences
    const items = experiences.filter(item => {

        const matchesCategory =
            active === "All" || item.type === active;

        const searchableText = [
            item.name,
            item.region,
            item.type,
            item.meta,
            item.description
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(term);

        return matchesCategory && matchesSearch;

    });


    // Create experience cards
    grid.innerHTML = items.map(item => {

        const imageHTML = item.image
            ? `
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                    onerror="this.style.display='none'; this.nextElementSibling.hidden=false;"
                >

                <div class="experience-no-image" hidden>
                    <span>Y<span>P</span></span>
                </div>
            `
            : imagePlaceholder();


        return `
            <article class="destination-card experience-card">

                <a href="${item.page}">

                    <!-- Experience image -->
                    <div class="card-image">

                        ${imageHTML}

                        <span class="card-type">
                            ${item.type === "Culture"
                                ? "Culture & food"
                                : item.type}
                        </span>

                    </div>


                    <!-- Experience information -->
                    <div class="card-content">

                        <span class="card-region">
                            ${item.region}
                        </span>

                        <h3>${item.name}</h3>

                        <p>${excerpt(item.description)}</p>

                        <!-- Local experience page link -->
                        <div class="card-link">
                            View experience <span>↗</span>
                        </div>

                    </div>

                </a>

            </article>
        `;

    }).join("");


    // Update result count
    count.textContent =
        `${items.length} ${items.length === 1
            ? "experience"
            : "experiences"}`;


    // Display empty search message when necessary
    empty.hidden = items.length !== 0;

}


/*  SEARCH FUNCTION*/

search.addEventListener("input", render);


/*  7. CATEGORY FILTER FUNCTION*/

filterPills.addEventListener("click", event => {

    const button = event.target.closest("button[data-filter]");

    if (!button) return;

    // Set selected category
    active = button.dataset.filter;

    // Update active filter button
    document.querySelectorAll(".filter-pill").forEach(item => {

        item.classList.toggle("active", item === button);

    });

    // Refresh experience cards
    render();

});


/* MOBILE NAVIGATION MENU */

document.getElementById("menuBtn")?.addEventListener("click", () => {

    document.getElementById("mainNav")?.classList.toggle("open");

});


/* INITIALIZE EXPERIENCE PAGE*/

// Display all experiences when the page loads
render();
