const btn = document.getElementById('captureBtn');
const photo = document.getElementById('photoDisplay');
const video = document.getElementById('camera');
const canvas = document.getElementById('snapshot');
const dateInput = document.getElementById('date');
const titleInput = document.getElementById('title');
const flashMsg = document.getElementById('flashMsg');
const playBtn = document.getElementById('playBtn');

// Open gallery page
playBtn.addEventListener('click', () => {
    window.location.href = 'gallery.html';
});

// Live clock in preview bar
function updateClock() {
    const now = new Date();
    document.getElementById('liveTime').textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Show a temporary message at the bottom
function flash(msg) {
    flashMsg.textContent = msg;
    setTimeout(() => { flashMsg.textContent = ''; }, 3000);
}

// Start live camera feed
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        console.log("camera started");
    } catch (err) {
        flash("Camera access denied.");
        console.error("Camera error:", err);
    }
}

// Snap photo and send to backend
btn.addEventListener('click', () => {
    const context = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    console.log("taking photo...");
    context.drawImage(video, 0, 0);
    console.log("photo taken");

    // Show the snapshot in the preview bar
    const imageUrl = canvas.toDataURL('image/jpeg');
    photo.src = imageUrl;
    photo.style.display = 'block';
    console.log("photo displayed");

    // Get title from input, fallback to 'photo'
    const title = titleInput.value.trim() || 'photo';

    // Send the photo to Flask to save it
    canvas.toBlob(async (blob) => {
        const formData = new FormData();
        formData.append('photo', blob, 'snap.jpg');
        formData.append('title', title);

        console.log("sending photo to backend...");
        flash("Saving photo...");

        try {
            const response = await fetch('http://localhost:5000/save', {
                method: 'POST',
                body: formData
            });
            console.log("photo has sent.");

            const data = await response.json();
            console.log(data.message);
            flash(data.message);
        } catch (err) {
            flash("Could not reach backend.");
            console.error("Fetch error:", err);
        }
    });
});

dateInput.addEventListener('input', () => {
    console.log("date updated: " + dateInput.value);
});

titleInput.addEventListener('input', () => {
    console.log("title updated: " + titleInput.value);
});

startCamera();
