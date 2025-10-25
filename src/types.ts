export interface ModelOption {
  id: string;
  name: string;
  description: string;
  placeholder: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  originalPrompt: string;
  optimizedPrompt: string;
  modelId: string;
}
