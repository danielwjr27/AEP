"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // Importar useRouter para navegação

// Definindo a estrutura dos dados do formulário
interface FormData {
  // 1. Dados da organização contratante
  razaoSocialContratante: string;
  cepContratante: string;
  cnpjContratante: string;
  cnaeContratante: string;
  ramoAtividadeContratante: string;
  grauRiscoContratante: string;
  numTrabalhadoresContratante: string;
  profissionalReferencia: string;
  cargoProfissionalReferencia: string;

  // 2. Dados do prestador de serviço
  razaoSocialPrestador: string;
  cepPrestador: string;
  enderecoPrestador: string;
  cidadeUfPrestador: string;
  telefonePrestador: string;
  responsavelTecnico: string;
  registroProfissional: string;

  // 3. Setor e função avaliados
  setorAvaliado: string;
  gheAvaliado: string;
  numTrabalhadoresAvaliados: string;
  funcaoAvaliada: string;
  cboAvaliado: string;
  horarioTrabalho: string;

  // 4. Tarefa avaliada
  tarefaAvaliada: string;
  frequenciaTempoExposicao: string;
  descricaoTarefa: string;

  // 5. Caracterização da população
  quantidadeMasculina: string;
  quantidadeFeminina: string;
  faixaEtaria: string;
  tempoTrabalho: string;
  grauInstrucao: string;

  // 6. Organização e controles existentes
  pausas: string;
  rodizioTarefas: string;
  medidasControleExistentes: string;
}

