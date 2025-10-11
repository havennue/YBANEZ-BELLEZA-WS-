// Assume this is the server endpoint
const API_URL = '/api/items';

// Get DOM elements
const itemsList = document.getElementById('items-list');
const createForm = document.getElementById('create-form');
const newItemText = document.getElementById('new-item-text');

// --- Helper Functions ---

// Function to generate a unique ID (for front-end testing when no actual server is running)
// Replace with the ID returned by a real server in production
let nextId = 1;
const generateFakeId = () => nextId++;


// --- R (Read) - Fetch and Display Items ---

async function fetchItems() {
    try {
        // Simulating a GET request to the server
        // const response = await fetch(API_URL);
        // const items = await response.json();

        // FAKE DATA for standalone testing:
        const items = JSON.parse(localStorage.getItem('crud-items') || '[]');

        renderItems(items);
    } catch (error) {
        console.error('Error fetching items:', error);
        alert('Failed to load items. Check the console for details.');
    }
}

function renderItems(items) {
    itemsList.innerHTML = ''; // Clear existing list

    items.forEach(item => {
        const li = document.createElement('li');
        li.setAttribute('data-id', item.id);

        // Initial view: Text and buttons
        li.innerHTML = `
            <span class="item-text">${item.name}</span>
            <div class="list-actions">
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        itemsList.appendChild(li);
    });
}

// --- C (Create) - Add New Item ---

createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = newItemText.value.trim();

    if (!name) return;

    const newItem = {
        // A real server would assign the ID, but we fake one here
        id: generateFakeId(),
        name: name
    };

    try {
        // const response = await fetch(API_URL, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(newItem)
        // });
        // const createdItem = await response.json();

        // FAKE STORAGE for standalone testing:
        let items = JSON.parse(localStorage.getItem('crud-items') || '[]');
        items.push(newItem);
        localStorage.setItem('crud-items', JSON.stringify(items));

        newItemText.value = ''; // Clear the input
        fetchItems(); // Refresh the list
    } catch (error) {
        console.error('Error creating item:', error);
        alert('Failed to add item.');
    }
});


// --- U (Update) & D (Delete) - Delegation for List Actions ---

itemsList.addEventListener('click', (e) => {
    const li = e.target.closest('li');
    if (!li) return;

    const id = li.getAttribute('data-id');

    if (e.target.classList.contains('delete-btn')) {
        // D (Delete)
        deleteItem(id);
    } else if (e.target.classList.contains('edit-btn')) {
        // U (Update) - Toggle to Edit Mode
        toggleEditMode(li, id);
    } else if (e.target.classList.contains('save-btn')) {
        // U (Update) - Save changes
        saveItem(li, id);
    }
});

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        // Simulating a DELETE request
        // await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

        // FAKE STORAGE for standalone testing:
        let items = JSON.parse(localStorage.getItem('crud-items') || '[]');
        items = items.filter(item => item.id != id);
        localStorage.setItem('crud-items', JSON.stringify(items));

        fetchItems(); // Refresh the list
    } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item.');
    }
}

function toggleEditMode(li, id) {
    const itemTextSpan = li.querySelector('.item-text');
    const oldName = itemTextSpan.textContent;
    const actionsDiv = li.querySelector('.list-actions');

    // Replace text with an input field
    itemTextSpan.outerHTML = `<input type="text" class="editing-input" value="${oldName}">`;

    // Replace Edit/Delete buttons with Save button
    actionsDiv.innerHTML = `<button class="save-btn">Save</button>`;
}

async function saveItem(li, id) {
    const inputField = li.querySelector('.editing-input');
    const newName = inputField.value.trim();

    if (!newName) {
        alert("Item name cannot be empty.");
        return;
    }

    const updatedItem = { name: newName };

    try {
        // Simulating a PUT/PATCH request
        // const response = await fetch(`${API_URL}/${id}`, {
        //     method: 'PUT', // or 'PATCH'
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(updatedItem)
        // });
        // const item = await response.json();

        // FAKE STORAGE for standalone testing:
        let items = JSON.parse(localStorage.getItem('crud-items') || '[]');
        const index = items.findIndex(item => item.id == id);
        if (index > -1) {
            items[index].name = newName;
            localStorage.setItem('crud-items', JSON.stringify(items));
        }

        fetchItems(); // Refresh the list to exit edit mode
    } catch (error) {
        console.error('Error updating item:', error);
        alert('Failed to update item.');
    }
}


// Initialize the application by fetching the list
fetchItems();