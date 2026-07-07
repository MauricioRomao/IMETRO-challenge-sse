
import Link from 'next/link';

export default function Page() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#0a0f1d', 
      color: '#e2e8f0', 
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        
    
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #1e293b', paddingBottom: '20px', marginBottom: '40px' }}>
          <div>
            <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#3b82f6', fontWeight: 600 }}>
          <a href="https://mauro-romao.vercel.app" target="_blank" rel="noopener noreferrer" style={{ 
              backgroundColor: '#2563eb', 
              color: '#fff', 
              padding: '12px 24px', 
              borderRadius: '4px', 
              fontSize: '14px', 
              fontWeight: 600, 
              textDecoration: 'none',
              transition: 'background-color 0.2s'
            }}>
              Veja meu Site - Mauro Romão
            </a>
            </span>
         
          </div>
      
        </div>

       
        <main>
          <h1 style={{ fontSize: '32px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Implementação de Mensagens com Server-Sent Events (SSE)
          </h1>
          
          <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#94a3b8', marginBottom: '32px' }}>
            Este projeto demonstra a viabilidade de canais HTTP de longa duração para a criação de interfaces reativas no Next.js. Ao contrário do modelo de requisição-resposta tradicional, o servidor mantém um socket de leitura aberto para injetar pacotes de dados de forma assíncrona assim que ocorrem mutações no estado global da aplicação.
          </p>

         
          <div style={{ backgroundColor: '#111827', border: '1px solid #1e293b', borderRadius: '6px', padding: '20px', marginBottom: '40px' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: '#f8fafc' }}>
              Notas Técnicas de Implementação:
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: '#94a3b8', lineHeight: '1.5' }}>
              <div>
                <strong style={{ color: '#cbd5e1' }}>• Abordagem Baseada em Fluxo (Streams):</strong> O endpoint de escuta utiliza <code>TransformStream</code> para serializar mensagens JSON em texto puro seguindo a especificação W3C.
              </div>
              <div>
                <strong style={{ color: '#cbd5e1' }}>• Prevenção de Fuga de Memória:</strong> O ciclo de vida da conexão é controlado via <code>request.signal</code> no servidor, limpando listeners do <code>EventEmitter</code> assim que ocorre um evento de desconexão (abort).
              </div>
              <div>
                <strong style={{ color: '#cbd5e1' }}>• Controlo de Buffering:</strong> Configuração explícita de cabeçalhos <code>X-Accel-Buffering</code> para contornar restrições de proxy reverso locais.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <Link href="/chat" style={{ 
              backgroundColor: '#2563eb', 
              color: '#fff', 
              padding: '12px 24px', 
              borderRadius: '4px', 
              fontSize: '14px', 
              fontWeight: 600, 
              textDecoration: 'none',
              transition: 'background-color 0.2s'
            }}>
              Abrir Consola do Chat
            </Link>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              Caminho da aplicação: <code style={{ color: '#94a3b8' }}>/chat</code>
            </span>
          </div>

        </main>

      
        <footer style={{ marginTop: '80px', paddingTop: '16px', borderTop: '1px solid #1e293b', fontSize: '12px', color: '#475569', textAlign: 'center' }}>
          Luanda, Angola — Departamento de Engenharia e Tecnologias
        </footer>

      </div>
    </div>
  );
}
