import { create } from "zustand";

export const useAssignmentStore = create((set) => ({
  input: "",
  file: null,
  status: "READY",
  warning: "",
  document: null,
  loading: false,
  setInput: (input) => set({ input }),
  setFile: (file) => set({ file }),
  setStatus: (status) => set({ status }),
  setWarning: (warning) => set({ warning }),
  setDocument: (document) => set({ document }),
  setLoading: (loading) => set({ loading }),
  resetOutput: () => set({ document: null, warning: "" }),
}));
