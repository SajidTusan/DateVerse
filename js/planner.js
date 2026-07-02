/**
 * DateVerse Planner Logic Component Module
 * Generates choice matrices dynamically, controls selections, and packages settings payloads securely.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initializing AOS (required so [data-aos] sections become visible on this page)
    try {
        if (typeof AOS !== 'undefined') {
            AOS.init({ duration: 1000, once: true });
        }
    } catch (e) {
        console.warn('AOS failed to initialize, continuing without scroll animations.', e);
    }

    // Check security token to prevent direct URL hijacking without name registration
    const registeredUser = localStorage.getItem('dateverse-user-name');
    if (!registeredUser) {
        window.location.href = 'index.html';
        return;
    }

    // UI Configuration Data Arrays
    const systemVenuesList = [
        { id: 'coffee', label: 'Coffee Shop', icon: '☕' },
        { id: 'pizza', label: 'Pizza Hut', icon: '🍕' },
        { id: 'burger_hub', label: 'Burger Place', icon: '🍔' },
        { id: 'restaurant', label: 'Fine Dining Restaurant', icon: '🍷' },
        { id: 'park', label: 'Botanical Park', icon: '🌳' },
        { id: 'movie', label: 'Cineplex Movie Night', icon: '🎬' },
        { id: 'beach', label: 'Sunset Beach Walk', icon: '🏖️' },
        { id: 'mall', label: 'Shopping Mall', icon: '🛍️' },
        { id: 'rooftop', label: 'Rooftop Lounge', icon: '🌆' },
        { id: 'library', label: 'Cozy Library Café', icon: '📚' }
    ];

    const systemFoodsList = [
        { id: 'pizza_slice', label: 'Pizza', icon: '🍕' },
        { id: 'burger_gourmet', label: 'Gourmet Burger', icon: '🍔' },
        { id: 'espresso', label: 'Premium Coffee', icon: '☕' },
        { id: 'icecream', label: 'Gelato Ice Cream', icon: '🍨' },
        { id: 'fuska', label: 'Spicy Fuska', icon: '🥣' },
        { id: 'cake', label: 'Red Velvet Cake', icon: '🍰' },
        { id: 'pasta', label: 'Creamy Pasta', icon: '🍝' },
        { id: 'chicken', label: 'Fried Chicken', icon: '🍗' },
        { id: 'cold_coffee', label: 'Frappé Cold Coffee', icon: '🥤' },
        { id: 'ramen', label: 'Authentic Ramen', icon: '🍜' },
        { id: 'sushi', label: 'Premium Sushi', icon: '🍣' },
        { id: 'fries', label: 'Cheesy Fries', icon: '🍟' },
        { id: 'mocktail', label: 'Fruity Mocktail', icon: '🍹' },
        { id: 'donut', label: 'Glazed Donut', icon: '🍩' }
    ];

    // Inject Venues Array dynamically inside the DOM Element container structure
    const venuesContainerNode = document.getElementById('venues-container');
    if (venuesContainerNode) {
        systemVenuesList.forEach(venue => {
            const cardEl = document.createElement('div');
            cardEl.className = 'selection-item-card venue-card-element';
            cardEl.setAttribute('data-id', venue.id);
            cardEl.setAttribute('data-name', venue.label);
            cardEl.innerHTML = `
                <div class="card-visual-frame">${venue.icon}</div>
                <div class="card-label-text">${venue.label}</div>
            `;
            venuesContainerNode.appendChild(cardEl);

            // Establish unique singular configuration selections handler rules mechanics
            cardEl.addEventListener('click', function() {
                playSoundEffect('sound-select');
                document.querySelectorAll('.venue-card-element').forEach(el => el.classList.remove('selected'));
                this.classList.add('selected');
            });
        });
    }

    // Inject Multi-Select Choice Items arrays inside the target foods DOM structure wrapper context
    const foodsContainerNode = document.getElementById('foods-container');
    if (foodsContainerNode) {
        systemFoodsList.forEach(food => {
            const cardEl = document.createElement('div');
            cardEl.className = 'selection-item-card food-card-element';
            cardEl.setAttribute('data-id', food.id);
            cardEl.setAttribute('data-name', food.label);
            cardEl.innerHTML = `
                <div class="card-visual-frame">${food.icon}</div>
                <div class="card-label-text">${food.label}</div>
            `;
            foodsContainerNode.appendChild(cardEl);

            // Establish toggling behaviors state tracking mapping logic operations rulesets
            cardEl.addEventListener('click', function() {
                playSoundEffect('sound-select');
                this.classList.toggle('selected');
            });
        });
    }

    // Initialize Flatpickr Time/Date engines
    const datePickerInstance = flatpickr("#date-picker", {
        minDate: "today",
        dateFormat: "F j, Y",
        animate: true
    });

    const timePickerInstance = flatpickr("#time-picker", {
        enableTime: true,
        noCalendar: true,
        dateFormat: "h:i K",
        animate: true
    });

    // Navigation fallback utilities definitions
    const backBtnNode = document.getElementById('back-to-home');
    if (backBtnNode) {
        backBtnNode.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Compilation Packaging Pipeline Event listener triggers on Submission Form
    const formalPlannerForm = document.getElementById('date-planner-form');
    if (formalPlannerForm) {
        formalPlannerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            playSoundEffect('sound-click');

            const chosenDateString = document.getElementById('date-picker').value;
            const chosenTimeString = document.getElementById('time-picker').value;
            const chosenVenueNode = document.querySelector('.venue-card-element.selected');
            
            const selectedFoodNodesCollection = document.querySelectorAll('.food-card-element.selected');
            const messageStatementString = document.getElementById('special-message').value.trim();

            // Validate constraints inputs fully before packaging execution parameters
            if (!chosenDateString || !chosenTimeString) {
                alert("Please select a specific date and time coordinates configuration context! 🗓️");
                return;
            }
            if (!chosenVenueNode) {
                alert("Please choose a location to hold our magical rendezvous! 📍");
                return;
            }
            if (selectedFoodNodesCollection.length === 0) {
                alert("Please pick at least one continuous treat item configuration element! 🍰");
                return;
            }

            // Extract values strings array collections mapping lists safely
            const processedVenueTitle = chosenVenueNode.getAttribute('data-name');
            const packagedFoodsArray = [];
            selectedFoodNodesCollection.forEach(node => {
                packagedFoodsArray.push(node.getAttribute('data-name'));
            });

            // Persist the structured session context dataset directly to LocalStorage mechanisms safely
            localStorage.setItem('dateverse-target-date', chosenDateString);
            localStorage.setItem('dateverse-target-time', chosenTimeString);
            localStorage.setItem('dateverse-target-venue', processedVenueTitle);
            localStorage.setItem('dateverse-target-foods', JSON.stringify(packagedFoodsArray));
            localStorage.setItem('dateverse-target-message', messageStatementString || "No extra requirements added.");

            // Accelerate and slide outwards to route dashboard metrics parameters smoothly
            gsap.to('main', {
                duration: 0.5,
                opacity: 0,
                y: -30,
                onComplete: () => {
                    window.location.href = 'success.html';
                }
            });
        });
    }
});