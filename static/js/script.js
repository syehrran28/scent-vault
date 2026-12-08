
// =============================================
// 1. PERFUME COLLECTION DATA
// =============================================

let perfumes = JSON.parse(localStorage.getItem("perfumes")) || [];

let selectedPerfume = null;
let editingIndex = null;


// =============================================
// 2. HTML ELEMENT SELECTORS
// =============================================

// Main panels and buttons

const detailsPanel = document.getElementById("detailsPanel");
const panelOverlay = document.getElementById("panelOverlay");
const closePanel = document.getElementById("closePanel");

const addButton = document.querySelector(".add-button");
const addPanel = document.getElementById("addPanel");
const closeAddPanel = document.getElementById("closeAddPanel");

const editPerfumeButton = document.getElementById("editPerfumeButton");
const deletePerfumeButton = document.getElementById("deletePerfumeButton");

const perfumeGrid = document.getElementById("perfumeGrid");


// Details panel elements

const panelBrand = document.getElementById("panelBrand");
const panelName = document.getElementById("panelName");
const panelSize = document.getElementById("panelSize");
const panelImage = document.getElementById("panelImage");
const panelBottles = document.getElementById("panelBottles");
const panelPrice = document.getElementById("panelPrice");
const panelRemaining = document.getElementById("panelRemaining");


// Add Perfume form elements

const addPerfumeForm = document.getElementById("addPerfumeForm");

const perfumeName = document.getElementById("perfumeName");
const perfumeBrand = document.getElementById("perfumeBrand");
const perfumeSize = document.getElementById("perfumeSize");
const perfumeConcentration = document.getElementById("perfumeConcentration");

const purchasePrice = document.getElementById("purchasePrice");
const remainingQuantity = document.getElementById("remainingQuantity");
const purchaseDate = document.getElementById("purchaseDate");

const perfumeImage = document.getElementById("perfumeImage");
const previewImage = document.getElementById("previewImage");


// =============================================
// 3. IMAGE CONVERSION FUNCTION
// =============================================

const convertImageToBase64 = (file) => {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(file);

    });

};


// =============================================
// 4. PANEL FUNCTIONS
// =============================================

// Open perfume details panel

const openPanel = (card) => {

    selectedPerfume = card;

    detailsPanel.classList.add("active");
    panelOverlay.classList.add("active");

    panelBrand.textContent = card.dataset.brand;
    panelName.textContent = card.dataset.name;
    panelSize.textContent = card.dataset.size;
    panelBottles.textContent = card.dataset.bottles;
    panelPrice.textContent = card.dataset.price;
    panelRemaining.textContent = card.dataset.remaining;

    panelImage.src = card.dataset.image;

};


// Open Add Perfume panel

const openAddPanel = () => {

    editingIndex = null;
    selectedPerfume = null;

    addPerfumeForm.reset();

    previewImage.src = "";
    previewImage.style.display = "none";

    detailsPanel.classList.remove("active");

    addPanel.classList.add("active");
    panelOverlay.classList.add("active");

};


// Open Edit Perfume panel

const openEditPanel = () => {

    if (!selectedPerfume) return;

    editingIndex = Number(selectedPerfume.dataset.perfumeIndex);

    // Static HTML sample cards are not stored in the array yet

    if (!Number.isInteger(editingIndex) || editingIndex < 0 ||
        editingIndex >= perfumes.length) {

        alert("This sample perfume cannot be edited yet.");

        return;

    }

    addPanel.classList.add("active");
    detailsPanel.classList.remove("active");

    panelOverlay.classList.add("active");

    perfumeName.value = selectedPerfume.dataset.name;
    perfumeBrand.value = selectedPerfume.dataset.brand;

    const sizeParts = selectedPerfume.dataset.size.split(" · ");

    perfumeSize.value = sizeParts[0].replace("ml", "");
    perfumeConcentration.value = sizeParts[1];

    purchasePrice.value = selectedPerfume.dataset.price.replace("RM ", "");

    remainingQuantity.value = perfumes[editingIndex].remaining;

    purchaseDate.value = perfumes[editingIndex].date || "";

};


// Close details panel

const closeDetailsPanel = () => {

    detailsPanel.classList.remove("active");
    panelOverlay.classList.remove("active");

};


// Delete selected perfume

const deletePerfume = () => {

    if (!selectedPerfume) return;

    const confirmDelete = confirm(
        "Are you sure you want to delete this perfume?"
    );

    if (!confirmDelete) return;

    const index = Number(selectedPerfume.dataset.perfumeIndex);

    if (!Number.isInteger(index) || index < 0 || index >= perfumes.length) {
        alert("This sample perfume cannot be deleted yet.");
        return;
    }

    perfumes.splice(index, 1);

    localStorage.setItem("perfumes", JSON.stringify(perfumes));

    selectedPerfume.remove();

    // Update indexes of remaining cards

    const remainingCards = perfumeGrid.querySelectorAll(".perfume-card");

    remainingCards.forEach((card) => {

        const cardIndex = Number(card.dataset.perfumeIndex);

        if (cardIndex > index) {
            card.dataset.perfumeIndex = cardIndex - 1;
        }

    });

    closeDetailsPanel();

    selectedPerfume = null;

};

