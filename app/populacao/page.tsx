"use client";

import { useEffect, useState } from "react";

type GrupoPopulacao = {
  titulo: string;
  categorias: string[];
};

type DadosPopulacao = {
  [grupo: string]: {
    [categoria: string]: number;
  };
};

type DadosSalvos = {
  totalTrabalhadores: string;
  dados: DadosPopulacao;
};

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

function criarDadosVazios(): DadosPopulacao {
  const resultado: DadosPopulacao = {};

  grupos.forEach((grupo) => {
    resultado[grupo.titulo] = {};

    grupo.categorias.forEach((categoria) => {
      resultado[grupo.titulo][categoria] = 0;
    });
  });

  return resultado;
}

function obterTotalDoGrupo(
  dados: DadosPopulacao,
  titulo: string
): number {
  const categorias = dados[titulo] || {};

  return Object.values(categorias).reduce(
    (total, quantidade) => {
      return total + Number(quantidade || 0);
    },
    0
  );
}

export default function PopulacaoPage() {
  const [totalTrabalhadores, setTotalTrabalhadores] =
    useState("5");

  const [dados, setDados] = useState<DadosPopulacao>(
    criarDadosVazios()
  );

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    try {
      const dadosSalvos = localStorage.getItem(
        "aep-populacao"
      );

      if (!dadosSalvos) {
        return;
      }

      const dadosConvertidos = JSON.parse(
        dadosSalvos
      ) as DadosSalvos;

      if (
        dadosConvertidos &&
        typeof dadosConvertidos === "object"
      ) {
        setTotalTrabalhadores(
          dadosConvertidos.totalTrabalhadores || "5"
        );

        setDados({
          ...criarDadosVazios(),
          ...(dadosConvertidos.dados || {}),
        });
      }
    } catch {
      setMensagem(
        "Não foi possível carregar os dados salvos."
      );
    }
  }, []);

  function alterarQuantidade(
    titulo: string,
    categoria: string,
    valor: string
  ) {
    const numero = Math.max(0, Number(valor) || 0);

    setDados((dadosAtuais) => ({
      ...dadosAtuais,

      [titulo]: {
        ...dadosAtuais[titulo],
        [categoria]: numero,
      },
    }));
  }

  function salvarDados() {
    const total = Number(totalTrabalhadores) || 0;

    if (total <= 0) {
      setMensagem(
        "Informe um total de trabalhadores maior que zero."
      );

      return;
    }

    const gruposPreenchidos = grupos.filter((grupo) => {
      return obterTotalDoGrupo(dados, grupo.titulo) > 0;
    });

    const grupoInvalido = gruposPreenchidos.find(
      (grupo) => {
        const totalDoGrupo = obterTotalDoGrupo(
          dados,
          grupo.titulo
        );

        return totalDoGrupo !== total;
      }
    );

    if (grupoInvalido) {
      const totalDoGrupo = obterTotalDoGrupo(
        dados,
        grupoInvalido.titulo
      );

      setMensagem(
        `A distribuição "${grupoInvalido.titulo}" possui ${totalDoGrupo} trabalhador(es), mas o total informado é ${total}.`
      );

      return;
    }

    const dadosParaSalvar: DadosSalvos = {
      totalTrabalhadores: String(total),
      dados,
    };

    localStorage.setItem(
      "aep-populacao",
      JSON.stringify(dadosParaSalvar)
    );

    setTotalTrabalhadores(String(total));
    setMensagem(
      "Dados da população salvos com sucesso."
    );
  }

  function carregarExemplo() {
    const exemplo = criarDadosVazios();

    exemplo["Faixas etárias"]["21 a 30 anos"] = 2;
    exemplo["Faixas etárias"]["31 a 40 anos"] = 3;

    exemplo["Gêneros"]["Feminino"] = 5;

    exemplo["Tempo de trabalho"]["1 a 3 anos"] = 3;
    exemplo["Tempo de trabalho"]["4 a 10 anos"] = 2;

    exemplo["Grau de instrução"]["Ensino médio"] = 5;

    setTotalTrabalhadores("5");
    setDados(exemplo);

    setMensagem(
      "Exemplo carregado. Substitua pelos dados reais."
    );
  }

  function limparDados() {
    const confirmou = window.confirm(
      "Deseja apagar todos os dados da população?"
    );

    if (!confirmou) {
      return;
    }

    const dadosVazios = criarDadosVazios();

    setTotalTrabalhadores("5");
    setDados(dadosVazios);

    localStorage.removeItem("aep-populacao");

    setMensagem("Dados da população apagados.");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>População Avaliada</h1>

            <p>
              Distribuição dos trabalhadores do setor
              avaliado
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
              href="/checklist"
              className="botao botao-secundario"
            >
              Checklist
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
          </div>
        </div>

        {mensagem && (
          <div className="mensagem">
            {mensagem}
          </div>
        )}

        <hr />

        <section>
          <h2>Dados gerais</h2>

          <label className="campo">
            <span>
              Total de trabalhadores avaliados
            </span>

            <input
              type="number"
              min="1"
              value={totalTrabalhadores}
              onChange={(evento) =>
                setTotalTrabalhadores(
                  evento.target.value
                )
              }
            />
          </label>

          <div className="aviso-dashboard">
            <strong>Orientação:</strong>

            <p>
              Preencha somente dados confirmados pelo
              responsável pela avaliação. A soma de cada
              distribuição preenchida deve ser igual ao
              total de trabalhadores avaliados.
            </p>

            <p>
              As categorias permanecem zeradas porque o
              relatório de referência não apresenta essa
              distribuição.
            </p>
          </div>
        </section>

        {grupos.map((grupo) => {
          const totalDoGrupo = obterTotalDoGrupo(
            dados,
            grupo.titulo
          );

          return (
            <section
              key={grupo.titulo}
              className="populacao-secao"
            >
              <h2>{grupo.titulo}</h2>

              <div className="populacao-lista">
                {grupo.categorias.map((categoria) => {
                  const quantidade =
                    dados[grupo.titulo]?.[categoria] || 0;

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
                Total informado nesta distribuição:{" "}
                <strong>{totalDoGrupo}</strong>
              </p>

              {totalDoGrupo > 0 &&
                totalDoGrupo !==
                  Number(totalTrabalhadores) && (
                  <p className="mensagem-erro">
                    A soma desta distribuição deve ser{" "}
                    {totalTrabalhadores}.
                  </p>
                )}
            </section>
          );
        })}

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