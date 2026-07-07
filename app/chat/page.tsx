
'use client';

import { useState, useEffect, useRef } from 'react';
import { enviarMensagemAction } from '../api/chat/stream/actions';

interface Mensagem {
  id: string;
  utilizador: string;
  texto: string;
  data: string;
}

export default function ChatPage() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [input, setInput] = useState('');
  const [nome, setNome] = useState('Mauro Romão');
  const zonaChatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  
    const eventSource = new EventSource('/api/chat/stream');

    eventSource.onmessage = (event) => {
      try {
        const novaMensagem: Mensagem = JSON.parse(event.data);
        setMensagens((prev) => [...prev, novaMensagem]);
      } catch (err) {
        console.error("Erro no processamento do payload SSE:", err);
      }
    };

    eventSource.onerror = () => {
      console.warn("Instabilidade de rede detetada. Reconexão automática em curso...");
    };

    return () => {
      eventSource.close();
    };
  }, []);


  useEffect(() => {
    zonaChatRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mensagens]);

  const lidarComEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const textoFormatado = input.trim();
    if (!textoFormatado) return;

    setInput(''); 

    try {
    
      await enviarMensagemAction(nome, textoFormatado);
    } catch (error) {
      console.error("Erro na comunicação com a Server Action:", error);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '600px', margin: '0 auto', padding: '16px', fontFamily: 'sans-serif', backgroundColor: '#f9f9f9' }}>
      
     
      <div style={{ marginBottom: '16px', backgroundColor: '#fff', padding: '12px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label style={{ fontWeight: 'bold', fontSize: '14px', color: '#333' }}>O teu nome:</label>
        <input 
          style={{ flex: 1, padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' }} 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
        />
      </div>

   
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#fff', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', border: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {mensagens.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>Nenhuma mensagem por aqui. Começa a conversa!</p>
        ) : (
          mensagens.map((msg) => (
            <div key={msg.id} style={{ padding: '10px', backgroundColor: '#f1f3f5', borderRadius: '6px', alignSelf: 'flex-start', minWidth: '40%' }}>
              <span style={{ fontSize: '11px', color: '#666', display: 'block', marginBottom: '4px' }}>
                {msg.data} - <strong>{msg.utilizador}</strong>
              </span>
              <p style={{ margin: 0, color: '#333', wordBreak: 'break-word', fontSize: '14px' }}>{msg.texto}</p>
            </div>
          ))
        )}
        <div ref={zonaChatRef} />
      </div>

   
      <form onSubmit={lidarComEnvio} style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        <input
          type="text"
          style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }}
          placeholder="Escreve uma mensagem em tempo real..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" style={{ backgroundColor: '#0070f3', color: '#fff', padding: '0 24px', borderRadius: '6px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}>
          Enviar
        </button>
      </form>
    </div>
  );
}
