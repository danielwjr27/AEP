"use client";

import { useEffect, useState } from "react";

type DadosEmpresa = {
  razaoSocial?: string;
  cep?: string;
  cnpj?: string;
  cnae?: string;
  ramoAtividade?: string;
  grauRisco?: string;
  trabalhadores?: string;
  profissionalReferencia?: string;
  cargoReferencia?: string;
  prestador?: string;
  cepPrestador?: string;
  setor?: string;
  ghe?: string;
  trabalhadoresAvaliados?: string;
  funcao?: string;
  cbo?: string;
  horario?: string;
  tarefa?: string;
  frequenciaExposicao?: string;
  descricaoTarefa?: string;
};

type Checklist = {
  grupo?: string;
  fator?: string;
  intensidade?: string;
  frequencia?: string;
  queixas?: string;
  controles?: string;
  probabilidade?: string;
  severidade?: string;
  nivel?: string;
  prioridade?: string;
  observacoes?: string;
};

type Acao = {
  risco?: string;
  medida?: string;
  responsavel?: string;
  prazo?: string;
  prioridade?: string;
  status?: string;
  observacoes?: string;
};

export default function RelatorioPage() {
  const [empresa, setEmpresa] = useState<DadosEmpresa>({});
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [acoes, setAcoes] = useState<Acao[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const dadosEmpresa = localStorage.getItem(
      "aep-dados-avaliacao"
    );

    const dadosChecklist = localStorage.getItem(
      "aep-checklists"
    );

    const dadosAcoes = localStorage.getItem(
      "aep-plano-acao"
    );

    if (dadosEmpresa) {
      setEmpresa(JSON.parse(dadosEmpresa));
    }

    if (dadosChecklist) {
      setChecklists(JSON.parse(dadosChecklist));
    }

    if (dadosAcoes) {
      setAcoes(JSON.parse(dadosAcoes));
    }

    setCarregado(true);
  }, []);

  function imprimirRelatorio() {
    window.print();
  }

  if (!carregado) {
    return (
      <main className="container">
        <section className="card">
          <p>Carregando relatório...</p>
        </section>
      </main>
    );
  }

  const riscosCriticos = checklists.filter(
    (item) => item.nivel === "CRÍTICO"
  ).length;

  const riscosSubstanciais = checklists.filter(
    (item) => item.nivel === "SUBSTANCIAL"
  ).length;

  const riscosModerados = checklists.filter(
    (item) => item.nivel === "MODERADO"
  ).length;

  return (
    <main className="container relatorio-container">
      <div className="relatorio-acoes">
        <a
          href="/dashboard"
          className="botao botao-secundario"
        >
          Voltar ao Dashboard
        </a>

        <button
          className="botao botao-principal"
          onClick={imprimirRelatorio}
        >
          Imprimir ou salvar em PDF
        </button>
      </div>

      <article className="relatorio-documento">
        <header className="capa-relatorio">
          <p className="logo-relatorio">QUALITY</p>

          <h1>
            RELATÓRIO DE AVALIAÇÃO
            <br />
            ERGONÔMICA PRELIMINAR
          </h1>

          <h2>
            {empresa.razaoSocial ||
              "Organização não informada"}
          </h2>

          <p>
            {empresa.setor || "Setor não informado"}
          </p>

          <p>
            Gerado em{" "}
            {new Date().toLocaleDateString("pt-BR")}
          </p>
        </header>

        <section className="secao-relatorio">
          <h2>1. Dados da organização contratante</h2>

          <div className="dados-relatorio">
            <p>
              <strong>Razão Social:</strong>{" "}
              {empresa.razaoSocial || "Não informada"}
            </p>

            <p>
              <strong>CEP:</strong>{" "}
              {empresa.cep || "Não informado"}
            </p>

            <p>
              <strong>CNPJ:</strong>{" "}
              {empresa.cnpj || "Não informado"}
            </p>

            <p>
              <strong>CNAE:</strong>{" "}
              {empresa.cnae || "Não informado"}
            </p>

            <p>
              <strong>Ramo de atividade:</strong>{" "}
              {empresa.ramoAtividade || "Não informado"}
            </p>

            <p>
              <strong>Grau de risco:</strong>{" "}
              {empresa.grauRisco || "Não informado"}
            </p>

            <p>
              <strong>Total de trabalhadores:</strong>{" "}
              {empresa.trabalhadores || "Não informado"}
            </p>

            <p>
              <strong>Profissional de referência:</strong>{" "}
              {empresa.profissionalReferencia ||
                "Não informado"}
            </p>

            <p>
              <strong>Cargo:</strong>{" "}
              {empresa.cargoReferencia || "Não informado"}
            </p>
          </div>
        </section>

        <section className="secao-relatorio">
          <h2>2. Dados do prestador de serviço</h2>

          <p>
            <strong>Razão Social:</strong>{" "}
            {empresa.prestador || "Não informado"}
          </p>

          <p>
            <strong>CEP:</strong>{" "}
            {empresa.cepPrestador || "Não informado"}
          </p>
        </section>

        <section className="secao-relatorio">
          <h2>3. Caracterização da avaliação</h2>

          <div className="dados-relatorio">
            <p>
              <strong>Setor:</strong>{" "}
              {empresa.setor || "Não informado"}
            </p>

            <p>
              <strong>GHE:</strong>{" "}
              {empresa.ghe || "Não informado"}
            </p>

            <p>
              <strong>Função:</strong>{" "}
              {empresa.funcao || "Não informada"}
            </p>

            <p>
              <strong>Trabalhadores avaliados:</strong>{" "}
              {empresa.trabalhadoresAvaliados ||
                "Não informado"}
            </p>

            <p>
              <strong>CBO:</strong>{" "}
              {empresa.cbo || "Não informado"}
            </p>

            <p>
              <strong>Horário:</strong>{" "}
              {empresa.horario || "Não informado"}
            </p>
          </div>

          <h3>Tarefa avaliada</h3>

          <p>
            {empresa.tarefa ||
              "Nenhuma tarefa foi cadastrada."}
          </p>

          <h3>Frequência e tempo de exposição</h3>

          <p>
            {empresa.frequenciaExposicao ||
              "Não informado"}
          </p>

          <h3>Descrição da tarefa</h3>

          <p>
            {empresa.descricaoTarefa ||
              "Nenhuma descrição foi cadastrada."}
          </p>
        </section>

        <section className="secao-relatorio">
          <h2>4. Resumo dos riscos classificados</h2>

          <div className="resumo-riscos">
            <div>
              <strong>{riscosModerados}</strong>
              <span>Riscos moderados</span>
            </div>

            <div>
              <strong>{riscosSubstanciais}</strong>
              <span>Riscos substanciais</span>
            </div>

            <div>
              <strong>{riscosCriticos}</strong>
              <span>Riscos críticos</span>
            </div>
          </div>

          {checklists.length === 0 ? (
            <p>
              Nenhum item foi registrado no checklist.
            </p>
          ) : (
            <div className="tabela-container">
              <table className="tabela tabela-relatorio">
                <thead>
                  <tr>
                    <th>Grupo</th>
                    <th>Fator</th>
                    <th>Intensidade</th>
                    <th>Probabilidade</th>
                    <th>Severidade</th>
                    <th>Nível</th>
                  </tr>
                </thead>

                <tbody>
                  {checklists.map((item, indice) => (
                    <tr key={`${item.fator}-${indice}`}>
                      <td>{item.grupo || "—"}</td>
                      <td>{item.fator || "—"}</td>
                      <td>{item.intensidade || "—"}</td>
                      <td>{item.probabilidade || "—"}</td>
                      <td>{item.severidade || "—"}</td>
                      <td>{item.nivel || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="secao-relatorio">
          <h2>5. Plano de ação</h2>

          {acoes.length === 0 ? (
            <p>
              Nenhuma ação foi cadastrada no plano de ação.
            </p>
          ) : (
            <div className="tabela-container">
              <table className="tabela tabela-relatorio">
                <thead>
                  <tr>
                    <th>Risco</th>
                    <th>Medida</th>
                    <th>Responsável</th>
                    <th>Prazo</th>
                    <th>Prioridade</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {acoes.map((acao, indice) => (
                    <tr key={`${acao.risco}-${indice}`}>
                      <td>{acao.risco || "—"}</td>
                      <td>{acao.medida || "—"}</td>
                      <td>{acao.responsavel || "—"}</td>
                      <td>
                        {formatarData(acao.prazo)}
                      </td>
                      <td>{acao.prioridade || "—"}</td>
                      <td>{acao.status || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="secao-relatorio">
          <h2>6. Conclusão</h2>

          <p>
            A avaliação ergonômica preliminar foi elaborada
            com base nas informações registradas no formulário,
            no checklist de fatores de risco e no plano de ação.
          </p>

          <p>
            Os riscos identificados devem ser analisados
            considerando as características da atividade, o
            tempo de exposição, a intensidade, as medidas de
            controle existentes e as condições reais de trabalho.
          </p>

          <p>
            Recomenda-se que as ações cadastradas sejam
            acompanhadas pela organização e reavaliadas após a
            implementação das medidas preventivas e corretivas.
          </p>

          <p>
            Caso permaneçam exposições relevantes ou sejam
            identificadas queixas relacionadas ao trabalho,
            deverá ser avaliada a necessidade de uma Análise
            Ergonômica do Trabalho mais aprofundada.
          </p>
        </section>

        <section className="secao-relatorio">
          <h2>7. Observações técnicas</h2>

          <p>
            Este documento é uma prévia gerada pelo sistema
            com base nos dados inseridos pelo usuário.
          </p>

          <p>
            Antes da utilização oficial, o conteúdo deve ser
            revisado, validado e assinado pelo profissional
            legalmente responsável pela avaliação.
          </p>
        </section>

        <footer className="assinatura-relatorio">
          <div>
            ______________________________________
            <br />
            Responsável técnico
          </div>

          <div>
            ______________________________________
            <br />
            Representante da organização
          </div>
        </footer>
      </article>
    </main>
  );
}

function formatarData(data?: string) {
  if (!data) {
    return "Não definida";
  }

  const partes = data.split("-");

  if (partes.length !== 3) {
    return data;
  }

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}