export default function Home() {
  const router = useRouter(); // Inicializar o router
  const [formData, setFormData] = useState<FormData>({
    razaoSocialContratante: "",
    cepContratante: "",
    cnpjContratante: "",
    cnaeContratante: "",
    ramoAtividadeContratante: "",
    grauRiscoContratante: "",
    numTrabalhadoresContratante: "",
    profissionalReferencia: "",
    cargoProfissionalReferencia: "",

    razaoSocialPrestador: "",
    cepPrestador: "",
    enderecoPrestador: "",
    cidadeUfPrestador: "",
    telefonePrestador: "",
    responsavelTecnico: "",
    registroProfissional: "",

    setorAvaliado: "",
    gheAvaliado: "",
    numTrabalhadoresAvaliados: "",
    funcaoAvaliada: "",
    cboAvaliado: "",
    horarioTrabalho: "",

    tarefaAvaliada: "",
    frequenciaTempoExposicao: "",
    descricaoTarefa: "",

    quantidadeMasculina: "",
    quantidadeFeminina: "",
    faixaEtaria: "",
    tempoTrabalho: "",
    grauInstrucao: "",

    pausas: "",
    rodizioTarefas: "",
    medidasControleExistentes: "",
  });

  const [currentStep, setCurrentStep] = useState(1); // Estado para controlar a etapa atual
  const totalSteps = 6; // Total de etapas do formulário

  useEffect(() => {
    // Carregar dados salvos do localStorage ao montar o componente
    const savedData = localStorage.getItem("aep-form-data");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSave = () => {
    localStorage.setItem("aep-form-data", JSON.stringify(formData));
    alert("Dados salvos com sucesso!");
  };

  const handleLoadExample = () => {
    const exampleData: FormData = {
      razaoSocialContratante: "Empresa Exemplo S.A.",
      cepContratante: "12345-678",
      cnpjContratante: "00.000.000/0001-00",
      cnaeContratante: "1234-5/00",
      ramoAtividadeContratante: "Manufatura",
      grauRiscoContratante: "3",
      numTrabalhadoresContratante: "150",
      profissionalReferencia: "João Silva",
      cargoProfissionalReferencia: "Gerente de Produção",

      razaoSocialPrestador: "Consultoria Ergonômica Ltda.",
      cepPrestador: "98765-432",
      enderecoPrestador: "Rua dos Consultores, 100",
      cidadeUfPrestador: "São Paulo/SP",
      telefonePrestador: "(11) 98765-4321",
      responsavelTecnico: "Dra. Ana Costa",
      registroProfissional: "CREFITO 123456",

      setorAvaliado: "Linha de Montagem",
      gheAvaliado: "GHE-01",
      numTrabalhadoresAvaliados: "30",
      funcaoAvaliada: "Operador de Máquina",
      cboAvaliado: "7243-05",
      horarioTrabalho: "08:00 - 17:00",

      tarefaAvaliada: "Montagem de Componentes Eletrônicos",
      frequenciaTempoExposicao: "Contínua, 7h/dia",
      descricaoTarefa: "O operador realiza a montagem de pequenos componentes eletrônicos em uma bancada, utilizando ferramentas manuais e elétricas.",

      quantidadeMasculina: "20",
      quantidadeFeminina: "10",
      faixaEtaria: "25-45 anos",
      tempoTrabalho: "2-10 anos",
      grauInstrucao: "Ensino Médio Completo",

      pausas: "Duas pausas de 15 min e uma de 1h para almoço.",
      rodizioTarefas: "Sim, a cada 2 horas entre 3 postos diferentes.",
      medidasControleExistentes: "Cadeiras ergonômicas, iluminação ajustável, treinamento de postura.",
    };
    setFormData(exampleData);
    localStorage.setItem("aep-form-data", JSON.stringify(exampleData));
    alert("Dados de exemplo carregados!");
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      // Se for a última etapa, pode redirecionar para o relatório ou dashboard
      router.push("/relatorio-completo"); // Redireciona para a página completa
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>AEP Inteligente</h1>
        <h2>Avaliação Ergonômica Preliminar</h2>
        <div className="actions">
          <button onClick={handleLoadExample} className="button secondary">
            Carregar exemplo
          </button>
          <button onClick={handleSave} className="button primary">
            Salvar dados
          </button>
          <a href="/relatorio-completo" className="button secondary">
            Ver Relatório Completo
          </a>
        </div>
      </div>

      <div className="form-steps">
        {/* Etapa 1: Dados da organização contratante */}
        {currentStep === 1 && (
          <div className="step-section">
            <h2>1. Dados da organização contratante</h2>
            <label>
              Razão Social:
              <input
                type="text"
                name="razaoSocialContratante"
                value={formData.razaoSocialContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              CEP:
              <input
                type="text"
                name="cepContratante"
                value={formData.cepContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              CNPJ:
              <input
                type="text"
                name="cnpjContratante"
                value={formData.cnpjContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              CNAE:
              <input
                type="text"
                name="cnaeContratante"
                value={formData.cnaeContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              Ramo de atividade:
              <input
                type="text"
                name="ramoAtividadeContratante"
                value={formData.ramoAtividadeContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              Grau de risco:
              <input
                type="text"
                name="grauRiscoContratante"
                value={formData.grauRiscoContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              Número total de trabalhadores:
              <input
                type="text"
                name="numTrabalhadoresContratante"
                value={formData.numTrabalhadoresContratante}
                onChange={handleChange}
              />
            </label>
            <label>
              Profissional de referência:
              <input
                type="text"
                name="profissionalReferencia"
                value={formData.profissionalReferencia}
                onChange={handleChange}
              />
            </label>
            <label>
              Cargo do profissional de referência:
              <input
                type="text"
                name="cargoProfissionalReferencia"
                value={formData.cargoProfissionalReferencia}
                onChange={handleChange}
              />
            </label>
          </div>
        )}

        {/* Etapa 2: Dados do prestador de serviço */}
        {currentStep === 2 && (
          <div className="step-section">
            <h2>2. Dados do prestador de serviço</h2>
            <label>
              Razão Social do prestador:
              <input
                type="text"
                name="razaoSocialPrestador"
                value={formData.razaoSocialPrestador}
                onChange={handleChange}
              />
            </label>
            <label>
              CEP do prestador:
              <input
                type="text"
                name="cepPrestador"
                value={formData.cepPrestador}
                onChange={handleChange}
              />
            </label>
            <label>
              Endereço do prestador:
              <input
                type="text"
                name="enderecoPrestador"
                value={formData.enderecoPrestador}
                onChange={handleChange}
              />
            </label>
            <label>
              Cidade/UF:
              <input
                type="text"
                name="cidadeUfPrestador"
                value={formData.cidadeUfPrestador}
                onChange={handleChange}
              />
            </label>
            <label>
              Telefone:
              <input
                type="text"
                name="telefonePrestador"
                value={formData.telefonePrestador}
                onChange={handleChange}
              />
            </label>
            <label>
              Responsável técnico:
              <input
                type="text"
                name="responsavelTecnico"
                value={formData.responsavelTecnico}
                onChange={handleChange}
              />
            </label>
            <label>
              Registro profissional:
              <input
                type="text"
                name="registroProfissional"
                value={formData.registroProfissional}
                onChange={handleChange}
              />
            </label>
          </div>
        )}

        {/* Etapa 3: Setor e função avaliados */}
        {currentStep === 3 && (
          <div className="step-section">
            <h2>3. Setor e função avaliados</h2>
            <label>
              Setor:
              <input
                type="text"
                name="setorAvaliado"
                value={formData.setorAvaliado}
                onChange={handleChange}
              />
            </label>
            <label>
              GHE:
              <input
                type="text"
                name="gheAvaliado"
                value={formData.gheAvaliado}
                onChange={handleChange}
              />
            </label>
            <label>
              Número de trabalhadores avaliados:
              <input
                type="text"
                name="numTrabalhadoresAvaliados"
                value={formData.numTrabalhadoresAvaliados}
                onChange={handleChange}
              />
            </label>
            <label>
              Função:
              <input
                type="text"
                name="funcaoAvaliada"
                value={formData.funcaoAvaliada}
                onChange={handleChange}
              />
            </label>
            <label>
              CBO:
              <input
                type="text"
                name="cboAvaliado"
                value={formData.cboAvaliado}
                onChange={handleChange}
              />
            </label>
            <label>
              Horário de trabalho:
              <input
                type="text"
                name="horarioTrabalho"
                value={formData.horarioTrabalho}
                onChange={handleChange}
              />
            </label>
          </div>
        )}

        {/* Etapa 4: Tarefa avaliada */}
        {currentStep === 4 && (
          <div className="step-section">
            <h2>4. Tarefa avaliada</h2>
            <label>
              Tarefa:
              <input
                type="text"
                name="tarefaAvaliada"
                value={formData.tarefaAvaliada}
                onChange={handleChange}
              />
            </label>
            <label>
              Frequência e tempo de exposição:
              <textarea
                name="frequenciaTempoExposicao"
                value={formData.frequenciaTempoExposicao}
                onChange={handleChange}
                rows={3}
              ></textarea>
            </label>
            <label>
              Descrição da tarefa:
              <textarea
                name="descricaoTarefa"
                value={formData.descricaoTarefa}
                onChange={handleChange}
                rows={5}
              ></textarea>
            </label>
          </div>
        )}

        {/* Etapa 5: Caracterização da população */}
        {currentStep === 5 && (
          <div className="step-section">
            <h2>5. Caracterização da população</h2>
            <label>
              Quantidade masculina:
              <input
                type="text"
                name="quantidadeMasculina"
                value={formData.quantidadeMasculina}
                onChange={handleChange}
              />
            </label>
            <label>
              Quantidade feminina:
              <input
                type="text"
                name="quantidadeFeminina"
                value={formData.quantidadeFeminina}
                onChange={handleChange}
              />
            </label>
            <label>
              Faixa etária:
              <input
                type="text"
                name="faixaEtaria"
                value={formData.faixaEtaria}
                onChange={handleChange}
              />
            </label>
            <label>
              Tempo de trabalho:
              <input
                type="text"
                name="tempoTrabalho"
                value={formData.tempoTrabalho}
                onChange={handleChange}
              />
            </label>
            <label>
              Grau de instrução:
              <input
                type="text"
                name="grauInstrucao"
                value={formData.grauInstrucao}
                onChange={handleChange}
              />
            </label>
          </div>
        )}

        {/* Etapa 6: Organização e controles existentes */}
        {currentStep === 6 && (
          <div className="step-section">
            <h2>6. Organização e controles existentes</h2>
            <label>
              Pausas:
              <textarea
                name="pausas"
                value={formData.pausas}
                onChange={handleChange}
                rows={3}
              ></textarea>
            </label>
            <label>
              Rodízio de tarefas:
              <textarea
                name="rodizioTarefas"
                value={formData.rodizioTarefas}
                onChange={handleChange}
                rows={3}
              ></textarea>
            </label>
            <label>
              Medidas de controle existentes:
              <textarea
                name="medidasControleExistentes"
                value={formData.medidasControleExistentes}
                onChange={handleChange}
                rows={5}
              ></textarea>
            </label>
          </div>
        )}
      </div>

      <div className="navigation-buttons">
        {currentStep > 1 && (
          <button onClick={handlePreviousStep} className="button secondary">
            Etapa Anterior
          </button>
        )}
        {currentStep < totalSteps ? (
          <button onClick={handleNextStep} className="button primary">
            Próxima Etapa
          </button>
        ) : (
          <button onClick={handleNextStep} className="button primary">
            Finalizar e Ver Relatório
          </button>
        )}
      </div>

      <div className="summary">
        <h2>Resumo da avaliação</h2>
        <p>
          **Empresa:** {formData.razaoSocialContratante || "Não preenchida"}
        </p>
        <p>
          **Setor:** {formData.setorAvaliado || "Não preenchido"}
        </p>
        <p>
          **Função:** {formData.funcaoAvaliada || "Não preenchida"}
        </p>
        <p>
          **Tarefa:** {formData.tarefaAvaliada || "Não preenchida"}
        </p>
      </div>

      <style jsx>{`
        .container {
          max-width: 900px;
          margin: 40px auto;
          padding: 30px;
          background-color: #ffffff;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
          border-bottom: 2px solid #eee;
          padding-bottom: 20px;
        }
        .header h1 {
          color: #0056b3;
          margin-bottom: 5px;
          font-size: 2.5em;
        }
        .header h2 {
          color: #555;
          font-size: 1.2em;
          font-weight: normal;
        }
        .actions {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 15px;
        }
        .button {
          padding: 12px 25px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1em;
          font-weight: bold;
          transition: background-color 0.3s ease, transform 0.2s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .button.primary {
          background-color: #007bff;
          color: white;
        }
        .button.primary:hover {
          background-color: #0056b3;
          transform: translateY(-2px);
        }
        .button.secondary {
          background-color: #6c757d;
          color: white;
        }
        .button.secondary:hover {
          background-color: #5a6268;
          transform: translateY(-2px);
        }
        .form-steps {
          margin-bottom: 30px;
        }
        .step-section {
          background-color: #f9f9f9;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          padding: 25px;
          margin-bottom: 20px;
        }
        .step-section h2 {
          color: #007bff;
          margin-top: 0;
          margin-bottom: 20px;
          font-size: 1.8em;
          border-bottom: 1px solid #cfe2ff;
          padding-bottom: 10px;
        }
        label {
          display: block;
          margin-bottom: 15px;
          font-weight: bold;
          color: #444;
        }
        input[type="text"],
        textarea {
          width: calc(100% - 20px);
          padding: 12px;
          margin-top: 8px;
          border: 1px solid #ced4da;
          border-radius: 6px;
          font-size: 1em;
          box-sizing: border-box;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        input[type="text"]:focus,
        textarea:focus {
          border-color: #80bdff;
          outline: none;
          box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
        }
        textarea {
          resize: vertical;
          min-height: 80px;
        }
        .navigation-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid #eee;
        }
        .summary {
          background-color: #e9f7ef;
          border: 1px solid #d4edda;
          border-radius: 8px;
          padding: 25px;
          margin-top: 40px;
        }
        .summary h2 {
          color: #28a745;
          margin-top: 0;
          margin-bottom: 15px;
          font-size: 1.6em;
        }
        .summary p {
          margin-bottom: 8px;
          line-height: 1.6;
        }
        .summary p strong {
          color: #000;
        }
      `}</style>
    </div>
  );
}