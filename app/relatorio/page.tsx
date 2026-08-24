"use client";

import RelatorioPage from "@/app/relatorio/page"; // Ajuste o caminho se necessário
import DashboardPage from "@/app/dashboard/page"; // Ajuste o caminho se necessário

export default function RelatorioCompletoPage() {
  return (
    <div className="relatorio-completo-container">
      {/* Botões de ação para impressão */}
      <div className="acoes no-print">
        <a href="/" className="botao botao-secundario">
          Formulário
        </a>
        <a href="/relatorio" className="botao botao-secundario">
          Relatório Simples
        </a>
        <a href="/dashboard" className="botao botao-secundario">
          Dashboard Simples
        </a>
        <button
          type="button"
          className="botao botao-primario"
          onClick={() => window.print()}
        >
          Imprimir Relatório Completo
        </button>
      </div>

      {/* Título para o relatório completo */}
      <h1 style={{ textAlign: 'center', marginBottom: '30px', pageBreakAfter: 'avoid' }}>
        Relatório de Avaliação Ergonômica Completo
      </h1>

      {/* Renderiza o componente do Relatório */}
      <div className="secao-relatorio" style={{ pageBreakAfter: 'always' }}>
        <RelatorioPage />
      </div>

      {/* Renderiza o componente do Dashboard */}
      <div className="secao-dashboard">
        <DashboardPage />
      </div>

      <style jsx>{`
        .relatorio-completo-container {
          padding: 20px;
          font-family: sans-serif;
        }
        .acoes {
          margin-bottom: 20px;
          display: flex;
          gap: 10px;
          justify-content: center;
        }
        .botao {
          padding: 10px 15px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          text-decoration: none;
          color: white;
          font-weight: bold;
        }
        .botao-primario {
          background-color: #007bff;
        }
        .botao-secundario {
          background-color: #6c757d;
        }
        .secao-relatorio, .secao-dashboard {
          margin-bottom: 40px; /* Espaçamento entre as seções */
        }
        /* Estilos para impressão */
        @media print {
          .no-print {
            display: none;
          }
          .relatorio-completo-container {
            padding: 0;
          }
          /* Garante que o relatório comece em uma nova página se necessário */
          .secao-relatorio {
            page-break-after: always;
          }
          /* Garante que o dashboard comece em uma nova página se necessário */
          .secao-dashboard {
            page-break-before: always;
          }
          h1 {
            page-break-after: avoid; /* Evita que o título seja cortado */
          }
        }
      `}</style>
    </div>
  );
}