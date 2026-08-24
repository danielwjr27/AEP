"use client";

import { useEffect, useState } from "react";

type GrupoPopulacao = {
  titulo: string;
  categorias: string[];
};

type DadosPopulacao = Record<string, Record<string, number>>;

const grupos: GrupoPopulacao[] = [
  {
    titulo: "Faixas etárias",
    categorias: [
      "Até 20 anos",
      "21 a 30 anos",
      "31 a 40 anos",
      "41 a 50 anos",
      "51 anos ou mais",
    ],
  },
  {
    titulo: "Gêneros",
    categorias: [
      "Feminino",
      "Masculino",
      "Outro",
      "Não informado",
    ],
  },
  {
    titulo: "Tempo de trabalho",
    categorias: [
      "Menos de 1 ano",
      "1 a 3 anos",
      "4 a 10 anos",
      "Mais de 10 anos",
    ],
  },
  {
    titulo: "Grau de instrução",
    categorias: [
      "Ensino fundamental",
      "Ensino médio",
      "Ensino técnico",
      "Ensino superior",
      "Pós-graduação",
      "Não informado",
    ],
  },
];

function criarDadosIniciais(): DadosPopulacao {
  const dados: DadosPopulacao = {};

  grupos.forEach((grupo) => {
    dados[grupo.titulo] = {};

    grupo.categorias.forEach((categoria) => {
      dados[grupo.titulo][categoria] = 0;
    });
  });

  return dados;
}

export default function PopulacaoPage() {
  const [dados, setDados] = useState<DadosPopulacao>(
    criarDadosIniciais()
  );

  const [totalTrabalhadores, setTotalTrabalhadores] =
    useState("5");

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const dadosSalvos = localStorage.getItem(
      "aep-populacao"
    );

    if (!dadosSalvos) return;

    try {
      const dadosArmazenados = JSON.parse(dadosSalvos);

      setDados(
        dadosArmazenados.dados || criarDadosIniciais()
      );

      setTotalTrabalhadores(
        dadosArmazenados.totalTrabalhadores || "5"
      );
    } catch {
      setDados(criarDadosIniciais());
    }
  }, []);

  function alterarQuantidade(
    grupo: string,
    categoria: string,
    valor: string
  ) {
    const numero = Math.max(0, Number(valor) || 0);

    setDados((dadosAtuais) => ({
      ...dadosAtuais,
      [grupo]: {
        ...dadosAtuais[grupo],
        [categoria]: numero,
      },
    }));
  }

  function salvarDados() {
    const total = Number(totalTrabalhadores) || 0;

    const somaPorGrupo = grupos.map((grupo) => {
      return Object.values(dados[grupo.titulo]).reduce(
        (totalAtual, quantidade) =>
          totalAtual + quantidade,
        0
      );
    });

    const gruposPreenchidos = somaPorGrupo.filter(
      (soma) => soma > 0
    );

    const possuiQuantidadeIncompatível =
      gruposPreenchidos.some(
        (soma) => soma !== total
      );

    if (
      total > 0 &&
      gruposPreenchidos.length > 0 &&
      possuiQuantidadeIncompatível
    ) {
      setMensagem(
        "A soma de cada distribuição preenchida deve ser igual ao total de trabalhadores."
      );
      return;
    }

    localStorage.setItem(
      "aep-populacao",
      JSON.stringify({
        totalTrabalhadores,
        dados,
      })
    );

    setMensagem("Dados da população salvos com sucesso.");

    setTimeout(() => {
      setMensagem("");
    }, 3000);
  }

  function carregarExemplo() {
    const exemplo = criarDadosIniciais();

    exemplo["Faixas etárias"]["21 a 30 anos"] = 2;
    exemplo["Faixas etárias"]["31 a 40 anos"] = 3;

    exemplo["Gêneros"]["Feminino"] = 5;

    exemplo["Tempo de trabalho"]["1 a 3 anos"] = 3;
    exemplo["Tempo de trabalho"]["4 a 10 anos"] = 2;

    exemplo["Grau de instrução"]["Ensino médio"] = 5;

    setDados(exemplo);
    setTotalTrabalhadores("5");

    setMensagem(
      "Exemplo carregado. Substitua pelos dados reais da população."
    );
  }

  function limparDados() {
    const confirmou = window.confirm(
      "Deseja limpar todos os dados da população?"
    );

    if (!confirmou) return;

    setDados(criarDadosIniciais());
    setTotalTrabalhadores("");
    localStorage.removeItem("aep-populacao");
    setMensagem("Dados da população limpos.");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>População Avaliada</h1>
            <p>
              Distribuição dos trabalhadores do setor avaliado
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
              href="/dashboard"
              className="botao botao-secundario"
            >
              Dashboard
            </a>
          </div>
        </div>

        {mensagem && (
          <div className="mensagem">{mensagem}</div>
        )}

        <hr />

        <h2>Dados gerais</h2>

        <label className="campo">
          <span>Total de trabalhadores avaliados</span>

          <input
            type="number"
            min="0"
            value={totalTrabalhadores}
            onChange={(evento) =>
              setTotalTrabalhadores(evento.target.value)
            }
          />
        </label>

        <div className="aviso-dashboard">
          <strong>Atenção:</strong>
          <p>
            A soma das categorias de cada distribuição deve
            corresponder ao total de trabalhadores avaliados.
          </p>
        </div>

        {grupos.map((grupo) => (
          <section
            key={grupo.titulo}
            className="populacao-secao"
          >
            <h2>{grupo.titulo}</h2>

            <div className="populacao-lista">
              {grupo.categorias.map((categoria) => {
                const quantidade =
                  dados[grupo.titulo]?.[categoria] || 0;

                const totalDoGrupo = Object.values(
                  dados[grupo.titulo] || {}
                ).reduce(
                  (totalAtual, valor) =>
                    totalAtual + valor,
                  0
                );

                const percentual =
                  totalDoGrupo > 0
                    ? (quantidade / totalDoGrupo) * 100
                    : 0;

                return (
                  <div
                    key={categoria}
                    className="populacao-item"
                  >
                    <div className="populacao-cabecalho">
                      <label className="campo">
                        <span>{categoria}</span>

                        <input
                          type="number"
                          min="0"
                          value={quantidade}
                          onChange={(evento) =>
                            alterarQuantidade(
                              grupo.titulo,
                              categoria,
                              evento.target.value
                            )
                          }
                        />
                      </label>

                      <strong>
                        {percentual.toFixed(1)}%
                      </strong>
                    </div>

                    <div className="barra-fundo">
                      <div
                        className="barra-progresso"
                        style={{
                          width: `${percentual}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="total-grupo">
              Total informado:{" "}
              <strong>
                {Object.values(
                  dados[grupo.titulo] || {}
                ).reduce(
                  (totalAtual, valor) =>
                    totalAtual + valor,
                  0
                )}
              </strong>
            </p>
          </section>
        ))}

        <div className="acoes">
          <button
            type="button"
            className="botao botao-principal"
            onClick={salvarDados}
          >
            Salvar população
          </button>

          <button
            type="button"
            className="botao botao-secundario"
            onClick={carregarExemplo}
          >
            Carregar exemplo
          </button>

          <button
            type="button"
            className="botao botao-perigo"
            onClick={limparDados}
          >
            Limpar dados
          </button>
        </div>
      </section>
    </main>
  );
}