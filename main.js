 
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
 
let editingId = null;
 
const modal = document.getElementById("contactModal");
const form = document.getElementById("contactForm");
 
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const addressInput = document.getElementById("address");
const groupInput = document.getElementById("group");
 
const favoriteInput = document.getElementById("favorite");
const emergencyInput = document.getElementById("emergency");
 
const contactsList = document.getElementById("contactsList");
const favoritesList = document.getElementById("favoritesList");
const emergencyList = document.getElementById("emergencyList");
 
const searchInput = document.getElementById("searchInput");
 
function saveData() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}
 
function openModal() {
    modal.style.display = "flex";
}
 
function closeModal() {
    modal.style.display = "none";
    form.reset();
    editingId = null;
 
    document.getElementById("modalTitle").textContent = "Add New Contact";
}
 
document.getElementById("addButton").addEventListener("click", function() {
    form.reset();
    editingId = null;
 
    document.getElementById("modalTitle").textContent = "Add New Contact";
 
    openModal();
});
 
document.getElementById("closeButton").addEventListener("click", closeModal);
 
document.getElementById("cancelButton").addEventListener("click", closeModal);
 
function validateData(name, phone, email) {
 
    if (name.trim().length < 2) {
        Swal.fire("Error", "Please enter a valid name", "error");
        return false;
    }
 
    const phonePattern = /^\+?[0-9\s-]{7,18}$/;
 
    if (!phonePattern.test(phone.trim())) {
        Swal.fire("Error", "Please enter a valid phone number", "error");
        return false;
    }
 
    if (email !== "") {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
        if (!emailPattern.test(email)) {
            Swal.fire("Error", "Please enter a valid email", "error");
            return false;
        }
    }
 
    return true;
}
 
form.addEventListener("submit", function(e) {
 
    e.preventDefault();
 
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const address = addressInput.value.trim();
    const group = groupInput.value;
 
    const favorite = favoriteInput.checked;
    const emergency = emergencyInput.checked;
 
    if (!validateData(name, phone, email)) {
        return;
    }
 
    if (editingId !== null) {
 
        let contact = contacts.find(function(item) {
            return item.id === editingId;
        });
 
        contact.name = name;
        contact.phone = phone;
        contact.email = email;
        contact.address = address;
        contact.group = group;
        contact.favorite = favorite;
        contact.emergency = emergency;
 
        Swal.fire("Updated!", "Contact updated successfully", "success");
 
    } else {
 
        const newContact = {
            id: Date.now(),
            name: name,
            phone: phone,
            email: email,
            address: address,
            group: group,
            favorite: favorite,
            emergency: emergency
        };
 
        contacts.push(newContact);
 
        Swal.fire("Added!", "Contact added successfully", "success");
    }
 
    saveData();
    renderContacts();
    closeModal();
 
});
 
function renderContacts(list = contacts) {
 
    contactsList.innerHTML = "";
 
    document.getElementById("totalCount").textContent = contacts.length;
 
    document.getElementById("favoriteCount").textContent =
        contacts.filter(function(item) {
            return item.favorite;
        }).length;
 
    document.getElementById("emergencyCount").textContent =
        contacts.filter(function(item) {
            return item.emergency;
        }).length;
 
    document.getElementById("contactSubtitle").textContent =
        "Manage and organize your " + contacts.length + " contacts";
 
    if (list.length === 0) {
 
        contactsList.innerHTML = `
            <div class="empty-message">
                <div>♙</div>
                <h3>No contacts found</h3>
                <p>Click "Add Contact" to get started</p>
            </div>
        `;
 
    } else {
 
        list.forEach(function(contact) {
 
            const card = document.createElement("div");
 
            card.className = "contact-card";
 
            card.innerHTML = `
                <div class="contact-top">
 
                    <div class="contact-avatar">
                        ${escapeHTML(contact.name.charAt(0).toUpperCase())}
                    </div>
 
                    <div class="contact-info">
                        <h3>${escapeHTML(contact.name)}</h3>
                        <p>${escapeHTML(contact.group)}</p>
                    </div>
 
                </div>
 
                <div class="contact-details">
 
                    <p>☎ ${escapeHTML(contact.phone)}</p>
                    <p>✉ ${escapeHTML(contact.email || "No email")}</p>
                    <p>⌖ ${escapeHTML(contact.address || "No address")}</p>
 
                    <p>
                        ${contact.favorite ? "★ Favorite" : ""}
                        ${contact.emergency ? " ♥ Emergency" : ""}
                    </p>
 
                </div>
 
                <div class="contact-actions">
 
                    <a href="tel:${escapeHTML(contact.phone)}">☎</a>
 
                    ${contact.email ? `<a href="mailto:${encodeURIComponent(contact.email)}">✉</a>` : ""}
 
                    <button class="edit-button">Edit</button>
 
                    <button class="delete-button">Delete</button>
 
                </div>
            `;
 
            card.querySelector(".edit-button").addEventListener("click", function() {
                editContact(contact.id);
            });
 
            card.querySelector(".delete-button").addEventListener("click", function() {
                deleteContact(contact.id);
            });
 
            contactsList.appendChild(card);
 
        });
 
    }
 
    renderFavorites();
    renderEmergency();
}
 
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}
  
