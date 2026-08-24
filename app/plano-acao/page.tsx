"use client";

import { useEffect, useState } from "react";

type Prioridade =
  | "Imediata"
  | "Curto prazo"
  | "Médio prazo"
  | "Monitoramento";

type Status =
  | "Não iniciada"
  | "Em andamento"
  | "Concluída"
  | "Não aplicável";

type Acao = {
  id: number;
  risco: string;
  medida: string;
  prioridade: Prioridade;
  responsavel: string;
  prazo: string;
  status: Status;
  indicador: string;
  observacoes: string;
  data: string;
};

const riscos = [
  "Fatores biomecânicos",
  "Mobiliário e equipamentos",
  "Fatores organizacionais",
  "Fatores cognitivos e psicossociais",
  "Fatores ambientais",
];

const modelosMedidas: Record<string, string[]> = {
  "Fatores biomecânicos": [
    "Adequar a altura da bancada conforme a antropometria dos trabalhadores.",
    "Manter os materiais dentro da zona confortável de alcance.",
    "Implantar pausas ergonômicas programadas.",
    "Avaliar a implantação de rodízio funcional.",
    "Reduzir a flexão cervical durante a inspeção das peças.",
    "Planejar a tarefa para evitar desvios de punhos.",
    "Promover alternância de atividades e grupos musculares.",
    "Realizar avaliação antropométrica do posto e dos trabalhadores.",
  ],

  "Mobiliário e equipamentos": [
    "Substituir as cadeiras por modelos com regulagem de altura e apoio lombar.",
    "Disponibilizar encosto lombar ajustável.",
    "Disponibilizar apoio para os braços quando compatível com a atividade.",
    "Disponibilizar apoio para os pés quando necessário.",
    "Adequar ou substituir a bancada de trabalho.",
    "Reorganizar os recipientes e materiais no posto.",
    "Readequar o layout para reduzir alcances excessivos.",
    "Realizar revisão periódica do estado de conservação do mobiliário.",
  ],

  "Fatores organizacionais": [
    "Implantar rodízio entre atividades com exigências musculares distintas.",
    "Alternar tarefas de inspeção, segregação e organização.",
    "Estruturar pausas ao longo da jornada.",
    "Revisar os ciclos operacionais para aumentar a variabilidade.",
    "Monitorar indicadores de fadiga e desconforto ocupacional.",
    "Avaliar periodicamente a percepção dos trabalhadores sobre a carga de trabalho.",
    "Capacitar supervisores para identificar sinais de fadiga ocupacional.",
  ],

  "Fatores cognitivos e psicossociais": [
    "Implantar pausas visuais regulares.",
    "Alternar tarefas com diferentes exigências cognitivas.",
    "Realizar treinamentos operacionais periódicos.",
    "Estimular comunicação entre supervisão e trabalhadores.",
    "Permitir a participação dos trabalhadores nas melhorias dos processos.",
    "Monitorar sinais de fadiga mental.",
    "Avaliar periodicamente os fatores psicossociais conforme o PGR.",
  ],

  "Fatores ambientais": [
    "Monitorar periodicamente os níveis de iluminância.",
    "Realizar manutenção preventiva dos sistemas de iluminação.",
    "Realizar manutenção preventiva dos aparelhos de climatização.",
    "Verificar a existência de reflexos que prejudiquem a inspeção visual.",
    "Monitorar queixas de fadiga visual ou desconforto ambiental.",
  ],
};

const prioridades: Prioridade[] = [
  "Imediata",
  "Curto prazo",
  "Médio prazo",
  "Monitoramento",
];

const statusDisponiveis: Status[] = [
  "Não iniciada",
  "Em andamento",
  "Concluída",
  "Não aplicável",
];

function criarId(): number {
  return Date.now() + Math.floor(Math.random() * 1000000);
}

function lerAcoesSalvas(): Acao[] {
  try {
    const dados = localStorage.getItem("aep-plano-acao");

    if (!dados) {
      return [];
    }

    const convertido: unknown = JSON.parse(dados);

    if (!Array.isArray(convertido)) {
      return [];
    }

    return convertido.map(
      (item: Partial<Acao>, indice: number) => ({
        id:
          typeof item.id === "number"
            ? item.id + indice
            : criarId() + indice,

        risco: item.risco || "",
        medida: item.medida || "",
        prioridade:
          item.prioridade || "Médio prazo",
        responsavel: item.responsavel || "",
        prazo: item.prazo || "",
        status: item.status || "Não iniciada",
        indicador: item.indicador || "",
        observacoes: item.observacoes || "",
        data:
          item.data || new Date().toISOString(),
      })
    );
  } catch {
    return [];
  }
}

