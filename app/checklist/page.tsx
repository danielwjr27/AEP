"use client";

import { useEffect, useMemo, useState } from "react";

type NivelRisco =
  | "ACEITÁVEL"
  | "MODERADO"
  | "SUBSTANCIAL"
  | "CRÍTICO";

type Probabilidade =
  | "Muito baixa"
  | "Baixa"
  | "Moderada"
  | "Alta"
  | "Crítica";

type Severidade =
  | "Sem queixas"
  | "Dano leve"
  | "Tratamento médico"
  | "Dor crônica"
  | "Incapacidade permanente";

type Grupo = keyof typeof grupos;

type ItemChecklist = {
  id: number;
  grupo: string;
  fator: string;
  identificado: string;
  intensidade: string;
  frequencia: string;
  queixas: string;
  controles: string;
  verbalizacao: string;
  probabilidade: Probabilidade;
  severidade: Severidade;
  nivel: NivelRisco;
  prioridade: string;
  observacoes: string;
  data: string;
};

const grupos = {
  Biomecânicos: [
    "Postura sentada prolongada",
    "Flexão cervical",
    "Movimentos repetitivos de punhos e dedos",
    "Pinça digital",
    "Elevação dos membros superiores",
    "Alcance manual",
    "Exigência de força",
    "Movimentação manual de cargas",
  ],

  "Mobiliário e equipamentos": [
    "Mobiliário sem regulagem",
    "Cadeira sem apoio lombar adequado",
    "Encosto inadequado ou ausente",
    "Bancada inadequada",
    "Alcance além da zona confortável",
    "Equipamento inadequado",
  ],

  "Organização do trabalho": [
    "Monotonia",
    "Pausas insuficientes",
    "Ausência de rodízio",
    "Ritmo de trabalho inadequado",
    "Tarefa fragmentada ou repetitiva",
    "Baixa variabilidade operacional",
  ],

  "Fatores cognitivos e psicossociais": [
    "Exigência de concentração",
    "Atenção visual contínua",
    "Múltiplas tarefas",
    "Pressão por produtividade",
    "Fadiga mental",
    "Exigência de memória",
  ],

  Ambientais: [
    "Iluminação inadequada",
    "Reflexos ou ofuscamento",
    "Desconforto térmico",
    "Ventilação inadequada",
    "Ruído ambiental",
    "Fadiga visual",
  ],
} as const;

const matriz: Record<
  Probabilidade,
  Record<Severidade, NivelRisco>
