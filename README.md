# photo_booth

DigiCam X — Oh, Snap! 📷
A browser-based photo booth app with a retro digital camera aesthetic. Take photos with your webcam, save them to disk, and browse them in a photobooth-style gallery.


**Features**:

- Live webcam preview
- Capture and save photos with a custom title and timestamp
- Photobooth strip gallery to browse saved photos
- Dark retro UI


**Project Structure**:
- index.html          # Main camera page
- gallery.html        # Photo gallery page
- style.css           # Styles for the camera UI
- script.js           # Frontend logic (camera, capture, save)
- oh_snap_backend.py  # Flask backend (save and serve photos)
- README.md

**Requirements**:
- Python 3
- pip packages:

`bashpip install flask flask-cors opencv-python`

**Running the App**:
1. Start the Flask backend:
bashpython oh_snap_backend.py
Flask will run at http://localhost:5000.
2. Open the frontend:
Use the VS Code Live Server extension to open index.html. Right-click the file → Open with Live Server. This serves the page at http://127.0.0.1:5500 so the camera and backend requests work correctly.

Do not open index.html directly as a file (file://) — the browser will block camera access and backend requests.


**How It Works**:

- The frontend streams your webcam into a `video` element.
- When you click 📸, it draws the current frame onto a hidden `canvas`.
- The canvas is converted to a blob and POSTed to http://localhost:5000/save.
- Flask saves the photo as title_YYYYMMDD_HHMMSS.jpg in the project folder.
- Click PLAY to open the gallery, which fetches the photo list from /photos and displays each one as a polaroid strip.


**Notes**:
- Photos are saved in the same folder as oh_snap_backend.py.
- Each photo is automatically timestamped so nothing gets overwritten.
- The gallery strips show the title and date extracted from the filename.
