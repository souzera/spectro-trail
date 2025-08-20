import { useState, useRef, useEffect } from "react";

import Plot from "react-plotly.js";
import { Play, Pause } from "lucide-react";

export default function App() {
  const audioRef = useRef();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);

  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    if (!audioRef.current || !analysisData) return;

    const handleTimeUpdate = () => {
      const time = audioRef.current.currentTime;
      let idx = analysisData.time.findIndex((t) => t >= time);
      if (idx === -1) idx = analysisData.time.length - 1;
      setCurrentIndex(idx);
    };

    audioRef.current.addEventListener("timeupdate", handleTimeUpdate);

    return () => {
      audioRef.current.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [analysisData]);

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

  const handleClearAudio = (e) => {
    e.preventDefault();
    if (audioRef.current) {
      audioRef.current.src = "";
      console.log("🎵 Audio element src limpo");
    }
    setAudioFile(null);
    setIsPlaying(false);
    setAnalysisData(null);
  };

  const handlePreview = async () => {
    console.log("▶️ Tentando reproduzir...");
    setCurrentIndex(null);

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

  // Enviar para análise
  const handleAnalyse = async () => {
    setLoading(true);

    if (!audioFile) return;

    const formData = new FormData();
    formData.append("audio", audioFile);

    try {
      const res = await fetch("http://192.168.3.109:5000/analyse", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      console.log("Dados da análise:", data);
      setAnalysisData(data);
    } catch (err) {
      console.error("Erro na análise:", err);
    } finally {
      setLoading(false);
    }
  };

  const Graph3D = ({ data }) => {
    const colors = data.time.map((_, i) =>
      i === currentIndex ? "red" : "hotpink"
    );

    return (
      <Plot
        data={[
          {
            x: data.time,
            y : data.centroid,
            z: data.spread,
            mode: "lines+markers",
            type: "scatter3d",
            marker: { size: 2, color: colors },
          },
        ]}
        layout={{
          autosize: true,
          showlegend: true,
          legend: { orientation: "h", y: -0.2 },
          scene: {
            xaxis: { title: "Time (s)" },
            yaxis: { title: "Centroid (Hz)" },
            zaxis: { title: "Spread (Hz)" },
          },
          margin: { l: 0, r: 0, b: 0, t: 0 },
        }}
        style={{ width: "100%", height: "500px" }}
      />
    );
  };

  const simpleFileName = (name) => {
    return name.length > 30 ? name.slice(0, 30) + "..." : name;
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        🎶 Spectro Trail
      </h1>

      {/* Error/Status Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-400 rounded">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Success Message */}
      {audioFile && !error && (
        <div className="p-3 bg-green-50 border-l-4 border-green-400 rounded">
          <p className="text-sm text-green-700">
            ✅ Arquivo carregado com sucesso! Clique em REPRODUZIR.
          </p>
        </div>
      )}

      {/* File Input */}
      <div className="my-6">
        <input
          ref={audioRef}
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

      {/** analyse button */}
      <div>
        <div className="w-full flex gap-4 items-center justify-between">
          {/* button play */}
          {audioFile && (
            <div className="text-center mb-4">
              <button
                onClick={handlePreview}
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

          {audioFile && (
            <div className="flex-1 bg-blue-50 rounded-lg p-2 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-blue-900 truncate">
                    📄 {simpleFileName(audioFile.name)}
                  </p>
                  <p className="text-xs text-blue-700">
                    📊 {(audioFile.size / 1024 / 1024).toFixed(2)} MB • {" "}
                    {audioFile.type}
                  </p>
                </div>
                <button
                  onClick={handleClearAudio}
                  className="ml-3 p-2 text-blue-400 hover:text-red-500 transition-colors"
                  title="Remover arquivo"
                >
                  {" "}
                  ❌{" "}
                </button>{" "}
              </div>{" "}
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

        <div className="flex items-center justify-between mb-4 w-full">
          {/** Button Analyse */}

          {loading ? (
            <div className="w-full flex justify-center items-center">
              <div className=" w-6 h-6 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <button
              onClick={handleAnalyse}
              disabled={!audioFile}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold p-2 rounded-2xl text-lg transition-all transform disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Analisar
            </button>
          )}
        </div>
      </div>

      {/** Result Section */}
      {analysisData && (
        <div
          className="w-full h-[400px] rounded-2xl shadow-lg mt-6"
          id="result-section"
        >
          <Graph3D data={analysisData} />
        </div>
      )}
    </div>
  );
}
