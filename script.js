let columns = document.querySelectorAll("[data-column]");
let cards = document.querySelectorAll(".card");

let draggedCard = null;
let placeholder = null;

cards.forEach((card) => {
    card.addEventListener("dragstart", () => {
        draggedCard = card;

        placeholder = document.createElement("div");
        placeholder.classList.add("placeholder");
    })
    card.addEventListener("dragend", () => {
        draggedCard = null;

        if (placeholder) {
            placeholder.remove()
            placeholder = null;
        }

        columns.forEach((column) => {
            column.classList.remove("highlight");
        })
    })
});

columns.forEach((column) => {
    column.addEventListener("dragover", (e) => {
        e.preventDefault();

        column.classList.add("highlight");

        let afterElement = getDragAfterElement(column, e.clientY);
        if (afterElement === null) {
            column.appendChild(placeholder)
        } else {
            column.insertBefore(placeholder, afterElement);
        }
    });
    column.addEventListener("dragleave", () => {
        column.classList.remove("highlight");
    });
    column.addEventListener("drop", () => {
        column.classList.remove("highlight");

        if (placeholder) {
            column.insertBefore(draggedCard, placeholder);
        }
    })
});

function getDragAfterElement(column, y) {
    const elements = [...column.querySelectorAll('.card:not(.dragging)')];

    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;

        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child }
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}