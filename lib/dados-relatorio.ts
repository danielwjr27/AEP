export const dadosOrganizacao = {
  razaoSocial: "RR INDÚSTRIA E COMÉRCIO DE BIJOUTERIAS LTDA",
  cep: "63.047-200",
  cnpj: "05.241.779/0001-50",
  cnae: "3212-4/00 - Fabricação de bijuterias e artefatos semelhantes",
  ramoAtividade: "Fabricação de bijuterias e artefatos semelhantes",
  grauRisco: "3",
  totalTrabalhadores: 34,
  setor: "Produção",
  funcao: "Auxiliar de Produção",
  trabalhadoresExpostos: 5,
  horario: "7:00h às 11:00h - 13:00h às 17:00h",
  grupoExposicaoPgr: "5",
  tarefa: "Realizar a separação e organização de miudezas para posterior processo de limpeza.",
  frequenciaExposicao: "Diário, superior a 4 horas",
  profissionalReferencia: "Maria dos Santos",
  cargoProfissionalReferencia: "Auxiliar de Produção",
  prestador: "QUALITY ENGENHARIA E CONSULTORIA LTDA",
  responsavelTecnico: "Daniel Walker Almeida Marques Junior",
  registroProfissional: "CREA/CE 14378D",
  cidadeData: "Juazeiro do Norte / CE - Agosto de 2026",
} as const;

export const riscosRelatorio = [
  {
    grupo: "Fatores biomecânicos",
    fator: "Postura sentada prolongada, flexão cervical frequente e movimentos repetitivos de punhos e dedos.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade: "Requer controle adicional em médio prazo.",
    medidasControle: "Presentes, porém ineficazes.",
  },
  {
    grupo: "Mobiliário e equipamentos",
    fator: "Mobiliário sem regulagens compatíveis, encosto inadequado e alcances além da zona ótima.",
    probabilidade: "Alta",
    severidade: "Incômodo, insatisfação ou desconforto. Dano leve.",
    nivel: "SUBSTANCIAL",
    prioridade: "Controle adicional em curto prazo.",
    medidasControle: "Presentes, porém ineficazes.",
  },
  {
    grupo: "Fatores organizacionais",
    fator: "Monotonia, baixa variabilidade operacional e permanência prolongada na mesma tarefa.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade: "Requer controle adicional em médio prazo.",
    medidasControle: "Presentes, porém ineficazes.",
  },
  {
    grupo: "Fatores cognitivos e psicossociais",
    fator: "Exigência elevada de concentração, atenção visual e controle de qualidade.",
    probabilidade: "Alta",
    severidade: "Sem queixas",
    nivel: "MODERADO",
    prioridade: "Requer controle adicional em médio prazo.",
    medidasControle: "Presentes e eficazes.",
  },
  {
    grupo: "Fatores ambientais",
    fator: "Não foram identificados fatores de risco ambientais relevantes.",
    probabilidade: "Não aplicável",
    severidade: "Não aplicável",
    nivel: "SEM RISCO IDENTIFICADO",
    prioridade: "Manter monitoramento periódico.",
    medidasControle: "Presentes e eficazes.",
  },
] as const;

export const recomendacoesRelatorio = [
  "Adequar a altura da bancada conforme a antropometria dos trabalhadores.",
  "Disponibilizar cadeira ergonômica com regulagem de altura e apoio lombar.",
  "Adaptar ferramentas para manter os punhos em posição neutra.",
  "Reorganizar o layout para minimizar alcances.",
  "Implantar pausas ergonômicas programadas.",
  "Avaliar a implantação de rodízio funcional.",
  "Implantar treinamento ergonômico periódico.",
  "Monitorar sintomas osteomusculares no PCMSO.",
  "Realizar reavaliação ergonômica após a implementação das melhorias.",
] as const;

/* Aliases para compatibilidade com versões anteriores do relatório. */
export const dadosRelatorio = dadosOrganizacao;
export const riscos = riscosRelatorio;
export const recomendacoes = recomendacoesRelatorio;

export default {
  dadosOrganizacao,
  riscosRelatorio,
  recomendacoesRelatorio,
};
