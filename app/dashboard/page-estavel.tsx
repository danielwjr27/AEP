"use client";

import { useEffect, useMemo, useState } from "react";

type ChecklistItem = {
  id?: number;
  grupo?: string;
  fator?: string;
  probabilidade?: string;
  severidade?: string;
  nivel?: string;
  prioridade?: string;
};

type Acao = {
  id?: number;
  risco?: string;
  medida?: string;
  prioridade?: string;
  responsavel?: string;
  prazo?: string;
  status?: string;
};

type Populacao = {
  totalTrabalhadores?: string | number;
};

const riscosOficiais = [
  {
    grupo: "Fatores biomecânicos",
    nivel: "MODERADO",
    probabilidade: "Alta",
    severidade: "Sem queixas",
  },
  {
    grupo: "Mobiliário e equipamentos",
    nivel: "SUBSTANCIAL",
    probabilidade: "Alta",
    severidade: "Dano leve",
  },
  {
    grupo: "Fatores organizacionais",
    nivel: "MODERADO",
    probabilidade: "Alta",
    severidade: "Sem queixas",
  },
  {
    grupo: "Fatores cognitivos e psicossociais",
    nivel: "MODERADO",
    probabilidade: "Alta",
    severidade: "Sem queixas",
  },
  {
    grupo: "Fatores ambientais",
    nivel: "SEM RISCO IDENTIFICADO",
    probabilidade: "Não aplicável",
    severidade: "Não aplicável",
  },
];

function lerLocalStorage<T>(
  chave: string,
  valorPadrao: T
): T {
  try {
    const valor = localStorage.getItem(chave);

    if (!valor) {
      return valorPadrao;
    }

    return JSON.parse(valor) as T;
  } catch {
    return valorPadrao;
  }
}

function texto(
  valor: string | number | undefined,
  padrao = "Não informado"
): string {
  if (valor === undefined || valor === null) {
    return padrao;
  }

  const resultado = String(valor).trim();

  return resultado || padrao;
}

function classeNivel(nivel: string): string {
  const valor = nivel.toUpperCase();

  if (valor.includes("ACEIT")) {
    return "nivel-aceitavel";
  }

  if (valor.includes("MODER")) {
    return "nivel-moderado";
  }

  if (valor.includes("SUBST")) {
    return "nivel-substancial";
  }

  if (
    valor.includes("CRÍT") ||
    valor.includes("CRIT")
  ) {
    return "nivel-critico";
  }

  return "nivel-sem-risco";
}

