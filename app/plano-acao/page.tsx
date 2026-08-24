"use client";

import { useEffect, useState } from "react";

type Acao = {
  id: number;
  risco: string;
  medida: string;
  responsavel: string;
  prazo: string;
  prioridade: string;
  status: string;
  observacoes: string;
};

const estadoInicial = {
  risco: "",
  medida: "",
  responsavel: "",
  prazo: "",
  prioridade: "Média",
  status: "Não iniciada",
  observacoes: "",
};

export default function PlanoAcaoPage() {
  const [formulario, setFormulario] = useState(estadoInicial);
  const [acoes, setAcoes] = useState<Acao[]>([]);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const salvo = localStorage.getItem("aep-plano-acao");

    if (salvo) {
      setAcoes(JSON.parse(salvo));
    }
  }, []);

  function alterarCampo(
    campo: keyof typeof estadoInicial,
    valor: string
  ) {
    setFormulario((atual) => ({
      ...atual,
      [campo]: valor,
    }));
  }

  function salvarLista(lista: Acao[]) {
    setAcoes(lista);
    localStorage.setItem(
      "aep-plano-acao",
      JSON.stringify(lista)
    );
  }

  function adicionarAcao() {
    if (
      !formulario.risco.trim() ||
      !formulario.medida.trim() ||
      !formulario.responsavel.trim() ||
      !formulario.prazo
    ) {
      setMensagem(
        "Preencha risco, medida, responsável e prazo."
      );
      return;
    }

    const novaAcao: Acao = {
      id: Date.now(),
      ...formulario,
    };

    salvarLista([...acoes, novaAcao]);
    setFormulario(estadoInicial);
    setMensagem("Ação manual adicionada com sucesso.");
  }

  function removerAcao(id: number) {
    const confirmar = window.confirm(
      "Deseja remover esta ação?"
    );

    if (!confirmar) return;

    salvarLista(acoes.filter((acao) => acao.id !== id));
    setMensagem("Ação removida.");
  }

  function carregarSugestoes() {
    const sugestoes: Acao[] = [
      {
        id: Date.now(),
        risco: "Movimentos repetitivos de punhos e dedos",
        medida: "Implantar pausas ergonômicas programadas",
        responsavel: "Definir responsável",
        prazo: "",
        prioridade: "Alta",
        status: "Não iniciada",
        observacoes:
          "Exposição diária superior a quatro horas.",
      },
      {
        id: Date.now() + 1,
        risco: "Postura sentada e mobiliário inadequado",
        medida:
          "Adequar a bancada e substituir as cadeiras",
        responsavel: "Definir responsável",
        prazo: "",
        prioridade: "Alta",
        status: "Não iniciada",
        observacoes:
          "Avaliar regulagem de altura e apoio lombar.",
      },
    ];

    salvarLista([...acoes, ...sugestoes]);
    setMensagem("Sugestões carregadas.");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Plano de Ação</h1>
            <p>
              Cadastro e acompanhamento das medidas da AEP
            </p>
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
          </div>
        </div>

        {mensagem && (
          <div className="mensagem">{mensagem}</div>
        )}

        <hr />

        <h2>Cadastro de ação</h2>

        <div className="grade">
          <label className="campo">
            <span>Risco ou fator identificado *</span>
            <input
              value={formulario.risco}
              onChange={(evento) =>
                alterarCampo("risco", evento.target.value)
              }
              placeholder="Ex.: iluminação inadequada"
            />
          </label>

          <label className="campo">
            <span>Medida preventiva ou corretiva *</span>
            <input
              value={formulario.medida}
              onChange={(evento) =>
                alterarCampo("medida", evento.target.value)
              }
              placeholder="Digite qualquer medida"
            />
          </label>

          <label className="campo">
            <span>Responsável *</span>
            <input
              value={formulario.responsavel}
              onChange={(evento) =>
                alterarCampo(
                  "responsavel",
                  evento.target.value
                )
              }
              placeholder="Nome ou setor responsável"
            />
          </label>

          <label className="campo">
            <span>Prazo *</span>
            <input
              type="date"
              value={formulario.prazo}
              onChange={(evento) =>
                alterarCampo("prazo", evento.target.value)
              }
            />
          </label>

          <label className="campo">
            <span>Prioridade</span>
            <select
              value={formulario.prioridade}
              onChange={(evento) =>
                alterarCampo(
                  "prioridade",
                  evento.target.value
                )
              }
            >
              <option>Baixa</option>
              <option>Média</option>
              <option>Alta</option>
              <option>Imediata</option>
            </select>
          </label>

          <label className="campo">
            <span>Status</span>
            <select
              value={formulario.status}
              onChange={(evento) =>
                alterarCampo("status", evento.target.value)
              }
            >
              <option>Não iniciada</option>
              <option>Em andamento</option>
              <option>Concluída</option>
              <option>Não aplicável</option>
            </select>
          </label>
        </div>

        <label className="campo campo-largo">
          <span>Observações</span>
          <textarea
            rows={4}
            value={formulario.observacoes}
            onChange={(evento) =>
              alterarCampo(
                "observacoes",
                evento.target.value
              )
            }
            placeholder="Detalhes da ação ou evidências..."
          />
        </label>

        <div className="acoes">
          <button
            className="botao botao-principal"
            onClick={adicionarAcao}
          >
            Adicionar ação manual
          </button>

          <button
            className="botao botao-secundario"
            onClick={carregarSugestoes}
          >
            Carregar sugestões
          </button>
        </div>

        <hr />

        <h2>Ações cadastradas</h2>

        {acoes.length === 0 ? (
          <div className="resumo">
            <p>Nenhuma ação cadastrada.</p>
          </div>
        ) : (
          <div className="tabela-container">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Risco</th>
                  <th>Medida</th>
                  <th>Responsável</th>
                  <th>Prazo</th>
                  <th>Prioridade</th>
                  <th>Status</th>
                  <th>Opção</th>
                </tr>
              </thead>

              <tbody>
                {acoes.map((acao) => (
                  <tr key={acao.id}>
                    <td>{acao.risco}</td>
                    <td>{acao.medida}</td>
                    <td>{acao.responsavel}</td>
                    <td>{formatarData(acao.prazo)}</td>
                    <td>{acao.prioridade}</td>
                    <td>{acao.status}</td>
                    <td>
                      <button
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

function formatarData(data: string) {
  if (!data) return "Não definida";

  const partes = data.split("-");

  if (partes.length !== 3) return data;

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}