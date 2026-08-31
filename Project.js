// const overlay = document.getElementById("overlay");
// const closeBtn = document.getElementById("closeBtn");

// // Close popup
// closeBtn.onclick = () => {
//     overlay.style.display = "none";
// };

// // Close when clicking outside 
// overlay.onclick = (e) => {
//     if (e.target === overlay) {
//         overlay.style.display = "none";
//     }
// };

// const joinBtn = document.getElementById("joinBtn");

// joinBtn.onclick = () => {
//     overlay.style.display = "flex";
// };

const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

// Close popup
closeBtn.onclick = () => {
    overlay.classList.remove("show");
};

// Close when clicking outside 
overlay.onclick = (e) => {
    if (e.target === overlay) {
        overlay.classList.remove("show");
    }
};
const joinBtn = document.getElementById("joinBtn");

joinBtn.onclick = () => {
    overlay.classList.add("show");
};