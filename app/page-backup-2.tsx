"use client";

import { useState } from "react";

type DadosAvaliacao = {
  razaoSocial: string;
  cep: string;
  cnpj: string;
  cnae: string;
  ramoAtividade: string;
  grauRisco: string;
  trabalhadores: string;
  profissionalReferencia: string;
  cargoReferencia: string;

 prestador: string;
cepPrestador: string;
enderecoPrestador: string;
cidadeUfPrestador: string;
telefonePrestador: string;
responsavelTecnico: string;
registroProfissional: string;

  setor: string;
  ghe: string;
  trabalhadoresAvaliados: string;
  funcao: string;
  cbo: string;
  horario: string;

  tarefa: string;
  frequenciaExposicao: string;
  descricaoTarefa: string;

  masculino: string;
  feminino: string;
  faixaEtaria: string;
  tempoTrabalho: string;
  grauInstrucao: string;

  pausas: string;
  rodizio: string;
  controles: string;
};

const dadosIniciais: DadosAvaliacao = {
  razaoSocial: "",
  cep: "",
  cnpj: "",
  cnae: "",
  ramoAtividade: "",
  grauRisco: "",
  trabalhadores: "",
  profissionalReferencia: "",
  cargoReferencia: "",

  prestador: "",
cepPrestador: "",
enderecoPrestador: "",
cidadeUfPrestador: "",
telefonePrestador: "",
responsavelTecnico: "",
registroProfissional: "",

  setor: "",
  ghe: "",
  trabalhadoresAvaliados: "",
  funcao: "",
  cbo: "",
  horario: "",

  tarefa: "",
  frequenciaExposicao: "",
  descricaoTarefa: "",

  masculino: "",
  feminino: "",
  faixaEtaria: "",
  tempoTrabalho: "",
  grauInstrucao: "",

  pausas: "",
  rodizio: "",
  controles: "",
};

