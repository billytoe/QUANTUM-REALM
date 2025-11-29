export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum QuantumConcept {
  DoubleSlit = 'double-slit',
  Superposition = 'superposition',
  Entanglement = 'entanglement'
}

export interface SimulationState {
  isPlaying: boolean;
  params: Record<string, number>;
}
