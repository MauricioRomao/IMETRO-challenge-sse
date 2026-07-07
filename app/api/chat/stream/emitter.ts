// app/api/chat/stream/emitter.ts
import { EventEmitter } from 'events';

export interface MensagemChat {
  id: string;
  utilizador: string;
  texto: string;
  data: string;
}

const globalForEmitter = global as unknown as { chatEmitter?: EventEmitter };
export const chatEmitter = globalForEmitter.chatEmitter ?? new EventEmitter();

if (process.env.NODE_ENV !== 'production') {
  globalForEmitter.chatEmitter = chatEmitter;
}

chatEmitter.setMaxListeners(100);