export default function DashboardPage() {
  const [checklists, setChecklists] = useState<
    ChecklistItem[]
  >([]);

  const [acoes, setAcoes] = useState<Acao[]>([]);

  const [populacao, setPopulacao] =
    useState<Populacao>({});

  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    setChecklists(
      lerLocalStorage<ChecklistItem[]>(
        "aep-checklists",
        []
      )
    );

    setAcoes(
      lerLocalStorage<Acao[]>(
        "aep-plano-acao",
        []
      )
    );

    setPopulacao(
      lerLocalStorage<Populacao>(
        "aep-populacao",
        {}
      )
    );

    setCarregado(true);
  }, []);

  const quantidadePorNivel = useMemo(() => {
    return riscosOficiais.reduce(
      (resultado, risco) => {
        const nivel = risco.nivel;

        resultado[nivel] =
          (resultado[nivel] || 0) + 1;

        return resultado;
      },
      {} as Record<string, number>
    );
  }, []);

  const acoesConcluidas = acoes.filter(
    (acao) => acao.status === "Concluída"
  ).length;

  const acoesEmAndamento = acoes.filter(
    (acao) => acao.status === "Em andamento"
  ).length;

  const acoesPendentes = acoes.filter(
    (acao) =>
      !acao.status ||
      acao.status === "Não iniciada"
  ).length;

  if (!carregado) {
    return (
      <main className="container">
        <section className="card">
          <p>Carregando dashboard...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="card">
        <header className="cabecalho">
          <div>
            <h1>Dashboard da AEP</h1>

            <p>
              Visão consolidada da avaliação ergonômica
            </p>
          </div>

          <nav className="acoes">
            <a
              href="/"
              className="botao botao-secundario"
            >
              Formulário
            </a>

            <a
              href="/checklist"
              className="botao botao-secundario"
            >
              Checklist
            </a>

            <a
              href="/populacao"
              className="botao botao-secundario"
            >
              População
            </a>

            <a
              href="/plano-acao"
              className="botao botao-secundario"
            >
              Plano de ação
            </a>

            <a
              href="/relatorio"
              className="botao botao-principal"
            >
              Relatório
            </a>
          </nav>
        </header>

        <hr />

        <section className="dashboard-cabecalho">
          <h2>
            RR INDÚSTRIA E COMÉRCIO DE BIJOUTERIAS LTDA
          </h2>

          <p>
            Setor: <strong>Produção</strong>
          </p>

          <p>
            Função: <strong>Auxiliar de Produção</strong>
          </p>

          <p>
            Grupo de exposição no PGR: <strong>5</strong>
          </p>
        </section>

        <section className="cards-dashboard">
          <article className="card-indicador">
            <span>Total da organização</span>
            <strong>34</strong>
            <small>trabalhadores</small>
          </article>

          <article className="card-indicador">
            <span>Trabalhadores expostos</span>
            <strong>5</strong>
            <small>setor Produção</small>
          </article>

          <article className="card-indicador">
            <span>Itens do Checklist</span>
            <strong>{checklists.length}</strong>
            <small>registros salvos</small>
          </article>

          <article className="card-indicador">
            <span>Ações cadastradas</span>
            <strong>{acoes.length}</strong>
            <small>plano de ação</small>
          </article>
        </section>

        <section className="cards-dashboard">
          <article className="card-indicador">
            <span>Riscos moderados</span>
            <strong>
              {quantidadePorNivel.MODERADO || 0}
            </strong>
          </article>

          <article className="card-indicador">
            <span>Riscos substanciais</span>
            <strong>
              {quantidadePorNivel.SUBSTANCIAL || 0}
            </strong>
          </article>

          <article className="card-indicador">
            <span>Ações concluídas</span>
            <strong>{acoesConcluidas}</strong>
          </article>

          <article className="card-indicador">
            <span>Ações pendentes</span>
            <strong>
              {acoesPendentes + acoesEmAndamento}
            </strong>
          </article>
        </section>

        <hr />

        <h2>Classificação oficial dos riscos</h2>

        <div className="tabela-container">
          <table className="tabela">
            <thead>
              <tr>
                <th>Grupo de risco</th>
                <th>Probabilidade</th>
                <th>Severidade</th>
                <th>Nível</th>
              </tr>
            </thead>

            <tbody>
              {riscosOficiais.map((risco) => (
                <tr key={risco.grupo}>
                  <td>{risco.grupo}</td>

                  <td>{risco.probabilidade}</td>

                  <td>{risco.severidade}</td>

                  <td>
                    <strong
                      className={classeNivel(
                        risco.nivel
                      )}
                    >
                      {risco.nivel}
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <hr />

        <h2>Itens adicionais do Checklist</h2>

        {checklists.length === 0 ? (
          <p>
            Nenhum item adicional foi cadastrado.
          </p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Grupo</th>
                  <th>Fator</th>
                  <th>Probabilidade</th>
                  <th>Severidade</th>
                  <th>Nível</th>
                </tr>
              </thead>

              <tbody>
                {checklists.map((item, indice) => (
                  <tr
                    key={`${item.id || "item"}-${indice}`}
                  >
                    <td>{texto(item.grupo)}</td>

                    <td>{texto(item.fator)}</td>

                    <td>
                      {texto(item.probabilidade)}
                    </td>

                    <td>
                      {texto(item.severidade)}
                    </td>

                    <td>
                      <strong
                        className={classeNivel(
                          texto(item.nivel)
                        )}
                      >
                        {texto(item.nivel)}
                      </strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <hr />

        <h2>Plano de Ação</h2>

        <div className="cards-dashboard">
          <article className="card-indicador">
            <span>Total de ações</span>
            <strong>{acoes.length}</strong>
          </article>

          <article className="card-indicador">
            <span>Concluídas</span>
            <strong>{acoesConcluidas}</strong>
          </article>

          <article className="card-indicador">
            <span>Em andamento</span>
            <strong>{acoesEmAndamento}</strong>
          </article>

          <article className="card-indicador">
            <span>Não iniciadas</span>
            <strong>{acoesPendentes}</strong>
          </article>
        </div>

        {acoes.length === 0 ? (
          <p>
            Nenhuma ação foi cadastrada.
          </p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Risco</th>
                  <th>Medida</th>
                  <th>Prioridade</th>
                  <th>Responsável</th>
                  <th>Prazo</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {acoes.map((acao, indice) => (
                  <tr
                    key={`${acao.id || "acao"}-${indice}`}
                  >
                    <td>{texto(acao.risco)}</td>

                    <td>{texto(acao.medida)}</td>

                    <td>
                      {texto(acao.prioridade)}
                    </td>

                    <td>
                      {texto(acao.responsavel)}
                    </td>

                    <td>{texto(acao.prazo)}</td>

                    <td>{texto(acao.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <hr />

        <h2>População avaliada</h2>

        <div className="dados-relatorio">
          <p>
            <strong>Total informado no módulo:</strong>{" "}
            {texto(populacao.totalTrabalhadores)}
          </p>

          <p>
            <strong>Trabalhadores expostos:</strong> 5
          </p>

          <p>
            <strong>Faixas etárias:</strong> Não informado
          </p>

          <p>
            <strong>Gênero:</strong> Não informado
          </p>

          <p>
            <strong>Tempo de trabalho:</strong> Não
            informado
          </p>

          <p>
            <strong>Grau de instrução:</strong> Não
            informado
          </p>
        </div>

        <section className="aviso-relatorio">
          <strong>Observação técnica:</strong>

          <p>
            Os dados apresentados no dashboard são
            consolidados a partir dos registros locais do
            sistema e das informações constantes no relatório
            de referência. A validação técnica final deve ser
            realizada pelo profissional responsável.
          </p>
        </section>
      </section>
    </main>
  );
}