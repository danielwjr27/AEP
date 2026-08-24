"use client";

import { useEffect, useState } from "react";

type Checklist = {
  grupo?: string;
  fator?: string;
  nivel?: string;
};

type Acao = {
  risco?: string;
  medida?: string;
  status?: string;
  prioridade?: string;
};

type DadosEmpresa = {
  razaoSocial?: string;
  setor?: string;
  funcao?: string;
  trabalhadoresAvaliados?: string;
};

export default function DashboardPage() {
  const [empresa, setEmpresa] = useState<DadosEmpresa>({});
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [acoes, setAcoes] = useState<Acao[]>([]);

  useEffect(() => {
    const dadosEmpresa = localStorage.getItem(
      "aep-dados-avaliacao"
    );

    const dadosChecklist = localStorage.getItem(
      "aep-checklists"
    );

    const dadosAcoes = localStorage.getItem(
      "aep-plano-acao"
    );

    if (dadosEmpresa) {
      setEmpresa(JSON.parse(dadosEmpresa));
    }

    if (dadosChecklist) {
      setChecklists(JSON.parse(dadosChecklist));
    }

    if (dadosAcoes) {
      setAcoes(JSON.parse(dadosAcoes));
    }
  }, []);

  const riscosModerados = checklists.filter(
    (item) => item.nivel === "MODERADO"
  ).length;

  const riscosSubstanciais = checklists.filter(
    (item) => item.nivel === "SUBSTANCIAL"
  ).length;

  const riscosCriticos = checklists.filter(
    (item) => item.nivel === "CRÍTICO"
  ).length;

  const acoesConcluidas = acoes.filter(
    (acao) => acao.status === "Concluída"
  ).length;

  const acoesPendentes = acoes.filter(
    (acao) => acao.status !== "Concluída"
  ).length;

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Dashboard da AEP</h1>
            <p>Resumo da avaliação ergonômica preliminar</p>
          </div>

          <div className="acoes">
            <a href="/" className="botao botao-secundario">
              Formulário
            </a>

            <a
              href="/checklist"
              className="botao botao-secundario"
            >
              Checklist
            </a>

            <a
              href="/plano-acao"
              className="botao botao-secundario"
            >
              Plano de ação
            </a>
          </div>
        </div>

        <hr />

        <div className="resumo empresa-resumo">
          <h2>Organização avaliada</h2>

          <p>
            <strong>Empresa:</strong>{" "}
            {empresa.razaoSocial || "Não preenchida"}
          </p>

          <p>
            <strong>Setor:</strong>{" "}
            {empresa.setor || "Não preenchido"}
          </p>

          <p>
            <strong>Função:</strong>{" "}
            {empresa.funcao || "Não preenchida"}
          </p>

          <p>
            <strong>Trabalhadores avaliados:</strong>{" "}
            {empresa.trabalhadoresAvaliados || "Não informado"}
          </p>
        </div>

        <h2>Indicadores gerais</h2>

        <div className="indicadores">
          <div className="indicador">
            <strong>{checklists.length}</strong>
            <span>Itens avaliados</span>
          </div>

          <div className="indicador">
            <strong>{acoes.length}</strong>
            <span>Ações cadastradas</span>
          </div>

          <div className="indicador">
            <strong>{acoesPendentes}</strong>
            <span>Ações pendentes</span>
          </div>

          <div className="indicador">
            <strong>{acoesConcluidas}</strong>
            <span>Ações concluídas</span>
          </div>
        </div>

        <h2>Riscos classificados</h2>

        <div className="indicadores">
          <div className="indicador risco-moderado">
            <strong>{riscosModerados}</strong>
            <span>Moderados</span>
          </div>

          <div className="indicador risco-substancial">
            <strong>{riscosSubstanciais}</strong>
            <span>Substanciais</span>
          </div>

          <div className="indicador risco-critico">
            <strong>{riscosCriticos}</strong>
            <span>Críticos</span>
          </div>
        </div>

        <h2>Itens avaliados</h2>

        {checklists.length === 0 ? (
          <div className="resumo">
            <p>
              Nenhum item de checklist foi salvo ainda.
            </p>

            <a
              href="/checklist"
              className="botao botao-principal"
            >
              Abrir checklist
            </a>
          </div>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Grupo</th>
                  <th>Fator</th>
                  <th>Nível</th>
                </tr>
              </thead>

              <tbody>
                {checklists.map((item, indice) => (
                  <tr key={`${item.fator}-${indice}`}>
                    <td>{item.grupo || "Não informado"}</td>
                    <td>{item.fator || "Não informado"}</td>
                    <td>{item.nivel || "Não classificado"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <h2>Plano de ação</h2>

        {acoes.length === 0 ? (
          <div className="resumo">
            <p>Nenhuma ação foi cadastrada ainda.</p>

            <a
              href="/plano-acao"
              className="botao botao-principal"
            >
              Abrir plano de ação
            </a>
          </div>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Risco</th>
                  <th>Medida</th>
                  <th>Prioridade</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {acoes.map((acao, indice) => (
                  <tr key={`${acao.risco}-${indice}`}>
                    <td>{acao.risco || "Não informado"}</td>
                    <td>{acao.medida || "Não informado"}</td>
                    <td>{acao.prioridade || "Não informada"}</td>
                    <td>{acao.status || "Não informado"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="resumo aviso-dashboard">
          <strong>Próxima etapa:</strong>{" "}
          gerar o relatório final com base nos dados preenchidos,
          nos riscos classificados e no plano de ação.
        </div>
      </section>
    </main>
  );
}