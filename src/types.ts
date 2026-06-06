/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: 'electricity' | 'plants';
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: 'electricity' | 'plants';
  pageReference?: string;
}

export interface PlantStage {
  id: string;
  title: string;
  description: string;
  correctOrder: number;
  currentOrder?: number;
  illustration: string;
}

export interface SeedPart {
  id: string;
  name: string;
  role: string;
  analogy: string;
  description: string;
}

export interface CircuitElement {
  id: string;
  name: string;
  type: 'battery' | 'wire_copper' | 'wire_rubber' | 'bulb' | 'switch';
  icon: string;
  label: string;
  status: 'conducting' | 'isolating' | 'consumer' | 'power_source' | 'control';
}