> = {
  "Muito baixa": {
    "Sem queixas": "ACEITÁVEL",
    "Dano leve": "ACEITÁVEL",
    "Tratamento médico": "MODERADO",
    "Dor crônica": "MODERADO",
    "Incapacidade permanente": "MODERADO",
  },

  Baixa: {
    "Sem queixas": "ACEITÁVEL",
    "Dano leve": "ACEITÁVEL",
    "Tratamento médico": "MODERADO",
    "Dor crônica": "SUBSTANCIAL",
    "Incapacidade permanente": "SUBSTANCIAL",
  },

  Moderada: {
    "Sem queixas": "ACEITÁVEL",
    "Dano leve": "MODERADO",
    "Tratamento médico": "SUBSTANCIAL",
    "Dor crônica": "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },

  Alta: {
    "Sem queixas": "MODERADO",
    "Dano leve": "SUBSTANCIAL",
    "Tratamento médico": "SUBSTANCIAL",
    "Dor crônica": "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },

  Crítica: {
    "Sem queixas": "SUBSTANCIAL",
    "Dano leve": "SUBSTANCIAL",
    "Tratamento médico": "CRÍTICO",
    "Dor crônica": "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },
};

const prioridades: Record<NivelRisco, string> = {
  "ACEITÁVEL":
    "Monitorar. Não requer controle adicional a princípio, mas pode haver alguma melhoria a partir da verbalização do trabalhador.",

  "MODERADO":
    "Requer controle adicional, se aplicável. Em médio prazo, implantar soluções já existentes ou realizar AET quando não houver solução óbvia.",

  "SUBSTANCIAL":
    "Controle adicional, se aplicável. Em curto prazo, implantar soluções já existentes ou realizar AET quando não houver solução óbvia.",

  "CRÍTICO":
    "Realizar AET, com ações imediatas.",
};

const classesNivel: Record<NivelRisco, string> = {
  "ACEITÁVEL": "nivel-aceitavel",
  "MODERADO": "nivel-moderado",
  "SUBSTANCIAL": "nivel-substancial",
  "CRÍTICO": "nivel-critico",
};

const listaProbabilidades: Probabilidade[] = [
  "Muito baixa",
  "Baixa",
  "Moderada",
  "Alta",
  "Crítica",
];

const listaSeveridades: Severidade[] = [
  "Sem queixas",
  "Dano leve",
  "Tratamento médico",
  "Dor crônica",
  "Incapacidade permanente",
];

function obterTextoNivel(nivel: NivelRisco): string {
  return nivel;
}

function criarIdUnico(): number {
  return Date.now() + Math.floor(Math.random() * 1000000);
}

function carregarItensSalvos(): ItemChecklist[] {
  try {
    const dados = localStorage.getItem("aep-checklists");

    if (!dados) {
      return [];
    }

    const listaDesconhecida: unknown = JSON.parse(dados);

    if (!Array.isArray(listaDesconhecida)) {
      return [];
    }

    return listaDesconhecida.map(
      (item: Partial<ItemChecklist>, indice: number) => {
        return {
          id:
            typeof item.id === "number"
              ? item.id + indice
              : criarIdUnico() + indice,

          grupo: item.grupo || "",
          fator: item.fator || "",
          identificado: item.identificado || "Sim",
          intensidade: item.intensidade || "Moderada",
          frequencia:
            item.frequencia ||
            "Diário, superior a 4 horas",
          queixas: item.queixas || "Sem queixas",
          controles:
            item.controles ||
            "Presentes, porém ineficazes",
          verbalizacao: item.verbalizacao || "",
          probabilidade:
            item.probabilidade || "Alta",
          severidade:
            item.severidade || "Sem queixas",
          nivel: item.nivel || "MODERADO",
          prioridade: item.prioridade || "",
          observacoes: item.observacoes || "",
          data: item.data || new Date().toISOString(),
        };
      }
    );
  } catch {
    return [];
  }
}

export default function ChecklistPage() {
  const [grupo, setGrupo] =
    useState<Grupo>("Biomecânicos");

  const [fator, setFator] = useState("");

  const [identificado, setIdentificado] =
    useState("Sim");

  const [intensidade, setIntensidade] =
    useState("Moderada");

  const [frequencia, setFrequencia] = useState(
    "Diário, superior a 4 horas"
  );

  const [queixas, setQueixas] =
    useState<Severidade>("Sem queixas");

  const [controles, setControles] = useState(
    "Presentes, porém ineficazes"
  );

  const [verbalizacao, setVerbalizacao] =
    useState("");

  const [probabilidade, setProbabilidade] =
    useState<Probabilidade>("Alta");

  const [severidade, setSeveridade] =
    useState<Severidade>("Sem queixas");

  const [observacoes, setObservacoes] =
    useState("");

  const [itens, setItens] = useState<
    ItemChecklist[]
  >([]);

  const [mensagem, setMensagem] =
    useState("");

  const nivel = useMemo(() => {
    return matriz[probabilidade][severidade];
  }, [probabilidade, severidade]);

  useEffect(() => {
    const itensSalvos = carregarItensSalvos();
    setItens(itensSalvos);
  }, []);

  function salvarItens(lista: ItemChecklist[]) {
    localStorage.setItem(
      "aep-checklists",
      JSON.stringify(lista)
    );

    setItens(lista);
  }

  function salvarItem() {
    if (!fator) {
      setMensagem(
        "Selecione um fator de risco antes de salvar."
      );

      return;
    }

    const novoItem: ItemChecklist = {
      id: criarIdUnico(),
      grupo,
      fator,
      identificado,
      intensidade,
      frequencia,
      queixas,
      controles,
      verbalizacao,
      probabilidade,
      severidade,
      nivel,
      prioridade: prioridades[nivel],
      observacoes,
      data: new Date().toISOString(),
    };

    const listaAtualizada = [...itens, novoItem];

    salvarItens(listaAtualizada);

    setFator("");
    setVerbalizacao("");
    setObservacoes("");
    setMensagem("Item salvo com sucesso.");
  }

  function removerItem(id: number) {
    const listaAtualizada = itens.filter(
      (item) => item.id !== id
    );

    salvarItens(listaAtualizada);
    setMensagem("Item removido com sucesso.");
  }

  function limparCampos() {
    setFator("");
    setIdentificado("Sim");
    setIntensidade("Moderada");
    setFrequencia("Diário, superior a 4 horas");
    setQueixas("Sem queixas");
    setControles("Presentes, porém ineficazes");
    setVerbalizacao("");
    setProbabilidade("Alta");
    setSeveridade("Sem queixas");
    setObservacoes("");
    setMensagem("Campos limpos.");
  }

  function limparTodosOsItens() {
    const confirmou = window.confirm(
      "Deseja apagar todos os itens salvos?"
    );

    if (!confirmou) {
      return;
    }

    localStorage.removeItem("aep-checklists");
    setItens([]);
    setMensagem("Todos os itens foram removidos.");
  }

  return (
    <main className="container">
      <section className="card">
        <header className="cabecalho">
          <div>
            <h1>Checklist da AEP</h1>

            <p>
              Avaliação dos fatores de risco ergonômico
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

        <h2>1. Identificação do fator</h2>

        <label className="campo">
          <span>Grupo de fatores</span>

          <select
            value={grupo}
            onChange={(evento) => {
              const novoGrupo =
                evento.target.value as Grupo;

              setGrupo(novoGrupo);
              setFator("");
            }}
          >
            {Object.keys(grupos).map((nomeGrupo) => (
              <option
                key={nomeGrupo}
                value={nomeGrupo}
              >
                {nomeGrupo}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          <span>Fator de risco *</span>

          <select
            value={fator}
            onChange={(evento) =>
              setFator(evento.target.value)
            }
          >
            <option value="">
              Selecione um fator
            </option>

            {grupos[grupo].map((nomeFator) => (
              <option
                key={nomeFator}
                value={nomeFator}
              >
                {nomeFator}
              </option>
            ))}
          </select>
        </label>

        <div className="grade">
          <label className="campo">
            <span>O fator foi identificado?</span>

            <select
              value={identificado}
              onChange={(evento) =>
                setIdentificado(evento.target.value)
              }
            >
              <option value="Sim">Sim</option>
              <option value="Não">Não</option>
            </select>
          </label>

          <label className="campo">
            <span>Intensidade da exposição</span>

            <select
              value={intensidade}
              onChange={(evento) =>
                setIntensidade(evento.target.value)
              }
            >
              <option value="Leve">Leve</option>
              <option value="Moderada">Moderada</option>
              <option value="Alta">Alta</option>
              <option value="Crítica">Crítica</option>
            </select>
          </label>

          <label className="campo">
            <span>Frequência e tempo de exposição</span>

            <input
              type="text"
              value={frequencia}
              onChange={(evento) =>
                setFrequencia(evento.target.value)
              }
              placeholder="Ex.: Diário, superior a 4 horas"
            />
          </label>

          <label className="campo">
            <span>Queixas ou adoecimentos</span>

            <select
              value={queixas}
              onChange={(evento) =>
                setQueixas(
                  evento.target.value as Severidade
                )
              }
            >
              {listaSeveridades.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Medidas de controle</span>

            <select
              value={controles}
              onChange={(evento) =>
                setControles(evento.target.value)
              }
            >
              <option value="Presentes e eficazes">
                Presentes e eficazes
              </option>

              <option value="Presentes, porém ineficazes">
                Presentes, porém ineficazes
              </option>

              <option value="Não existem">
                Não existem
              </option>
            </select>
          </label>
        </div>

        <label className="campo">
          <span>Verbalização dos trabalhadores</span>

          <textarea
            rows={4}
            value={verbalizacao}
            onChange={(evento) =>
              setVerbalizacao(evento.target.value)
            }
            placeholder="Registre relatos, queixas ou percepções dos trabalhadores..."
          />
        </label>

        <hr />

        <h2>2. Classificação do risco</h2>

        <div className="grade">
          <label className="campo">
            <span>Probabilidade</span>

            <select
              value={probabilidade}
              onChange={(evento) =>
                setProbabilidade(
                  evento.target.value as Probabilidade
                )
              }
            >
              {listaProbabilidades.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Severidade</span>

            <select
              value={severidade}
              onChange={(evento) =>
                setSeveridade(
                  evento.target.value as Severidade
                )
              }
            >
              {listaSeveridades.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <section
          className={`resumo ${classesNivel[nivel]}`}
        >
          <h2>Resultado automático</h2>

          <p>
            <strong>Nível de risco:</strong>{" "}
            {obterTextoNivel(nivel)}
          </p>

          <p>
            <strong>Prioridade de ação:</strong>{" "}
            {prioridades[nivel]}
          </p>
        </section>

        <label className="campo">
          <span>Observações técnicas</span>

          <textarea
            rows={5}
            value={observacoes}
            onChange={(evento) =>
              setObservacoes(evento.target.value)
            }
            placeholder="Descreva a situação observada e as recomendações..."
          />
        </label>

        <div className="acoes">
          <button
            type="button"
            className="botao botao-principal"
            onClick={salvarItem}
          >
            Salvar item
          </button>

          <button
            type="button"
            className="botao botao-secundario"
            onClick={limparCampos}
          >
            Limpar campos
          </button>
        </div>

        <hr />

        <div className="cabecalho">
          <div>
            <h2>3. Itens salvos</h2>

            <p>
              Total de itens: {itens.length}
            </p>
          </div>

          {itens.length > 0 && (
            <button
              type="button"
              className="botao botao-perigo"
              onClick={limparTodosOsItens}
            >
              Apagar todos
            </button>
          )}
        </div>

        {itens.length === 0 ? (
          <p>Nenhum item salvo.</p>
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
                  <th>Ação</th>
                </tr>
              </thead>

              <tbody>
                {itens.map((item, index) => (
                  <tr key={`${item.id}-${item.fator}-${index}`}
                  >
                    <td>{item.grupo}</td>

                    <td>{item.fator}</td>

                    <td>{item.probabilidade}</td>

                    <td>{item.severidade}</td>

                    <td>
                      <strong
                        className={classesNivel[item.nivel]}
                      >
                        {item.nivel}
                      </strong>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="botao botao-perigo"
                        onClick={() =>
                          removerItem(item.id)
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