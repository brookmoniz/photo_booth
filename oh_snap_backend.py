from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

SAVE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.route('/')
def home():
    return "Oh, Snap! Backend is running 📷"

# Frontend sends the photo HERE, backend just saves it
@app.route('/save', methods=['POST'])
def save_photo():
    if 'photo' not in request.files:
        return jsonify({"error": "No photo received"}), 400

    photo = request.files['photo']
    title = request.form.get('title', 'photo')
    from datetime import datetime
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{title}_{timestamp}.jpg"
    photo.save(os.path.join(SAVE_DIR, filename))
    return jsonify({"message": f"Photo saved as {filename}!"}), 200

# Returns list of saved photos
@app.route('/photos', methods=['GET'])
def list_photos():
    files = [
        f for f in os.listdir(SAVE_DIR)
        if f.lower().endswith('.jpg') or f.lower().endswith('.jpeg') or f.lower().endswith('.png')
    ]
    files.sort(reverse=True)  # newest first
    return jsonify({"photos": files})

# Serves individual photo files
@app.route('/photos/<filename>', methods=['GET'])
def get_photo(filename):
    return send_from_directory(SAVE_DIR, filename)

def main():
    app.run(debug=True)

if __name__ == '__main__':
    main()
