// homeTV v.1.0
// index.js
// Braydon Kermes - 2026


//                                       //
//              Card Stack               //
//                                       //

// Current card stack list
const cards = [
    {
        name: "Flixtor",
        url: "https://flixtor.to/",
        icon: "https://flixtor.to/favicon.ico",
        count: "1"

    },
    {
        name: "SportsTV",
        url: "https://ntv.cx/",
        icon: "https://ntv.cx/assets/img/icons/favicon.ico",
        count: "2"
    },
    
];

// Reference to div in HTML
const cardContainer = document.querySelector(".cardContainer");

cards.forEach(card => {

    // New div for each card
    const cardDiv = document.createElement("div");

    cardDiv.innerHTML = `
        <a href="${card.url}" rel="noreferrer noopener" class="card card${card.count}">
            <div>
                <img src="${card.icon}" alt="${card.name}">
            </div>
            <h2>${card.name}</h2>
        </a>
    `;

    cardContainer.appendChild(cardDiv);
});


//                                       //
//              Edit tool                //
//                                       //

// Initialize edit icon reference
const editIcon = document.querySelector(".edit-icon");
// Initialize card reference
const cardElements = document.querySelectorAll(".card");

let editToggle = false;


// on action click, toggle settings
editIcon.addEventListener("click", () => {

    editToggle = !editToggle;

    cardElements.forEach(card => {

        if (editToggle) {

            // create edit overlay
            const editDiv = document.createElement("div");
            editDiv.classList.add("editOverlay");
            editDiv.innerHTML = `
                <button class="cardEditButton">Edit</button>
            `;

            // disables links in edit mode
            editDiv.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();
            });

            const editButton = editDiv.querySelector(".cardEditButton");
            // toggle editor for selected card
            editButton.addEventListener("click", () => {
                toggleEditor(card);
            });

            card.appendChild(editDiv);
        }
        else{
            const editDiv = card.querySelector(".editOverlay");

            if(editDiv) {
                editDiv.remove()
            }

        }

    });

});


//                                                  //
//              Card Editor Pop-up tool             //
//                                                  //

const cardEditor = document.querySelector(".cardEditor");

function toggleEditor(card) {
    cardEditor.style.display = "flex";
}

