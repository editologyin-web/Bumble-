/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lead {
  id: string;
  timestamp: string;
  name: string;
  phone: string;
  city: string;
  budget: string;
  experience: string;
  status: 'In Review' | 'Qualified' | 'Auto-Approved' | 'Disqualified';
  score: number; // Quality Score out of 100
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  isWriting?: boolean;
}

export type SimulatedLeadPersona = {
  name: string;
  phone: string;
  city: string;
  budget: string;
  experience: string;
  answers: string[];
};
