"use client";

import { useState } from "react";

export default function Home() {
  const [empresa, setEmpresa] = useState("");
  const [cnpj, setCnpj] = useState("");
  const [setor, setSetor] = useState("");
  const [funcao, setFuncao] = useState("");

  return (
    <main className="container">
      <div className="card">
        <h1>AEP Inteligente</h1>

        <p>Avaliação Ergonômica Preliminar</p>

        <hr />

        <h2>Dados da empresa</h2>

        <label>
          Razão Social
          <input
            type="text"
            value={empresa}
            onChange={(event) => setEmpresa(event.target.value)}
            placeholder="Digite a razão social"
          />
        </label>

        <label>
          CNPJ
          <input
            type="text"
            value={cnpj}
            onChange={(event) => setCnpj(event.target.value)}
            placeholder="Digite o CNPJ"
          />
        </label>

        <h2>Dados da avaliação</h2>

        <label>
          Setor
          <input
            type="text"
            value={setor}
            onChange={(event) => setSetor(event.target.value)}
            placeholder="Digite o setor"
          />
        </label>

        <label>
          Função
          <input
            type="text"
            value={funcao}
            onChange={(event) => setFuncao(event.target.value)}
            placeholder="Digite a função"
          />
        </label>

        <div className="resumo">
          <h2>Resumo</h2>

          <p>
            <strong>Empresa:</strong>{" "}
            {empresa || "Não preenchida"}
          </p>

          <p>
            <strong>CNPJ:</strong>{" "}
            {cnpj || "Não preenchido"}
          </p>

          <p>
            <strong>Setor:</strong>{" "}
            {setor || "Não preenchido"}
          </p>

          <p>
            <strong>Função:</strong>{" "}
            {funcao || "Não preenchida"}
          </p>
        </div>
      </div>
    </main>
  );
}