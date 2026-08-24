"use client";

import { useMemo, useState } from "react";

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

type Grupo = keyof typeof grupos;

type RegistroChecklist = {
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
  nivel: string;
  prioridade: string;
  observacoes: string;
  data: string;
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
  "Ambientais": [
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

const nomesProbabilidade: Record<
  Probabilidade,
  string
> = {
  MUITO_BAIXA: "Muito baixa",
  BAIXA: "Baixa",
  MODERADA: "Moderada",
  ALTA: "Alta",
  CRITICA: "Crítica",
};

const nomesSeveridade: Record<Severidade, string> = {
  SEM_QUEIXAS: "Sem queixas",
  DANO_LEVE: "Incômodo, desconforto ou dano leve",
  TRATAMENTO_MEDICO:
    "Adoecimento com necessidade de tratamento médico",
  DOR_CRONICA:
    "Dor crônica, afastamento ou incapacidade temporária prolongada",
  INCAPACIDADE_PERMANENTE:
    "Incapacidade permanente ou sequelas",
};

function obterPrioridade(nivel: string) {
  switch (nivel) {
    case "ACEITÁVEL":
      return "Monitorar. Não requer controle adicional a princípio.";

    case "MODERADO":
      return "Requer controle adicional, se aplicável. Em médio prazo, implantar soluções existentes ou realizar AET quando não houver solução óbvia.";

    case "SUBSTANCIAL":
      return "Controle adicional em curto prazo. Implantar soluções existentes ou realizar AET quando não houver solução óbvia.";

    case "CRÍTICO":
      return "Realizar AET e adotar ações imediatas.";

    default:
      return "";
  }
}

function classeNivel(nivel: string) {
  switch (nivel) {
    case "ACEITÁVEL":
      return "nivel-aceitavel";

    case "MODERADO":
      return "nivel-moderado";

    case "SUBSTANCIAL":
      return "nivel-substancial";

    case "CRÍTICO":
      return "nivel-critico";

    default:
      return "";
  }
}

export default function ChecklistPage() {
  const [grupo, setGrupo] =
    useState<Grupo>("Biomecânicos");

  const [fator, setFator] = useState("");
  const [identificado, setIdentificado] = useState("Sim");
  const [intensidade, setIntensidade] = useState("Moderada");
  const [frequencia, setFrequencia] = useState(
    "Diário, superior a 4 horas"
  );
  const [queixas, setQueixas] = useState("Sem queixas");
  const [controles, setControles] = useState(
    "Presentes, porém ineficazes"
  );
  const [verbalizacao, setVerbalizacao] = useState("");
  const [probabilidade, setProbabilidade] =
    useState<Probabilidade>("ALTA");
  const [severidade, setSeveridade] =
    useState<Severidade>("SEM_QUEIXAS");
  const [observacoes, setObservacoes] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [registros, setRegistros] = useState<
    RegistroChecklist[]
  >([]);

  const nivel = useMemo(
    () => matriz[probabilidade][severidade],
    [probabilidade, severidade]
  );

  const prioridade = useMemo(
    () => obterPrioridade(nivel),
    [nivel]
  );

  function salvarItem() {
    if (!fator.trim()) {
      setMensagem(
        "Selecione um fator de risco antes de salvar."
      );
      return;
    }

    const novoRegistro: RegistroChecklist = {
      id: Date.now(),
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
      prioridade,
      observacoes,
      data: new Date().toISOString(),
    };

    let registrosExistentes: RegistroChecklist[] = [];

    try {
      const dadosSalvos = localStorage.getItem(
        "aep-checklists"
      );

      if (dadosSalvos) {
        registrosExistentes = JSON.parse(dadosSalvos);
      }
    } catch {
      registrosExistentes = [];
    }

    const listaAtualizada = [
      ...registrosExistentes,
      novoRegistro,
    ];

    localStorage.setItem(
      "aep-checklists",
      JSON.stringify(listaAtualizada)
    );

    setRegistros(listaAtualizada);
    setMensagem("Item do checklist salvo com sucesso.");
    limparCampos(false);
  }

  function carregarRegistros() {
    try {
      const dadosSalvos = localStorage.getItem(
        "aep-checklists"
      );

      if (!dadosSalvos) {
        setMensagem("Nenhum item salvo neste navegador.");
        return;
      }

      setRegistros(JSON.parse(dadosSalvos));
      setMensagem("Itens salvos carregados.");
    } catch {
      setMensagem("Não foi possível carregar os itens salvos.");
    }
  }

  function removerRegistro(id: number) {
    const confirmou = window.confirm(
      "Deseja remover este item do checklist?"
    );

    if (!confirmou) {
      return;
    }

    const listaAtualizada = registros.filter(
      (registro) => registro.id !== id
    );

    localStorage.setItem(
      "aep-checklists",
      JSON.stringify(listaAtualizada)
    );

    setRegistros(listaAtualizada);
    setMensagem("Item removido.");
  }

  function limparCampos(exibirMensagem = true) {
    setFator("");
    setVerbalizacao("");
    setObservacoes("");

    if (exibirMensagem) {
      setMensagem("Campos complementares limpos.");
    }
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Checklist da AEP</h1>
            <p>
              Avaliação dos fatores de risco ergonômico
            </p>
          </div>

          <div className="acoes">
            <a
              href="/"
              className="botao botao-secundario"
            >
              Formulário
            </a>

            <a
              href="/caracterizacao"
              className="botao botao-secundario"
            >
              Caracterização
            </a>

            <a
              href="/plano-acao"
              className="botao botao-secundario"
            >
              Plano de ação
            </a>
          </div>
        </div>

        {mensagem && (
          <div className="mensagem">{mensagem}</div>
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
          <span>Fator de risco identificado *</span>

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
            <span>Foi identificado?</span>

            <select
              value={identificado}
              onChange={(evento) =>
                setIdentificado(evento.target.value)
              }
            >
              <option>Sim</option>
              <option>Não</option>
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
              placeholder="Ex.: Diário, superior a 4 horas"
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
              <option>
                Incômodo, insatisfação ou desconforto
              </option>
              <option>
                Necessidade de tratamento médico
              </option>
              <option>
                Dor crônica ou afastamento
              </option>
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
              <option>
                Presentes, porém ineficazes
              </option>
              <option>Não existem</option>
            </select>
          </label>
        </div>

        <label className="campo campo-largo">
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
                Incômodo, desconforto ou dano leve
              </option>
              <option value="TRATAMENTO_MEDICO">
                Adoecimento com necessidade de tratamento médico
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

        <div className={`resumo ${classeNivel(nivel)}`}>
          <h2>Resultado automático</h2>

          <p>
            <strong>Nível de risco:</strong> {nivel}
          </p>

          <p>
            <strong>Probabilidade:</strong>{" "}
            {nomesProbabilidade[probabilidade]}
          </p>

          <p>
            <strong>Severidade:</strong>{" "}
            {nomesSeveridade[severidade]}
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
            type="button"
            className="botao botao-principal"
            onClick={salvarItem}
          >
            Salvar item
          </button>

          <button
            type="button"
            className="botao botao-secundario"
            onClick={carregarRegistros}
          >
            Carregar itens salvos
          </button>

          <button
            type="button"
            className="botao botao-secundario"
            onClick={() => limparCampos(true)}
          >
            Limpar campos
          </button>
        </div>

        <hr />

        <h2>4. Itens salvos</h2>

        {registros.length === 0 ? (
          <div className="resumo">
            <p>
              Clique em “Carregar itens salvos” para consultar
              os registros armazenados neste navegador.
            </p>
          </div>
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
                  <th>Opção</th>
                </tr>
              </thead>

              <tbody>
                {registros.map((registro) => (
                  <tr key={registro.id}>
                    <td>{registro.grupo}</td>
                    <td>{registro.fator}</td>
                    <td>
                      {nomesProbabilidade[
                        registro.probabilidade
                      ] || registro.probabilidade}
                    </td>
                    <td>
                      {nomesSeveridade[
                        registro.severidade
                      ] || registro.severidade}
                    </td>
                    <td>
                      <strong
                        className={classeNivel(
                          registro.nivel
                        )}
                      >
                        {registro.nivel}
                      </strong>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="botao botao-perigo"
                        onClick={() =>
                          removerRegistro(registro.id)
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