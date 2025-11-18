const grid = document.getElementById("grid");
const loading = document.getElementById("loading");

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");

const TOTAL = 100000;
const BATCH = 800;
const LOGO = "logo.png";

let loaded = 0;

function loadBatch() {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < BATCH && loaded < TOTAL; i++) {
        const img = document.createElement("img");
        img.src = LOGO;

        // TIKLANINCA BÜYÜME
        img.addEventListener("click", () => {
            popupImg.src = LOGO;
            popup.style.display = "flex";
        });

        fragment.appendChild(img);
        loaded++;
    }

    grid.appendChild(fragment);

    if (loaded < TOTAL) {
        requestAnimationFrame(loadBatch);
    } else {
        // Yükleme ekranını kaldır
        setTimeout(() => {
            loading.style.opacity = "0";
            loading.style.pointerEvents = "none";
        }, 300);
    }
}

// Popup'a tıklayınca kapansın
popup.addEventListener("click", () => {
    popup.style.display = "none";
});

loadBatch();
