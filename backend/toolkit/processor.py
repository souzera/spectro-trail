import librosa
import numpy as np

def generate_analysis(audio_file, step=10):
    audio, sr = librosa.load(audio_file, sr=None)

    centroid = librosa.feature.spectral_centroid(y=audio, sr=sr)[0]
    spread = librosa.feature.spectral_bandwidth(y=audio, sr=sr)[0]

    # Reduzindo a quantidade de amostras
    centroid = centroid[::step]
    spread = spread[::step]

    frames = range(len(centroid))
    times = librosa.frames_to_time(frames, sr=sr)

    return {
        "centroid": centroid.tolist(),
        "spread": spread.tolist(),
        "time": times.tolist()
    }