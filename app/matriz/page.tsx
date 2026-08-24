"use client";

import { useState } from "react";

type NivelRisco =
  | "ACEITÁVEL"
  | "MODERADO"
  | "SUBSTANCIAL"
  | "CRÍTICO";

const probabilidades = [
  "CRÍTICA",
  "ALTA",
  "MODERADA",
  "BAIXA",
  "MUITO BAIXA",
] as const;

const severidades = [
  "Sem queixas",
  "Incômodo, insatisfação ou desconforto",
  "Adoecimento com necessidade de tratamento médico",
  "Incapacidade temporária prolongada ou dor crônica",
  "Incapacidade permanente",
] as const;

const matriz: Record<
  string,
  Record<string, NivelRisco>
> = {
  "CRÍTICA": {
    "Sem queixas": "SUBSTANCIAL",
    "Incômodo, insatisfação ou desconforto":
      "SUBSTANCIAL",
    "Adoecimento com necessidade de tratamento médico":
      "CRÍTICO",
    "Incapacidade temporária prolongada ou dor crônica":
      "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },

  "ALTA": {
    "Sem queixas": "MODERADO",
    "Incômodo, insatisfação ou desconforto":
      "SUBSTANCIAL",
    "Adoecimento com necessidade de tratamento médico":
      "SUBSTANCIAL",
    "Incapacidade temporária prolongada ou dor crônica":
      "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },

  "MODERADA": {
    "Sem queixas": "ACEITÁVEL",
    "Incômodo, insatisfação ou desconforto":
      "MODERADO",
    "Adoecimento com necessidade de tratamento médico":
      "SUBSTANCIAL",
    "Incapacidade temporária prolongada ou dor crônica":
      "CRÍTICO",
    "Incapacidade permanente": "CRÍTICO",
  },

  "BAIXA": {
    "Sem queixas": "ACEITÁVEL",
    "Incômodo, insatisfação ou desconforto":
      "ACEITÁVEL",
    "Adoecimento com necessidade de tratamento médico":
      "MODERADO",
    "Incapacidade temporária prolongada ou dor crônica":
      "SUBSTANCIAL",
    "Incapacidade permanente": "SUBSTANCIAL",
  },

  "MUITO BAIXA": {
    "Sem queixas": "ACEITÁVEL",
    "Incômodo, insatisfação ou desconforto":
      "ACEITÁVEL",
    "Adoecimento com necessidade de tratamento médico":
      "MODERADO",
    "Incapacidade temporária prolongada ou dor crônica":
      "MODERADO",
    "Incapacidade permanente": "MODERADO",
  },
};

function classeNivel(nivel: NivelRisco) {
  return nivel
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(" ", "-");
}

function obterCriterio(nivel: NivelRisco) {
  switch (nivel) {
    case "ACEITÁVEL":
      return {
        titulo: "Monitorar",
        texto:
          "Não requer controle adicional a princípio, mas pode haver melhoria a partir da verbalização do trabalhador.",
      };

    case "MODERADO":
      return {
        titulo: "Controle em médio prazo",
        texto:
          "Requer controle adicional, se aplicável. Em médio prazo, implantar soluções existentes ou realizar AET quando não houver solução óbvia.",
      };

    case "SUBSTANCIAL":
      return {
        titulo: "Controle em curto prazo",
        texto:
          "Requer controle adicional, se aplicável. Em curto prazo, implantar soluções existentes ou realizar AET quando não houver solução óbvia.",
      };

    case "CRÍTICO":
      return {
        titulo: "Ação imediata",
        texto:
          "Realizar AET e adotar ações imediatas.",
      };
  }
}

export default function MatrizPage() {
  const [probabilidade, setProbabilidade] =
    useState("ALTA");

  const [severidade, setSeveridade] =
    useState("Sem queixas");

  const nivel =
    matriz[probabilidade][severidade] as NivelRisco;

  const criterio = obterCriterio(nivel);

  return (
    <main className="container">
      <section className="card">
        <div className="cabecalho">
          <div>
            <h1>Matriz de Risco</h1>
            <p>
              Classificação por probabilidade e severidade
            </p>
          </div>

          <div className="acoes">
            <a
              href="/checklist"
              className="botao botao-secundario"
            >
              Checklist
            </a>

            <a
              href="/relatorio"
              className="botao botao-secundario"
            >
              Relatório
            </a>
          </div>
        </div>

        <hr />

        <h2>Classificação selecionada</h2>

        <div className="grade">
          <label className="campo">
            <span>Probabilidade</span>

            <select
              value={probabilidade}
              onChange={(evento) =>
                setProbabilidade(evento.target.value)
              }
            >
              {probabilidades.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="campo">
            <span>Severidade</span>

            <select
              value={severidade}
              onChange={(evento) =>
                setSeveridade(evento.target.value)
              }
            >
              {severidades.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div
          className={`resultado-matriz ${classeNivel(
            nivel
          )}`}
        >
          <span>Nível de risco</span>
          <strong>{nivel}</strong>
        </div>

        <div className="criterio-matriz">
          <h3>{criterio.titulo}</h3>
          <p>{criterio.texto}</p>
        </div>

        <h2>Matriz completa</h2>

        <div className="matriz-container">
          <table className="matriz-tabela">
            <thead>
              <tr>
                <th rowSpan={2}>
                  Probabilidade
                </th>

                <th colSpan={5}>
                  Severidade
                </th>
              </tr>

              <tr>
                {severidades.map((item) => (
                  <th key={item}>{item}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              {probabilidades.map((probabilidadeAtual) => (
                <tr key={probabilidadeAtual}>
                  <th>{probabilidadeAtual}</th>

                  {severidades.map((severidadeAtual) => {
                    const nivelAtual = matriz[
                      probabilidadeAtual
                    ][severidadeAtual] as NivelRisco;

                    const selecionada =
                      probabilidadeAtual === probabilidade &&
                      severidadeAtual === severidade;

                    return (
                      <td
                        key={severidadeAtual}
                        className={`${classeNivel(
                          nivelAtual
                        )} ${
                          selecionada
                            ? "celula-selecionada"
                            : ""
                        }`}
                      >
                        {nivelAtual}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Legenda</h2>

        <div className="legenda-matriz">
          <div className="aceitavel">
            <strong>ACEITÁVEL</strong>
            <span>Monitorar</span>
          </div>

          <div className="moderado">
            <strong>MODERADO</strong>
            <span>Controle em médio prazo</span>
          </div>

          <div className="substancial">
            <strong>SUBSTANCIAL</strong>
            <span>Controle em curto prazo</span>
          </div>

          <div className="critico">
            <strong>CRÍTICO</strong>
            <span>Ação imediata</span>
          </div>
        </div>

        <div className="acoes">
          <a
            href="/dashboard"
            className="botao botao-secundario"
          >
            Dashboard
          </a>

          <button
            type="button"
            className="botao botao-principal"
            onClick={() => window.print()}
          >
            Imprimir matriz
          </button>
        </div>
      </section>
    </main>
  );
}