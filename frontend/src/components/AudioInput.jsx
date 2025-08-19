import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";

const AudioInput = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];

    if (file) {
      console.log("📁 Arquivo selecionado:", file.name, file.type);

      if (!file.type.startsWith("audio/")) {
        setError("❌ Selecione apenas arquivos de áudio!");
        return;
      }

      setError("");
      setAudioFile(file);
      setIsPlaying(false);

      // Criar URL do arquivo
      const audioURL = URL.createObjectURL(file);
      console.log("🔗 URL criada:", audioURL);

      // Definir source do audio
      if (audioRef.current) {
        audioRef.current.src = audioURL;
        console.log("🎵 Audio element src definido");
      }

      setAudioFile(file);
    }
  };

  const testPlay = async () => {
    console.log("▶️ Tentando reproduzir...");

    if (!audioRef.current) {
      console.log("❌ audioRef não existe");
      setError("Erro: elemento audio não encontrado");
      return;
    }

    if (!audioRef.current.src) {
      console.log("❌ src do audio não definido");
      setError("Erro: arquivo não carregado");
      return;
    }

    try {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        console.log("⏸️ Audio pausado");
      } else {
        await audioRef.current.play();
        setIsPlaying(true);
        console.log("✅ Audio reproduzindo!");
        setError("");
      }
    } catch (err) {
      console.error("❌ Erro ao reproduzir:", err);
      setError(`Erro: ${err.message}`);

      // Tentar carregar novamente
      if (audioRef.current) {
        audioRef.current.load();
      }
    }
  };

  const removeFile = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      if (audioRef.current.src) {
        URL.revokeObjectURL(audioRef.current.src);
      }
      audioRef.current.src = "";
    }

    setAudioFile(null);
    setIsPlaying(false);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    clearAudioFile();
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">🎵 Upload Audio</h2>

      {/* Error/Status Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-400 rounded">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* File Input */}
      <div className="mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileSelect}
          className="hidden"
          id="audio-input"
        />
        <label
          htmlFor="audio-input"
          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-blue-400 transition-all"
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <svg
              className="w-8 h-8 mb-4 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2M7 4h10M7 4l-2 16h14l-2-16M11 9v6M13 9v6"
              ></path>
            </svg>
            <p className="mb-2 text-sm text-gray-500">
              <span className="font-semibold">Clique para enviar</span>
            </p>
            <p className="text-xs text-gray-500">MP3, WAV, OGG (MAX. 50MB)</p>
          </div>
        </label>
      </div>

      <div className="w-full flex gap-4 items-center justify-between">
        {/* Play Button */}
        {audioFile && (
          <div className="text-center mb-4">
            <button
              onClick={testPlay}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold p-4 rounded-full text-lg transition-all transform hover:scale-105 active:scale-95"
            >
              {isPlaying ? (
                <Pause size={16} color="#fff" />
              ) : (
                <Play size={16} color="#fff" />
              )}
            </button>
          </div>
        )}

        {/* File Info */}
        {audioFile && (
          <div className="flex-1 bg-blue-50 rounded-lg p-2 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-blue-900 truncate">
                  📄 {audioFile.name}
                </p>
                <p className="text-xs text-blue-700">
                  📊 {(audioFile.size / 1024 / 1024).toFixed(2)} MB •{" "}
                  {audioFile.type}
                </p>
              </div>
              <button
                onClick={removeFile}
                className="ml-3 p-2 text-blue-400 hover:text-red-500 transition-colors"
                title="Remover arquivo"
              >
                ❌
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Success Message */}
      {audioFile && !error && (
        <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded">
          <p className="text-sm text-green-700">
            ✅ Arquivo carregado com sucesso! Clique em REPRODUZIR.
          </p>
        </div>
      )}

      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        onEnded={() => {
          setIsPlaying(false);
          console.log("🔚 Audio terminou");
        }}
        onError={(e) => {
          console.error("❌ Erro no audio element:", e);
          setError("Erro ao carregar arquivo de áudio");
        }}
        preload="none"
      />
    </div>
  );
};

export default AudioInput;
