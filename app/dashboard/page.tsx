"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Tipos para os dados do relatório (simplificados para o exemplo)
type CaracterizacaoRelatorio = {
  setor: string;
  numeroTrabalhadores: string;
  // Adicione outros campos conforme necessário para seus gráficos
};

// Dados de exemplo para os gráficos
const dataRiscoPorSetor = [
  { name: "Produção", "Risco Moderado": 5, "Risco Substancial": 2 },
  { name: "Administrativo", "Risco Moderado": 1, "Risco Substancial": 0 },
  { name: "Logística", "Risco Moderado": 3, "Risco Substancial": 1 },
];

const dataTrabalhadoresPorSetor = [
  { name: "Produção", trabalhadores: 15 },
  { name: "Administrativo", trabalhadores: 5 },
  { name: "Logística", trabalhadores: 10 },
];

const dataTipoRisco = [
  { name: "Biomecânicos", value: 400 },
  { name: "Mobiliário", value: 300 },
  { name: "Organizacionais", value: 300 },
  { name: "Cognitivos", value: 200 },
  { name: "Ambientais", value: 100 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function DashboardPage() {
  const [caracterizacao, setCaracterizacao] =
    useState<CaracterizacaoRelatorio | null>(null);

  useEffect(() => {
    // Aqui você pode carregar dados reais do localStorage ou de uma API
    // Por enquanto, vamos usar dados de exemplo
    const dadosSalvos = window.localStorage.getItem("aep-caracterizacao");
    if (dadosSalvos) {
      try {
        const dados = JSON.parse(dadosSalvos) as Partial<CaracterizacaoRelatorio>;
        setCaracterizacao({
          setor: dados.setor || "Não informado",
          numeroTrabalhadores: dados.numeroTrabalhadores || "0",
        });
      } catch (error) {
        console.error("Erro ao parsear dados de caracterização:", error);
      }
    }
  }, []);

  return (
    <div className="container dashboard">
      <div className="acoes no-print">
        <a href="/" className="botao botao-secundario">
          Formulário
        </a>
        <a href="/relatorio" className="botao botao-secundario">
          Relatório
        </a>
        <button
          type="button"
          className="botao botao-primario"
          onClick={() => window.print()}
        >
          Imprimir / Salvar PDF
        </button>
      </div>

      <h1>Dashboard de Avaliação Ergonômica</h1>

      {caracterizacao && (
        <div className="info-geral">
          <p>
            **Setor Avaliado:** {caracterizacao.setor}
          </p>
          <p>
            **Número de Trabalhadores:** {caracterizacao.numeroTrabalhadores}
          </p>
        </div>
      )}

      <div className="graficos-container">
        <div className="grafico-item">
          <h2>Riscos por Setor</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={dataRiscoPorSetor}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Risco Moderado" stackId="a" fill="#8884d8" />
              <Bar dataKey="Risco Substancial" stackId="a" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grafico-item">
          <h2>Trabalhadores por Setor</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={dataTrabalhadoresPorSetor}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="trabalhadores" fill="#ffc658" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="grafico-item">
          <h2>Distribuição de Tipos de Risco</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataTipoRisco}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => { // Adicionado o bloco de função com chaves
                  // 'percent' já vem como um número entre 0 e 1.
                  // Multiplicamos por 100 para ter a porcentagem.
                  const valorPercentual = percent ? (percent * 100).toFixed(0) : '0'; // Arredonda para inteiro

                  // Retorna um elemento JSX para ser o label
                  return (
                    <text 
                      x={0} // Posição X (ajuste conforme necessário)
                      y={0} // Posição Y (ajuste conforme necessário)
                      fill="#000" // Cor do texto
                      textAnchor="middle" // Alinhamento do texto
                      dominantBaseline="central" // Alinhamento vertical
                    >
                      {`${name}: ${valorPercentual}%`}
                    </text>
                  );
                }}
              >
                {dataTipoRisco.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          padding: 20px;
          font-family: sans-serif;
        }
        .acoes {
          margin-bottom: 20px;
          display: flex;
          gap: 10px;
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
        .info-geral {
          background-color: #f8f9fa;
          border: 1px solid #e9ecef;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 30px;
        }
        .info-geral p {
          margin: 5px 0;
        }
        .graficos-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }
        .grafico-item {
          background-color: white;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .grafico-item h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }
        @media print {
          .no-print {
            display: none;
          }
          .dashboard {
            padding: 0;
          }
          .graficos-container {
            grid-template-columns: 1fr; /* Gráficos em coluna para impressão */
            gap: 10px;
          }
          .grafico-item {
            box-shadow: none;
            border: 1px solid #eee;
          }
        }
      `}</style>
    </div>
  );
}