export default function Home() {
  const [dados, setDados] = useState<DadosAvaliacao>(dadosIniciais);
  const [mensagem, setMensagem] = useState("");

  function alterarCampo(
    campo: keyof DadosAvaliacao,
    valor: string
  ) {
    setDados((dadosAtuais) => ({
      ...dadosAtuais,
      [campo]: valor,
    }));
  }

  function salvarDados() {
    localStorage.setItem(
      "aep-dados-avaliacao",
      JSON.stringify(dados)
    );

    setMensagem("Dados salvos neste computador.");

    setTimeout(() => {
      setMensagem("");
    }, 3000);
  }

  function carregarExemplo() {
    setDados({
      ...dadosIniciais,
      razaoSocial:
        "RR INDÚSTRIA E COMÉRCIO DE BIJOUTERIAS LTDA",
      cep: "63.047-200",
      cnpj: "05.241.779/0001-50",
      cnae: "3212-4/00",
      ramoAtividade:
        "Fabricação de bijuterias e artefatos semelhantes",
      grauRisco: "3",
      trabalhadores: "34",
      profissionalReferencia: "Maria dos Santos",
      cargoReferencia: "Auxiliar de Produção",

      prestador: "QUALITY ENGENHARIA E CONSULTORIA LTDA",
cepPrestador: "63.040-602",
enderecoPrestador:
  "Avenida Prefeito Ailton Gomes de Alencar, 3006",
cidadeUfPrestador:
  "Lagoa Seca — Juazeiro do Norte/CE",
telefonePrestador: "(88) 9.9215-7590",
responsavelTecnico:
  "Daniel Walker Almeida Marques Junior",
registroProfissional: "CREA/CE 14378D",

      setor: "Produção",
      ghe: "5",
      trabalhadoresAvaliados: "5",
      funcao: "Auxiliar de Produção",
      horario: "07:00 às 11:00 e 13:00 às 17:00",

      tarefa:
        "Realizar a separação e organização de miudezas para posterior processo de limpeza.",
      frequenciaExposicao: "Diário, superior a 4 horas",
      descricaoTarefa:
        "A trabalhadora permanece sentada, manipulando manualmente peças pequenas mediante movimentos finos de mãos e dedos, realizando seleção visual e organização dos materiais.",

      feminino: "5",
      faixaEtaria: "Preencher conforme levantamento",
      tempoTrabalho: "Preencher conforme levantamento",
      grauInstrucao: "Preencher conforme levantamento",

      pausas: "Preencher conforme observação",
      rodizio: "Preencher conforme observação",
      controles: "Presentes, porém ineficazes",
    });

    setMensagem("Exemplo do relatório carregado.");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>AEP Inteligente</h1>
            <p>Avaliação Ergonômica Preliminar</p>
          </div>

          <div className="acoes">
            <button
              className="botao botao-secundario"
              onClick={carregarExemplo}
            >
              Carregar exemplo
            </button>

            <button
              className="botao botao-principal"
              onClick={salvarDados}
            >
              Salvar dados
            </button>
          </div>
        </div>

        {mensagem && (
          <div className="mensagem">
            {mensagem}
          </div>
        )}

        <hr />

        <h2>1. Dados da organização contratante</h2>

        <div className="grade">
          <Campo
            label="Razão Social"
            value={dados.razaoSocial}
            onChange={(valor) =>
              alterarCampo("razaoSocial", valor)
            }
          />

          <Campo
            label="CEP"
            value={dados.cep}
            onChange={(valor) => alterarCampo("cep", valor)}
          />

          <Campo
            label="CNPJ"
            value={dados.cnpj}
            onChange={(valor) => alterarCampo("cnpj", valor)}
          />

          <Campo
            label="CNAE"
            value={dados.cnae}
            onChange={(valor) => alterarCampo("cnae", valor)}
          />

          <Campo
            label="Ramo de atividade"
            value={dados.ramoAtividade}
            onChange={(valor) =>
              alterarCampo("ramoAtividade", valor)
            }
          />

          <Campo
            label="Grau de risco"
            value={dados.grauRisco}
            onChange={(valor) =>
              alterarCampo("grauRisco", valor)
            }
          />

          <Campo
            label="Número total de trabalhadores"
            value={dados.trabalhadores}
            onChange={(valor) =>
              alterarCampo("trabalhadores", valor)
            }
            tipo="number"
          />

          <Campo
            label="Profissional de referência"
            value={dados.profissionalReferencia}
            onChange={(valor) =>
              alterarCampo("profissionalReferencia", valor)
            }
          />

          <Campo
            label="Cargo do profissional de referência"
            value={dados.cargoReferencia}
            onChange={(valor) =>
              alterarCampo("cargoReferencia", valor)
            }
          />
        </div>

<h2>2. Dados do prestador de serviço</h2>

<div className="grade">
  <Campo
    label="Razão Social do prestador"
    value={dados.prestador}
    onChange={(valor) =>
      alterarCampo("prestador", valor)
    }
  />

  <Campo
    label="CEP do prestador"
    value={dados.cepPrestador}
    onChange={(valor) =>
      alterarCampo("cepPrestador", valor)
    }
  />

  <Campo
    label="Endereço do prestador"
    value={dados.enderecoPrestador}
    onChange={(valor) =>
      alterarCampo("enderecoPrestador", valor)
    }
  />

  <Campo
    label="Cidade/UF"
    value={dados.cidadeUfPrestador}
    onChange={(valor) =>
      alterarCampo("cidadeUfPrestador", valor)
    }
  />

  <Campo
    label="Telefone"
    value={dados.telefonePrestador}
    onChange={(valor) =>
      alterarCampo("telefonePrestador", valor)
    }
  />

  <Campo
    label="Responsável técnico"
    value={dados.responsavelTecnico}
    onChange={(valor) =>
      alterarCampo("responsavelTecnico", valor)
    }
  />

  <Campo
    label="Registro profissional"
    value={dados.registroProfissional}
    onChange={(valor) =>
      alterarCampo("registroProfissional", valor)
    }
  />
</div>

        <h2>3. Setor e função avaliados</h2>

        <div className="grade">
          <Campo
            label="Setor"
            value={dados.setor}
            onChange={(valor) => alterarCampo("setor", valor)}
          />

          <Campo
            label="GHE"
            value={dados.ghe}
            onChange={(valor) => alterarCampo("ghe", valor)}
          />

          <Campo
            label="Número de trabalhadores avaliados"
            value={dados.trabalhadoresAvaliados}
            onChange={(valor) =>
              alterarCampo("trabalhadoresAvaliados", valor)
            }
            tipo="number"
          />

          <Campo
            label="Função"
            value={dados.funcao}
            onChange={(valor) => alterarCampo("funcao", valor)}
          />

          <Campo
            label="CBO"
            value={dados.cbo}
            onChange={(valor) => alterarCampo("cbo", valor)}
          />

          <Campo
            label="Horário de trabalho"
            value={dados.horario}
            onChange={(valor) =>
              alterarCampo("horario", valor)
            }
          />
        </div>

        <h2>4. Tarefa avaliada</h2>

        <div className="grade">
          <AreaTexto
            label="Tarefa"
            value={dados.tarefa}
            onChange={(valor) =>
              alterarCampo("tarefa", valor)
            }
          />

          <Campo
            label="Frequência e tempo de exposição"
            value={dados.frequenciaExposicao}
            onChange={(valor) =>
              alterarCampo("frequenciaExposicao", valor)
            }
          />

          <AreaTexto
            label="Descrição da tarefa"
            value={dados.descricaoTarefa}
            onChange={(valor) =>
              alterarCampo("descricaoTarefa", valor)
            }
          />
        </div>

        <h2>5. Caracterização da população</h2>

        <div className="grade">
          <Campo
            label="Quantidade masculina"
            value={dados.masculino}
            onChange={(valor) =>
              alterarCampo("masculino", valor)
            }
            tipo="number"
          />

          <Campo
            label="Quantidade feminina"
            value={dados.feminino}
            onChange={(valor) =>
              alterarCampo("feminino", valor)
            }
            tipo="number"
          />

          <Campo
            label="Faixa etária"
            value={dados.faixaEtaria}
            onChange={(valor) =>
              alterarCampo("faixaEtaria", valor)
            }
          />

          <Campo
            label="Tempo de trabalho"
            value={dados.tempoTrabalho}
            onChange={(valor) =>
              alterarCampo("tempoTrabalho", valor)
            }
          />

          <Campo
            label="Grau de instrução"
            value={dados.grauInstrucao}
            onChange={(valor) =>
              alterarCampo("grauInstrucao", valor)
            }
          />
        </div>

        <h2>6. Organização e controles existentes</h2>

        <div className="grade">
          <AreaTexto
            label="Pausas"
            value={dados.pausas}
            onChange={(valor) =>
              alterarCampo("pausas", valor)
            }
          />

          <AreaTexto
            label="Rodízio de tarefas"
            value={dados.rodizio}
            onChange={(valor) =>
              alterarCampo("rodizio", valor)
            }
          />

          <AreaTexto
            label="Medidas de controle existentes"
            value={dados.controles}
            onChange={(valor) =>
              alterarCampo("controles", valor)
            }
          />
        </div>

        <div className="resumo">
          <h2>Resumo da avaliação</h2>

          <p>
            <strong>Empresa:</strong>{" "}
            {dados.razaoSocial || "Não preenchida"}
          </p>

          <p>
            <strong>Setor:</strong>{" "}
            {dados.setor || "Não preenchido"}
          </p>

          <p>
            <strong>Função:</strong>{" "}
            {dados.funcao || "Não preenchida"}
          </p>

          <p>
            <strong>Tarefa:</strong>{" "}
            {dados.tarefa || "Não preenchida"}
          </p>
        </div>
      </section>
    </main>
  );
}

function Campo({
  label,
  value,
  onChange,
  tipo = "text",
}: {
  label: string;
  value: string;
  onChange: (valor: string) => void;
  tipo?: string;
}) {
  return (
    <label className="campo">
      <span>{label}</span>

      <input
        type={tipo}
        value={value}
        onChange={(evento) =>
          onChange(evento.target.value)
        }
      />
    </label>
  );
}

function AreaTexto({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (valor: string) => void;
}) {
  return (
    <label className="campo campo-largo">
      <span>{label}</span>

      <textarea
        rows={4}
        value={value}
        onChange={(evento) =>
          onChange(evento.target.value)
        }
      />
    </label>
  );
}