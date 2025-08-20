# Spectro Trail

## Decompondo AUDIO FEATURES

Visualize e analise espectros de áudio de forma interativa!

## Funcionalidades

- Upload de arquivos de áudio (MP3, WAV, OGG)
- Análise automática de características espectrais (centroid, spread, etc.)
- Visualização 3D dos dados analisados
- Barra de progresso e player de áudio integrado

## Estrutura do Projeto

- `frontend/` — Interface web em React + Vite + Tailwind
- `backend/` — API Flask para análise de áudio

## Instalação

### Backend (API Flask)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Frontend (React)
```bash
cd frontend
bun install # ou npm install
bun run dev # ou npm run dev
```

## Uso

1. Inicie o backend e o frontend.
2. Acesse o frontend em `http://localhost:3000` (ou porta configurada pelo Vite).
3. Faça upload de um arquivo de áudio.
4. Clique em "Analisar" para visualizar os dados espectrais em 3D.


## Conhecimentos Técnicos

### O que são Centroid, Spread e Time em Áudio?

- **Time (Tempo):**
	- Representa os instantes (em segundos) ao longo do áudio em que as análises espectrais são realizadas. Cada valor de time corresponde a uma janela de análise.

- **Spectral Centroid (Centroide Espectral):**
	- É uma medida que indica o "centro de massa" do espectro de frequências em cada janela de tempo. Valores altos de centroid geralmente indicam sons mais agudos, enquanto valores baixos indicam sons mais graves. É muito usado para caracterizar o brilho de um som.

- **Spectral Spread (Dispersão Espectral):**
	- Mede o quanto as frequências estão distribuídas em torno do centroide. Um spread alto indica que o espectro está mais espalhado (sons complexos ou ruidosos), enquanto um spread baixo indica que as frequências estão mais concentradas.

### Relação entre eles

Em cada instante de tempo, o centroid e o spread são calculados a partir do espectro de frequências do áudio. Juntos, eles permitem visualizar como o conteúdo espectral do áudio evolui ao longo do tempo:

- O **centroid** mostra a tendência de frequência dominante (grave/agudo) em cada momento.
- O **spread** mostra a complexidade ou largura do espectro naquele instante.
- O **time** conecta essas medidas à posição temporal do áudio, permitindo criar gráficos dinâmicos e interativos.

Essas três dimensões são ideais para visualização 3D, revelando padrões, transições e características únicas de cada áudio.

## API

### POST `/analyse`
Recebe um arquivo de áudio e retorna os dados da análise.

**Body:** multipart/form-data, campo `audio`

**Resposta:**
```json
{
	"time": [...],
	"centroid": [...],
	"spread": [...],
}
```

## Tecnologias

- React, Vite, TailwindCSS, Lucide, Plotly.js
- Flask, Librosa, Numpy

## Licença

MIT
