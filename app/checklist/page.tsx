"use client";

import { useState } from "react";

type Probabilidade =
  | "MUITO_BAIXA"
  | "BAIXA"
  | "MODERADA"
  | "ALTA"
  | "CRITICA";

type Severidade =
  | "SEM_QUEIXAS"
  | "DANO_LEVE"
  | "TRATAMENTO_MEDICO"
  | "DOR_CRONICA"
  | "INCAPACIDADE_PERMANENTE";

type RegistroChecklist = {
  grupo: string;
  fator: string;
  intensidade: string;
  frequencia: string;
  queixas: string;
  controles: string;
  probabilidade: Probabilidade;
  severidade: Severidade;
  nivel: string;
  prioridade: string;
  observacoes: string;
};

const grupos = {
  "Biomecânicos": [
    "Postura sentada prolongada",
    "Flexão cervical",
    "Movimentos repetitivos de punhos e dedos",
    "Pinça digital",
    "Elevação dos membros superiores",
    "Alcance manual",
    "Exigência de força",
  ],
  "Mobiliário e equipamentos": [
    "Mobiliário sem regulagem",
    "Cadeira sem apoio lombar adequado",
    "Bancada inadequada",
    "Alcance além da zona confortável",
    "Equipamento inadequado",
  ],
  "Organização do trabalho": [
    "Monotonia",
    "Pausas insuficientes",
    "Ausência de rodízio",
    "Ritmo de trabalho inadequado",
    "Tarefa repetitiva",
  ],
  "Cognitivos e psicossociais": [
    "Exigência de concentração",
    "Atenção visual contínua",
    "Múltiplas tarefas",
    "Pressão por produtividade",
    "Fadiga mental",
  ],
  "Ambientais": [
    "Iluminação inadequada",
    "Reflexos ou ofuscamento",
    "Desconforto térmico",
    "Ventilação inadequada",
    "Ruído ambiental",
  ],
} as const;

type Grupo = keyof typeof grupos;

const matriz: Record<
  Probabilidade,
  Record<Severidade, string>
> = {
  CRITICA: {
    SEM_QUEIXAS: "SUBSTANCIAL",
    DANO_LEVE: "SUBSTANCIAL",
    TRATAMENTO_MEDICO: "CRÍTICO",
    DOR_CRONICA: "CRÍTICO",
    INCAPACIDADE_PERMANENTE: "CRÍTICO",
  },
  ALTA: {
    SEM_QUEIXAS: "MODERADO",
    DANO_LEVE: "SUBSTANCIAL",
    TRATAMENTO_MEDICO: "SUBSTANCIAL",
    DOR_CRONICA: "CRÍTICO",
    INCAPACIDADE_PERMANENTE: "CRÍTICO",
  },
  MODERADA: {
    SEM_QUEIXAS: "ACEITÁVEL",
    DANO_LEVE: "MODERADO",
    TRATAMENTO_MEDICO: "SUBSTANCIAL",
    DOR_CRONICA: "CRÍTICO",
    INCAPACIDADE_PERMANENTE: "CRÍTICO",
  },
  BAIXA: {
    SEM_QUEIXAS: "ACEITÁVEL",
    DANO_LEVE: "ACEITÁVEL",
    TRATAMENTO_MEDICO: "MODERADO",
    DOR_CRONICA: "SUBSTANCIAL",
    INCAPACIDADE_PERMANENTE: "SUBSTANCIAL",
  },
  MUITO_BAIXA: {
    SEM_QUEIXAS: "ACEITÁVEL",
    DANO_LEVE: "ACEITÁVEL",
    TRATAMENTO_MEDICO: "MODERADO",
    DOR_CRONICA: "MODERADO",
    INCAPACIDADE_PERMANENTE: "MODERADO",
  },
};

function obterPrioridade(nivel: string) {
  switch (nivel) {
    case "ACEITÁVEL":
      return "Monitorar. Não requer controle adicional a princípio.";

    case "MODERADO":
      return "Controle adicional em médio prazo ou realização de AET quando necessário.";

    case "SUBSTANCIAL":
      return "Controle adicional em curto prazo ou realização de AET.";

    case "CRÍTICO":
      return "Realizar AET e adotar ações imediatas.";

    default:
      return "";
  }
}

