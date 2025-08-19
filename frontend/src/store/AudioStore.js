import { create } from "zustand";

const useAudioStore = create((set) => ({
  audioFile: null,
  setAudioFile: (file) => set({ audioFile: file }),
  clearAudioFile: () => set({ audioFile: null }),
}));

export default useAudioStore;