function editContact(id) {
 
    const contact = contacts.find(function(item) {
        return item.id === id;
    });
 
    if (!contact) return;
 
    editingId = id;
 
    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    emailInput.value = contact.email;
    addressInput.value = contact.address;
    groupInput.value = contact.group;
 
    favoriteInput.checked = contact.favorite;
    emergencyInput.checked = contact.emergency;
 
    document.getElementById("modalTitle").textContent = "Edit Contact";
 
    openModal();
}
 
function deleteContact(id) {
 
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to delete this contact?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it",
        cancelButtonText: "Cancel"
    }).then(function(result) {
 
        if (result.isConfirmed) {
 
            contacts = contacts.filter(function(item) {
                return item.id !== id;
            });
 
            saveData();
            renderContacts();
 
            Swal.fire("Deleted!", "Contact deleted successfully", "success");
        }
 
    });
 
}
 
function renderFavorites() {
 
    const favorites = contacts.filter(function(item) {
        return item.favorite;
    });
 
    favoritesList.innerHTML = "";
 
    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-side">No favorites yet</p>';
        return;
    }
 
    favorites.forEach(function(contact) {
 
        const item = document.createElement("div");
 
        item.className = "side-contact";
 
        item.innerHTML = `
            <strong>${escapeHTML(contact.name)}</strong>
            <span>${escapeHTML(contact.phone)}</span>
            <button class="remove-favorite">★</button>
        `;
 
        item.querySelector(".remove-favorite").addEventListener("click", function() {
 
            contact.favorite = false;
 
            saveData();
            renderContacts();
 
        });
 
        favoritesList.appendChild(item);
 
    });
 
}
 
function renderEmergency() {
 
    const emergencyContacts = contacts.filter(function(item) {
        return item.emergency;
    });
 
    emergencyList.innerHTML = "";
 
    if (emergencyContacts.length === 0) {
        emergencyList.innerHTML = '<p class="empty-side">No emergency contacts</p>';
        return;
    }
 
    emergencyContacts.forEach(function(contact) {
 
        const item = document.createElement("div");
 
        item.className = "side-contact";
 
        item.innerHTML = `
            <strong>${escapeHTML(contact.name)}</strong>
            <span>${escapeHTML(contact.phone)}</span>
            <button class="remove-emergency">♥</button>
        `;
 
        item.querySelector(".remove-emergency").addEventListener("click", function() {
 
            contact.emergency = false;
 
            saveData();
            renderContacts();
 
        });
 
        emergencyList.appendChild(item);
 
    });
 
}
 
searchInput.addEventListener("input", function() {
 
    const value = searchInput.value.toLowerCase().trim();
 
    const result = contacts.filter(function(contact) {
 
        return (
            contact.name.toLowerCase().includes(value) ||
            contact.phone.toLowerCase().includes(value) ||
            contact.email.toLowerCase().includes(value)
        );
 
    });
 
    renderContacts(result);
 
});
 
renderContacts();
 