export default function PlanoAcaoPage() {
  const [risco, setRisco] = useState(
    "Fatores biomecânicos"
  );

  const [medida, setMedida] = useState("");

  const [prioridade, setPrioridade] =
    useState<Prioridade>("Médio prazo");

  const [responsavel, setResponsavel] =
    useState("");

  const [prazo, setPrazo] = useState("");

  const [status, setStatus] =
    useState<Status>("Não iniciada");

  const [indicador, setIndicador] =
    useState("");

  const [observacoes, setObservacoes] =
    useState("");

  const [acoes, setAcoes] = useState<Acao[]>([]);

  const [mensagem, setMensagem] =
    useState("");

  useEffect(() => {
    setAcoes(lerAcoesSalvas());
  }, []);

  function salvarLista(lista: Acao[]) {
    localStorage.setItem(
      "aep-plano-acao",
      JSON.stringify(lista)
    );

    setAcoes(lista);
  }

  function salvarAcao() {
    if (!medida.trim()) {
      setMensagem(
        "Informe a medida de prevenção ou melhoria."
      );

      return;
    }

    const novaAcao: Acao = {
      id: criarId(),
      risco,
      medida,
      prioridade,
      responsavel,
      prazo,
      status,
      indicador,
      observacoes,
      data: new Date().toISOString(),
    };

    salvarLista([...acoes, novaAcao]);

    setMedida("");
    setResponsavel("");
    setPrazo("");
    setIndicador("");
    setObservacoes("");
    setMensagem("Ação salva com sucesso.");
  }

  function removerAcao(id: number) {
    const confirmou = window.confirm(
      "Deseja remover esta ação?"
    );

    if (!confirmou) {
      return;
    }

    const listaAtualizada = acoes.filter(
      (acao) => acao.id !== id
    );

    salvarLista(listaAtualizada);
    setMensagem("Ação removida.");
  }

  function limparTodas() {
    const confirmou = window.confirm(
      "Deseja apagar todas as ações cadastradas?"
    );

    if (!confirmou) {
      return;
    }

    localStorage.removeItem("aep-plano-acao");
    setAcoes([]);
    setMensagem("Todas as ações foram removidas.");
  }

  function carregarModelo() {
    const primeiraMedida =
      modelosMedidas[risco]?.[0] || "";

    setMedida(primeiraMedida);

    setPrioridade(
      risco === "Mobiliário e equipamentos"
        ? "Curto prazo"
        : "Médio prazo"
    );

    setIndicador(
      "Verificar a implementação da medida e reavaliar a condição ergonômica."
    );

    setMensagem(
      "Modelo carregado. Revise e adapte antes de salvar."
    );
  }

  return (
    <main className="container">
      <section className="card">
        <header className="cabecalho">
          <div>
            <h1>Plano de Ação</h1>

            <p>
              Medidas de prevenção e melhoria da AEP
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
              href="/dashboard"
              className="botao botao-secundario"
            >
              Dashboard
            </a>

            <a
              href="/relatorio"
              className="botao botao-secundario"
            >
              Relatório
            </a>
          </nav>
        </header>

        {mensagem && (
          <div className="mensagem">
            {mensagem}
          </div>
        )}

        <hr />

        <h2>1. Cadastro da ação</h2>

        <label className="campo">
          <span>Grupo de risco</span>

          <select
            value={risco}
            onChange={(evento) => {
              setRisco(evento.target.value);
              setMedida("");
            }}
          >
            {riscos.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          <span>Modelo de medida</span>

          <select
            value=""
            onChange={(evento) =>
              setMedida(evento.target.value)
            }
          >
            <option value="">
              Selecione um modelo ou escreva abaixo
            </option>

            {modelosMedidas[risco].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="botao botao-secundario"
          onClick={carregarModelo}
        >
          Carregar primeira recomendação
        </button>

        <label className="campo">
          <span>Medida de prevenção ou melhoria *</span>

          <textarea
            rows={5}
            value={medida}
            onChange={(evento) =>
              setMedida(evento.target.value)
            }
            placeholder="Descreva a medida de prevenção ou melhoria..."
          />
        </label>

        <div className="grade">
          <label className="campo">
            <span>Prioridade</span>

            <select
              value={prioridade}
              onChange={(evento) =>
                setPrioridade(
                  evento.target.value as Prioridade
                )
              }
            >
              {prioridades.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Responsável</span>

            <input
              type="text"
              value={responsavel}
              onChange={(evento) =>
                setResponsavel(evento.target.value)
              }
              placeholder="Ex.: Supervisor da Produção"
            />
          </label>

          <label className="campo">
            <span>Prazo</span>

            <input
              type="text"
              value={prazo}
              onChange={(evento) =>
                setPrazo(evento.target.value)
              }
              placeholder="Ex.: 30 dias"
            />
          </label>

          <label className="campo">
            <span>Status</span>

            <select
              value={status}
              onChange={(evento) =>
                setStatus(
                  evento.target.value as Status
                )
              }
            >
              {statusDisponiveis.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="campo">
          <span>Indicador de acompanhamento</span>

          <textarea
            rows={3}
            value={indicador}
            onChange={(evento) =>
              setIndicador(evento.target.value)
            }
            placeholder="Ex.: percentual de ações implantadas..."
          />
        </label>

        <label className="campo">
          <span>Observações</span>

          <textarea
            rows={3}
            value={observacoes}
            onChange={(evento) =>
              setObservacoes(evento.target.value)
            }
          />
        </label>

        <div className="acoes">
          <button
            type="button"
            className="botao botao-principal"
            onClick={salvarAcao}
          >
            Salvar ação
          </button>

          <button
            type="button"
            className="botao botao-perigo"
            onClick={limparTodas}
          >
            Apagar todas
          </button>
        </div>

        <hr />

        <h2>2. Ações cadastradas</h2>

        {acoes.length === 0 ? (
          <p>
            Nenhuma ação foi cadastrada.
          </p>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Grupo de risco</th>
                  <th>Medida</th>
                  <th>Prioridade</th>
                  <th>Responsável</th>
                  <th>Prazo</th>
                  <th>Status</th>
                  <th>Ação</th>
                </tr>
              </thead>

              <tbody>
                {acoes.map((acao, indice) => (
                  <tr
                    key={`${acao.id}-${indice}`}
                  >
                    <td>{acao.risco}</td>

                    <td>{acao.medida}</td>

                    <td>{acao.prioridade}</td>

                    <td>
                      {acao.responsavel ||
                        "Não informado"}
                    </td>

                    <td>
                      {acao.prazo ||
                        "Não informado"}
                    </td>

                    <td>{acao.status}</td>

                    <td>
                      <button
                        type="button"
                        className="botao botao-perigo"
                        onClick={() =>
                          removerAcao(acao.id)
                        }
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}