from flask import Flask, request, jsonify
from flask_cors import CORS

from toolkit.processor import generate_analysis

app = Flask(__name__)

CORS(app)

@app.route('/analyse', methods=['POST'])
def analyse():
    if 'audio' not in request.files:
        return jsonify({'error': 'No audio file provided'}), 400

    audio_file = request.files['audio']

    analysis_result = generate_analysis(audio_file, step=15)

    return jsonify(analysis_result), 200


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)