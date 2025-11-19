# 🗂️ Trello-Style Drag & Drop Board

A clean and lightweight **Trello-style task board** built with **HTML, CSS, and Vanilla JavaScript**.
Drag and drop tasks smoothly between columns with visual placeholders and highlight effects.

---

## 🌐 Live Demo

👉 **[Live Project Link](https://dileep-kumawat.github.io/Trello-Style-Drag-Drop-Board-using-html-css-and-js/)** 

---

## 🖼️ Preview

> ![Project Preview](./preview.png)

---

## 🎥 Demo Video

> 🎬 **Demo Video:** [click to watch](./demo.mp4)

---

## 🚀 Features

* ✔️ Smooth drag-and-drop interactions
* ✔️ Dynamic placeholder for precise drop positioning
* ✔️ Highlighting of active drop zones
* ✔️ Clean UI inspired by Trello
* ✔️ No libraries — **pure JavaScript**
* ✔️ Fully responsive and lightweight

---

## 📁 Project Structure

```
📦 Trello Board
├── index.html     # Main structure of the board
├── style.css      # UI styling
└── script.js      # Drag & Drop functionality
```

---

## 🛠️ How It Works

This project uses:

* **HTML5 Drag & Drop API**
* Drop zone detection using `getBoundingClientRect()`
* Smart placeholder insertion to preview card position
* Highlight effect on columns during drag

---

## 🧩 Code Highlights

### Drag Start & End Logic



```js
card.addEventListener("dragstart", () => {
    draggedCard = card;
    placeholder = document.createElement("div");
    placeholder.classList.add("placeholder");
});

card.addEventListener("dragend", () => {
    draggedCard = null;
    if (placeholder) placeholder.remove();
});
```

### Calculating Drop Position



```js
function getDragAfterElement(column, y) {
    const elements = [...column.querySelectorAll('.card:not(.dragging)')];

    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}
```

---

## 🎨 UI Styling


Includes:

* Soft shadows
* Rounded cards
* Highlight effects
* Placeholder visualization

---

## 📦 Installation & Usage

1. Download or clone the repository:

   ```
   git clone https://github.com/Dileep-kumawat/Trello-Style-Drag-Drop-Board-using-html-css-and-js.git
   ```
2. Open `index.html` in any browser.
3. Drag & drop tasks between columns — enjoy!

---

## 🤝 Contributing

Pull requests are welcome!
For major changes, please open an issue first.

---

## 🧑‍💻 Author

👤 **Dileep kumawat**
- 📧 [dileepkumawat525@gmail.com](mailto:dileepkumawat525@gmail.com)
- 🔗 [LinkedIn](https://www.linkedin.com/in/dileep-kumawat/)

---

## 📜 License

This project is licensed under the **MIT License**.