export default function ChecklistPage() {
  const [grupo, setGrupo] = useState<Grupo>("Biomecânicos");
  const [fator, setFator] = useState("");
  const [intensidade, setIntensidade] = useState("Moderada");
  const [frequencia, setFrequencia] = useState(
    "Diário, superior a 4 horas"
  );
  const [queixas, setQueixas] = useState("Sem queixas");
  const [controles, setControles] = useState(
    "Presentes, porém ineficazes"
  );
  const [probabilidade, setProbabilidade] =
    useState<Probabilidade>("ALTA");
  const [severidade, setSeveridade] =
    useState<Severidade>("SEM_QUEIXAS");
  const [observacoes, setObservacoes] = useState("");
  const [mensagem, setMensagem] = useState("");

  const nivel = matriz[probabilidade][severidade];
  const prioridade = obterPrioridade(nivel);

  function salvarItem() {
    if (!fator) {
      setMensagem("Selecione um fator de risco antes de salvar.");
      return;
    }

    const registro: RegistroChecklist = {
      grupo,
      fator,
      intensidade,
      frequencia,
      queixas,
      controles,
      probabilidade,
      severidade,
      nivel,
      prioridade,
      observacoes,
    };

    const registrosSalvos = JSON.parse(
      localStorage.getItem("aep-checklists") || "[]"
    );

    localStorage.setItem(
      "aep-checklists",
      JSON.stringify([...registrosSalvos, registro])
    );

    setMensagem("Item salvo com sucesso neste navegador.");
  }

  function limparFormulario() {
    setFator("");
    setObservacoes("");
    setMensagem("");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Checklist da AEP</h1>
            <p>Avaliação dos fatores de risco ergonômico</p>
          </div>

          <a
            href="/"
            className="botao botao-secundario"
          >
            Voltar ao formulário
          </a>
        </div>

        {mensagem && (
          <div className="mensagem">
            {mensagem}
          </div>
        )}

        <hr />

        <h2>1. Grupo de fatores</h2>

        <label className="campo">
          <span>Grupo avaliado</span>

          <select
            value={grupo}
            onChange={(evento) => {
              setGrupo(evento.target.value as Grupo);
              setFator("");
            }}
          >
            {Object.keys(grupos).map((nomeGrupo) => (
              <option key={nomeGrupo} value={nomeGrupo}>
                {nomeGrupo}
              </option>
            ))}
          </select>
        </label>

        <h2>2. Identificação do fator</h2>

        <label className="campo">
          <span>Fator de risco</span>

          <select
            value={fator}
            onChange={(evento) =>
              setFator(evento.target.value)
            }
          >
            <option value="">
              Selecione um fator
            </option>

            {grupos[grupo].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <div className="grade">
          <label className="campo">
            <span>Intensidade da exposição</span>

            <select
              value={intensidade}
              onChange={(evento) =>
                setIntensidade(evento.target.value)
              }
            >
              <option>Leve</option>
              <option>Moderada</option>
              <option>Alta</option>
              <option>Crítica</option>
            </select>
          </label>

          <label className="campo">
            <span>Frequência e tempo de exposição</span>

            <input
              value={frequencia}
              onChange={(evento) =>
                setFrequencia(evento.target.value)
              }
            />
          </label>

          <label className="campo">
            <span>Queixas ou adoecimentos</span>

            <select
              value={queixas}
              onChange={(evento) =>
                setQueixas(evento.target.value)
              }
            >
              <option>Sem queixas</option>
              <option>Incômodo ou desconforto</option>
              <option>Necessidade de tratamento médico</option>
              <option>Dor crônica ou afastamento</option>
              <option>Incapacidade permanente</option>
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
              <option>Presentes e eficazes</option>
              <option>Presentes, porém ineficazes</option>
              <option>Não existem</option>
            </select>
          </label>
        </div>

        <h2>3. Classificação do risco</h2>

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
              <option value="MUITO_BAIXA">
                Muito baixa
              </option>
              <option value="BAIXA">Baixa</option>
              <option value="MODERADA">Moderada</option>
              <option value="ALTA">Alta</option>
              <option value="CRITICA">Crítica</option>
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
              <option value="SEM_QUEIXAS">
                Sem queixas
              </option>
              <option value="DANO_LEVE">
                Incômodo ou dano leve
              </option>
              <option value="TRATAMENTO_MEDICO">
                Necessidade de tratamento médico
              </option>
              <option value="DOR_CRONICA">
                Dor crônica ou afastamento
              </option>
              <option value="INCAPACIDADE_PERMANENTE">
                Incapacidade permanente
              </option>
            </select>
          </label>
        </div>

        <div className="resumo">
          <h2>Resultado da avaliação</h2>

          <p>
            <strong>Nível de risco:</strong> {nivel}
          </p>

          <p>
            <strong>Prioridade de ação:</strong>{" "}
            {prioridade}
          </p>
        </div>

        <label className="campo campo-largo">
          <span>Observações técnicas</span>

          <textarea
            rows={5}
            value={observacoes}
            onChange={(evento) =>
              setObservacoes(evento.target.value)
            }
            placeholder="Descreva a situação observada, possíveis agravos e recomendações..."
          />
        </label>

        <div className="acoes">
          <button
            className="botao botao-principal"
            onClick={salvarItem}
          >
            Salvar item
          </button>

          <button
            className="botao botao-secundario"
            onClick={limparFormulario}
          >
            Limpar fator
          </button>
        </div>
      </section>
    </main>
  );
}