// =============================================
// 5. CREATE PERFUME CARD FUNCTION
// =============================================

const createPerfumeCard = (perfume, imageURL, index) => {

    const card = document.createElement("div");

    card.classList.add("perfume-card");


    // Store perfume information on the card

    card.dataset.perfumeIndex = index;

    card.dataset.name = perfume.name;
    card.dataset.brand = perfume.brand;

    card.dataset.size = `${perfume.size}ml · ${perfume.concentration}`;

    card.dataset.image = imageURL;

    card.dataset.bottles = "1";

    card.dataset.price = `RM ${perfume.price}`;


    // Calculate remaining percentage

    const remainingPercentage =
        (Number(perfume.remaining) / Number(perfume.size)) * 100;

    card.dataset.remaining = `${Math.round(remainingPercentage)}%`;


    // Create card HTML

    card.innerHTML = `

        <div class="perfume-image">

            <img src="${imageURL}" alt="${perfume.name}">

        </div>

        <div class="perfume-info">

            <p class="perfume-brand">${perfume.brand}</p>

            <h4>${perfume.name}</h4>

            <p class="perfume-size">
                ${perfume.size}ml · ${perfume.concentration}
            </p>

            <div class="perfume-details">

                <span>1 Bottle</span>

                <span>${Math.round(remainingPercentage)}% Remaining</span>

            </div>

            <p class="perfume-price">
                RM ${perfume.price}
            </p>

        </div>

    `;

    return card;

};


// =============================================
// 6. EVENT LISTENERS
// =============================================


// Click on any perfume card

perfumeGrid.addEventListener("click", (event) => {

    const card = event.target.closest(".perfume-card");

    if (!card) return;

    openPanel(card);

});


// Add Perfume button

addButton.addEventListener("click", () => {

    openAddPanel();

});


// Edit Perfume button

editPerfumeButton.addEventListener("click", () => {

    openEditPanel();

});


// Close details panel

closePanel.addEventListener("click", () => {

    closeDetailsPanel();

});


// Close Add Perfume panel

closeAddPanel.addEventListener("click", () => {

    addPanel.classList.remove("active");
    panelOverlay.classList.remove("active");

    editingIndex = null;
    selectedPerfume = null;

    addPerfumeForm.reset();

});


// Close panel when clicking outside

panelOverlay.addEventListener("click", () => {

    detailsPanel.classList.remove("active");
    addPanel.classList.remove("active");

    panelOverlay.classList.remove("active");

    editingIndex = null;
    selectedPerfume = null;

    addPerfumeForm.reset();

});


// Image preview

perfumeImage.addEventListener("change", () => {

    const imageFile = perfumeImage.files[0];

    if (!imageFile) return;

    const imageURL = URL.createObjectURL(imageFile);

    previewImage.src = imageURL;
    previewImage.style.display = "block";

});

// Delete Perfume button

deletePerfumeButton.addEventListener("click", () => {

    deletePerfume();

});


// =============================================
// 7. ADD AND EDIT PERFUME FORM SUBMISSION
// =============================================

addPerfumeForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    try {

        const imageFile = perfumeImage.files[0];

        let imageBase64 = "";


        // Handle perfume image

        if (imageFile) {

            imageBase64 = await convertImageToBase64(imageFile);

        } else if (editingIndex !== null) {

            imageBase64 = perfumes[editingIndex].image;

        }


        // Create perfume object

        const perfume = {

            name: perfumeName.value,
            brand: perfumeBrand.value,
            size: perfumeSize.value,
            concentration: perfumeConcentration.value,
            price: purchasePrice.value,
            remaining: remainingQuantity.value,
            date: purchaseDate.value,
            image: imageBase64

        };


        // Editing existing perfume

        if (editingIndex !== null) {

            perfumes[editingIndex] = perfume;

        }

        // Adding new perfume

        else {

            perfumes.push(perfume);

            editingIndex = perfumes.length - 1;

        }


        // Save collection to localStorage

        localStorage.setItem("perfumes", JSON.stringify(perfumes));


        // Create updated perfume card

        const imageURL = perfume.image;

        const updatedCard = createPerfumeCard(
            perfume,
            imageURL,
            editingIndex
        );


        // Replace existing card or add new card

        if (selectedPerfume) {

            selectedPerfume.replaceWith(updatedCard);

        } else {

            perfumeGrid.appendChild(updatedCard);

        }


        // Close panel

        addPanel.classList.remove("active");
        panelOverlay.classList.remove("active");


        // Reset form and editing state

        addPerfumeForm.reset();

        editingIndex = null;
        selectedPerfume = null;

        previewImage.src = "";
        previewImage.style.display = "none";

    }

    catch (error) {

        console.error("Unable to save perfume:", error);

        alert("Something went wrong while saving your perfume.");

    }

});


// =============================================
// 8. LOAD SAVED PERFUMES
// =============================================

perfumes.forEach((perfume, index) => {

    const card = createPerfumeCard(
        perfume,
        perfume.image,
        index
    );

    perfumeGrid.appendChild(card);

});
