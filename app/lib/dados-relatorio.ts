export const dadosOrganizacao = {
  razaoSocial:
    "RR INDÚSTRIA E COMÉRCIO DE BIJOUTERIAS LTDA",

  cep: "63.047-200",

  cnpj: "05.241.779/0001-50",

  cnae:
    "3212-4/00 - Fabricação de bijuterias e artefatos semelhantes",

  ramoAtividade:
    "Fabricação de bijuterias e artefatos semelhantes",

  grauRisco: "3",

  totalTrabalhadores: 34,

  setor: "Produção",

  trabalhadoresExpostos: 5,

  funcao: "Auxiliar de Produção",

  horario:
    "7:00h às 11:00h - 13:00h às 17:00h",

  grupoExposicaoPgr: "5",

  tarefa:
    "Realizar a separação e organização de miudezas para posterior processo de limpeza.",

  frequenciaExposicao: "Diário > 4h",

  profissionalReferencia: "Maria dos Santos",

  cargoProfissionalReferencia: "Auxiliar de Produção",

  prestador:
    "QUALITY ENGENHARIA E CONSULTORIA LTDA",

  prestadorCep: "63.040-602",

  prestadorEndereco:
    "Avenida Prefeito Ailton Gomes de Alencar, 3006, Lagoa Seca, Juazeiro do Norte/CE",

  prestadorTelefone: "(88) 9.9215-7590",

  responsavelTecnico:
    "Daniel Walker Almeida Marques Junior",

  registroProfissional: "CREA/CE 14378D",

  cidadeData: "Juazeiro do Norte / CE - Agosto de 2026",
} as const;

export const riscosRelatorio = [
  {
    grupo: "Fatores biomecânicos",
    fator:
      "Postura sentada prolongada, flexão cervical frequente, movimentos repetitivos de punhos e dedos e pinça digital.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade:
      "Requer controle adicional, se aplicável. Em médio prazo, implantar soluções existentes ou realizar AET.",
    medidasControle: "Presentes, porém ineficazes.",
    circunstancia:
      "Inspeção visual contínua de componentes pequenos, manipulação manual, separação de peças e movimentos repetitivos.",
  },

  {
    grupo: "Mobiliário e equipamentos",
    fator:
      "Mobiliário sem regulagens compatíveis, encosto inadequado e alcances além da zona ótima de trabalho.",
    probabilidade: "Alta",
    severidade:
      "Incômodo, desconforto, dor ou mal-estar sem necessidade de tratamento médico.",
    nivel: "SUBSTANCIAL",
    prioridade:
      "Controle adicional em curto prazo ou realização de AET quando não houver solução óbvia.",
    medidasControle: "Presentes, porém ineficazes.",
    circunstancia:
      "Cadeira inadequada, regulagens insuficientes e ausência de adaptações ergonômicas.",
  },

  {
    grupo: "Fatores organizacionais",
    fator:
      "Monotonia, baixa variabilidade operacional e permanência prolongada na mesma tarefa.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade:
      "Requer controle adicional, se aplicável, em médio prazo.",
    medidasControle: "Presentes, porém ineficazes.",
    circunstancia:
      "Atividade repetitiva de precisão manual, baixa variabilidade e reduzida alternância de grupos musculares.",
  },

  {
    grupo: "Fatores cognitivos e psicossociais",
    fator:
      "Exigência elevada de concentração, atenção e controle visual.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade:
      "Requer controle adicional, se aplicável, em médio prazo.",
    medidasControle: "Presentes e eficazes.",
    circunstancia:
      "Identificação e segregação de componentes pequenos, atenção sustentada e controle constante da qualidade.",
  },

  {
    grupo: "Fatores ambientais",
    fator: "Não foram identificados fatores de risco ambientais.",
    probabilidade: "Não aplicável",
    severidade: "Não aplicável",
    nivel: "SEM RISCO IDENTIFICADO",
    prioridade:
      "Manter monitoramento periódico da iluminação, climatização, reflexos e fadiga visual.",
    medidasControle: "Presentes e eficazes.",
    circunstancia:
      "Iluminação considerada adequada, climatização artificial e ausência de desconforto ambiental relevante.",
  },
] as const;

export const recomendacoesRelatorio = [
  "Adequar a altura da bancada conforme a antropometria dos trabalhadores.",
  "Disponibilizar cadeira ergonômica com regulagem de altura e apoio lombar.",
  "Adaptar ferramentas para manter os punhos em posição neutra.",
  "Reorganizar o layout para minimizar alcances.",
  "Manter os materiais dentro da zona ótima de alcance.",
  "Implantar pausas ergonômicas programadas.",
  "Implantar rodízio funcional entre tarefas compatíveis.",
  "Promover alternância de atividades, posturas e grupos musculares.",
  "Realizar avaliação antropométrica dos trabalhadores e do posto.",
  "Implantar treinamento ergonômico periódico.",
  "Monitorar sintomas osteomusculares no PCMSO.",
  "Realizar reavaliação ergonômica após a implementação das melhorias.",
] as const;