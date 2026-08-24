"use client";

import { useEffect, useState } from "react";

type Caracterizacao = {
  introducao: string;
  diretrizesTecnicas: string;
  pilaresConceituais: string;
  metodo: string;
  observacoes: string;

  analiseGlobal: string;
  processoProdutivoGeral: string;

  setor: string;
  numeroTrabalhadores: string;
  descricaoLocal: string;
  processoProdutivoSetor: string;

  funcao: string;
  trabalhadoresExpostos: string;
  horario: string;
  ghe: string;
  tarefa: string;
  frequenciaExposicao: string;
  descricaoTarefa: string;
};

const dadosIniciais: Caracterizacao = {
  introducao: "",
  diretrizesTecnicas: "",
  pilaresConceituais: "",
  metodo: "",
  observacoes: "",

  analiseGlobal: "",
  processoProdutivoGeral: "",

  setor: "",
  numeroTrabalhadores: "",
  descricaoLocal: "",
  processoProdutivoSetor: "",

  funcao: "",
  trabalhadoresExpostos: "",
  horario: "",
  ghe: "",
  tarefa: "",
  frequenciaExposicao: "",
  descricaoTarefa: "",
};

const exemplo: Caracterizacao = {
  introducao:
    "A avaliação de riscos é composta por etapas fundamentais para identificar perigos, avaliar riscos, recomendar medidas de prevenção e acompanhar o controle dos riscos ocupacionais.",

  diretrizesTecnicas:
    "A avaliação foi estruturada considerando as diretrizes aplicáveis ao gerenciamento de riscos ocupacionais e à adaptação das condições de trabalho às características psicofisiológicas dos trabalhadores.",

  pilaresConceituais:
    "A análise considera a interação entre trabalhador, atividade, organização, mobiliário, equipamentos, ambiente e condições reais de execução do trabalho.",

  metodo:
    "Os parâmetros utilizados para a caracterização dos fatores de risco ergonômico são fundamentados em referências técnicas e ferramentas de avaliação reconhecidas, considerando a tarefa real, a frequência, o tempo de exposição, a intensidade, os controles existentes, as queixas e as verbalizações dos trabalhadores.",

  observacoes:
    "Este conteúdo deve ser revisado pelo profissional responsável antes da emissão do relatório definitivo. Nova avaliação deverá ser considerada quando houver mudanças relevantes nas condições de trabalho, acidentes, adoecimentos ou inadequação das medidas de prevenção.",

  analiseGlobal:
    "A organização atua no segmento de fabricação de bijuterias e artefatos semelhantes, desenvolvendo atividades de separação, limpeza, preparação, montagem, acabamento, inspeção e embalagem de componentes metálicos. O processo produtivo possui predominância de operações manuais de precisão, exigindo coordenação motora fina, atenção visual contínua e repetitividade dos movimentos dos membros superiores.",

  processoProdutivoGeral:
    "O processo produtivo inicia-se com o recebimento e armazenamento das matérias-primas, seguindo para etapas de separação, limpeza, tratamento superficial, montagem, acabamento, inspeção da qualidade e embalagem final. Parte das operações envolve a manipulação manual de componentes de pequenas dimensões.",

  setor: "Produção",
  numeroTrabalhadores: "5",

  descricaoLocal:
    "O setor é composto por bancadas destinadas à manipulação manual de pequenas peças, cadeiras para execução das tarefas e recipientes para segregação dos componentes. O ambiente possui iluminação artificial e climatização.",

  processoProdutivoSetor:
    "O processo avaliado consiste na separação visual, organização e classificação manual de miudezas metálicas destinadas ao processo subsequente de limpeza, mediante ciclos operacionais repetitivos.",

  funcao: "Auxiliar de Produção",
  trabalhadoresExpostos: "5",
  horario: "7:00h às 11:00h - 13:00h às 17:00h",
  ghe: "5",

  tarefa:
    "Realizar a separação e organização de miudezas para posterior processo de limpeza.",

  frequenciaExposicao: "Diário, superior a 4 horas",

  descricaoTarefa:
    "A trabalhadora permanece sentada, manipulando manualmente peças pequenas mediante movimentos finos de mãos e dedos, realizando seleção visual e organização dos materiais. Observa-se trabalho predominantemente sentado, flexão cervical frequente, movimentos repetitivos de punhos e dedos, elevação moderada dos membros superiores, baixa exigência de força física e elevada demanda visual.",
};

export default function CaracterizacaoPage() {
  const [dados, setDados] =
    useState<Caracterizacao>(dadosIniciais);

  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    const dadosSalvos = localStorage.getItem(
      "aep-caracterizacao"
    );

    if (dadosSalvos) {
      try {
        setDados(JSON.parse(dadosSalvos));
      } catch {
        setDados(dadosIniciais);
      }
    }
  }, []);

  function alterarCampo(
    campo: keyof Caracterizacao,
    valor: string
  ) {
    setDados((dadosAtuais) => ({
      ...dadosAtuais,
      [campo]: valor,
    }));
  }

  function salvarDados() {
    localStorage.setItem(
      "aep-caracterizacao",
      JSON.stringify(dados)
    );

    setMensagem("Caracterização salva neste navegador.");

    setTimeout(() => {
      setMensagem("");
    }, 3000);
  }

  function carregarExemplo() {
    setDados(exemplo);
    setMensagem("Exemplo do relatório carregado.");
  }

  function limparDados() {
    const confirmou = window.confirm(
      "Deseja limpar toda a caracterização?"
    );

    if (!confirmou) return;

    setDados(dadosIniciais);
    localStorage.removeItem("aep-caracterizacao");
    setMensagem("Caracterização limpa.");
  }

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Caracterização da Organização</h1>
            <p>
              Dados técnicos e descrição das condições de trabalho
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

        <h2>1. Introdução e fundamentos técnicos</h2>

        <AreaTexto
          label="Introdução"
          value={dados.introducao}
          onChange={(valor) =>
            alterarCampo("introducao", valor)
          }
        />

        <AreaTexto
          label="Diretrizes técnicas"
          value={dados.diretrizesTecnicas}
          onChange={(valor) =>
            alterarCampo("diretrizesTecnicas", valor)
          }
        />

        <AreaTexto
          label="Pilares conceituais"
          value={dados.pilaresConceituais}
          onChange={(valor) =>
            alterarCampo("pilaresConceituais", valor)
          }
        />

        <h2>2. Método</h2>

        <AreaTexto
          label="Método utilizado"
          value={dados.metodo}
          onChange={(valor) =>
            alterarCampo("metodo", valor)
          }
        />

        <h2>3. Observações</h2>

        <AreaTexto
          label="Observações gerais"
          value={dados.observacoes}
          onChange={(valor) =>
            alterarCampo("observacoes", valor)
          }
        />

        <h2>4. Caracterização da organização</h2>

        <AreaTexto
          label="Análise global da organização"
          value={dados.analiseGlobal}
          onChange={(valor) =>
            alterarCampo("analiseGlobal", valor)
          }
        />

        <AreaTexto
          label="Descrição geral do processo produtivo"
          value={dados.processoProdutivoGeral}
          onChange={(valor) =>
            alterarCampo("processoProdutivoGeral", valor)
          }
        />

        <h2>5. Setor ou unidade avaliada</h2>

        <div className="grade">
          <Campo
            label="Setor"
            value={dados.setor}
            onChange={(valor) =>
              alterarCampo("setor", valor)
            }
          />

          <Campo
            label="Número de trabalhadores"
            value={dados.numeroTrabalhadores}
            tipo="number"
            onChange={(valor) =>
              alterarCampo("numeroTrabalhadores", valor)
            }
          />
        </div>

        <AreaTexto
          label="Descrição sumária do local"
          value={dados.descricaoLocal}
          onChange={(valor) =>
            alterarCampo("descricaoLocal", valor)
          }
        />

        <AreaTexto
          label="Descrição do processo produtivo do setor"
          value={dados.processoProdutivoSetor}
          onChange={(valor) =>
            alterarCampo("processoProdutivoSetor", valor)
          }
        />

        <h2>6. Cargo, função e tarefa</h2>

        <div className="grade">
          <Campo
            label="Cargo ou função"
            value={dados.funcao}
            onChange={(valor) =>
              alterarCampo("funcao", valor)
            }
          />

          <Campo
            label="Número de trabalhadores expostos"
            value={dados.trabalhadoresExpostos}
            tipo="number"
            onChange={(valor) =>
              alterarCampo("trabalhadoresExpostos", valor)
            }
          />

          <Campo
            label="Horário de trabalho"
            value={dados.horario}
            onChange={(valor) =>
              alterarCampo("horario", valor)
            }
          />

          <Campo
            label="Grupo de exposição utilizado no PGR"
            value={dados.ghe}
            onChange={(valor) =>
              alterarCampo("ghe", valor)
            }
          />

          <Campo
            label="Frequência e tempo de exposição"
            value={dados.frequenciaExposicao}
            onChange={(valor) =>
              alterarCampo("frequenciaExposicao", valor)
            }
          />
        </div>

        <AreaTexto
          label="Tarefa"
          value={dados.tarefa}
          onChange={(valor) =>
            alterarCampo("tarefa", valor)
          }
        />

        <AreaTexto
          label="Descrição detalhada da tarefa"
          value={dados.descricaoTarefa}
          onChange={(valor) =>
            alterarCampo("descricaoTarefa", valor)
          }
        />

        <div className="acoes">
          <button
            className="botao botao-principal"
            onClick={salvarDados}
          >
            Salvar caracterização
          </button>

          <button
            className="botao botao-secundario"
            onClick={carregarExemplo}
          >
            Carregar exemplo do relatório
          </button>

          <button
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
        rows={6}
        value={value}
        onChange={(evento) =>
          onChange(evento.target.value)
        }
      />
    </label>
  );
}