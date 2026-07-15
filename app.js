
// Fallback local data to prevent CORS fetch errors when index.html is opened directly
const FALLBACK_EQUIPMENTS = [
  {
    "ID": "EQ-01",
    "Categoria": "Elevadores",
    "Equipamento": "Elevador Torre A - Social 01",
    "Local": "Torre A",
    "Fabricante": "Schindler",
    "Modelo": "3300",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/elevador_torre_a_1.jpg"
  },
  {
    "ID": "EQ-02",
    "Categoria": "Elevadores",
    "Equipamento": "Elevador Torre A - Social 02",
    "Local": "Torre A",
    "Fabricante": "Schindler",
    "Modelo": "3300",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/elevador_torre_a_2.jpg"
  },
  {
    "ID": "EQ-03",
    "Categoria": "Elevadores",
    "Equipamento": "Elevador Torre B - Social 01",
    "Local": "Torre B",
    "Fabricante": "Schindler",
    "Modelo": "3300",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/elevador_torre_b_1.jpg"
  },
  {
    "ID": "EQ-04",
    "Categoria": "Elevadores",
    "Equipamento": "Elevador Torre B - Social 02",
    "Local": "Torre B",
    "Fabricante": "Schindler",
    "Modelo": "3300",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/elevador_torre_b_2.jpg"
  },
  {
    "ID": "EQ-05",
    "Categoria": "Bombas",
    "Equipamento": "Motobombas de Recalque de Água Potável (Torre A)",
    "Local": "Casa de Bombas (Térreo)",
    "Fabricante": "Schneider",
    "Modelo": "BC-92 S",
    "Garantia": "2 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Alta",
    "Foto": "img/bombas_recalque_a.jpg"
  },
  {
    "ID": "EQ-06",
    "Categoria": "Bombas",
    "Equipamento": "Motobombas de Recalque de Água Potável (Torre B)",
    "Local": "Casa de Bombas (Térreo)",
    "Fabricante": "Schneider",
    "Modelo": "BC-92 S",
    "Garantia": "2 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Alta",
    "Foto": "img/bombas_recalque_b.jpg"
  },
  {
    "ID": "EQ-07",
    "Categoria": "Bombas",
    "Equipamento": "Motobomba de Filtragem da Piscina",
    "Local": "Casa de Bombas da Piscina (Garagem 2)",
    "Fabricante": "Dancor",
    "Modelo": "PF-17",
    "Garantia": "1 ano",
    "Vida_util": "10 anos",
    "Criticidade": "Média",
    "Foto": "img/bomba_piscina.jpg"
  },
  {
    "ID": "EQ-08",
    "Categoria": "Piscina",
    "Equipamento": "Piscina Adulto e Infantil",
    "Local": "Área Externa (Garagem 2)",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Pastilhada",
    "Garantia": "5 anos",
    "Vida_util": "30 anos",
    "Criticidade": "Média",
    "Foto": "img/piscina.jpg"
  },
  {
    "ID": "EQ-09",
    "Categoria": "Academia",
    "Equipamento": "Espaço Fitness (Academia)",
    "Local": "Garagem 2",
    "Fabricante": "Movement",
    "Modelo": "Linha Profissional",
    "Garantia": "3 anos",
    "Vida_util": "10 anos",
    "Criticidade": "Baixa",
    "Foto": "img/academia.jpg"
  },
  {
    "ID": "EQ-10",
    "Categoria": "Coworking",
    "Equipamento": "Espaço Coworking Cyano",
    "Local": "Térreo / Garagem 1",
    "Fabricante": "Móveis Cyano",
    "Modelo": "Estações Compartilhadas",
    "Garantia": "2 anos",
    "Vida_util": "10 anos",
    "Criticidade": "Baixa",
    "Foto": "img/coworking.jpg"
  },
  {
    "ID": "EQ-11",
    "Categoria": "Espaço Gourmet",
    "Equipamento": "Salão de Festas & Espaços Gourmet (1 e 2)",
    "Local": "Garagem 2 / Áreas Comuns",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Mobiliado",
    "Garantia": "5 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Baixa",
    "Foto": "img/gourmet.jpg"
  },
  {
    "ID": "EQ-12",
    "Categoria": "Churrasqueiras",
    "Equipamento": "Churrasqueiras e Exaustão Mecânica",
    "Local": "Garagem 2 e Áreas Comuns",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Exaustão Forçada",
    "Garantia": "5 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Média",
    "Foto": "img/churrasqueira.jpg"
  },
  {
    "ID": "EQ-13",
    "Categoria": "Sistemas de Incêndio",
    "Equipamento": "Central de Alarme e Detecção de Incêndio",
    "Local": "Guarita / Todo o Condomínio",
    "Fabricante": "Intelbras",
    "Modelo": "CIC 24L",
    "Garantia": "2 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Alta",
    "Foto": "img/central_incendio.jpg"
  },
  {
    "ID": "EQ-14",
    "Categoria": "Sistemas de Incêndio",
    "Equipamento": "Rede de Hidrantes e Extintores",
    "Local": "Áreas Comuns (Halls/Garagens)",
    "Fabricante": "Bucka",
    "Modelo": "Padrão",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/hidrantes.jpg"
  },
  {
    "ID": "EQ-15",
    "Categoria": "Sistemas de Incêndio",
    "Equipamento": "Sistema de Proteção contra Descargas Atmosféricas (SPDA)",
    "Local": "Cobertura e Fachadas",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Malha Franklin",
    "Garantia": "5 anos",
    "Vida_util": "30 anos",
    "Criticidade": "Alta",
    "Foto": "img/spda.jpg"
  },
  {
    "ID": "EQ-16",
    "Categoria": "Sistemas de Incêndio",
    "Equipamento": "Pressurização de Escadas de Emergência",
    "Local": "Escadarias (Torres A e B)",
    "Fabricante": "Zeloso",
    "Modelo": "Ventilação Forçada",
    "Garantia": "2 anos",
    "Vida_util": "15 anos",
    "Criticidade": "Alta",
    "Foto": "img/pressurizacao.jpg"
  },
  {
    "ID": "EQ-17",
    "Categoria": "Portões",
    "Equipamento": "Portões Eletrônicos de Veículos e Pedestres",
    "Local": "Acesso de Veículos / Pedestres",
    "Fabricante": "PPA",
    "Modelo": "JetFlex",
    "Garantia": "1 ano",
    "Vida_util": "8 anos",
    "Criticidade": "Alta",
    "Foto": "img/portao.jpg"
  },
  {
    "ID": "EQ-18",
    "Categoria": "CFTV",
    "Equipamento": "Sistema de Monitoramento (CFTV) e Controle de Acesso",
    "Local": "Guarita / Áreas Comuns",
    "Fabricante": "Intelbras",
    "Modelo": "NVD 3116",
    "Garantia": "2 anos",
    "Vida_util": "8 anos",
    "Criticidade": "Alta",
    "Foto": "img/cftv.jpg"
  },
  {
    "ID": "EQ-19",
    "Categoria": "Interfone",
    "Equipamento": "Central de Interfonia e Comunicação",
    "Local": "Guarita / Apartamentos",
    "Fabricante": "Intelbras",
    "Modelo": "Maxcom",
    "Garantia": "2 anos",
    "Vida_util": "10 anos",
    "Criticidade": "Média",
    "Foto": "img/interfone.jpg"
  },
  {
    "ID": "EQ-20",
    "Categoria": "Reservatórios",
    "Equipamento": "Reservatórios de Água Potável & Cisternas",
    "Local": "Térreo (Cisternas) e Cobertura (Caixas)",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Concreto Armado",
    "Garantia": "5 anos",
    "Vida_util": "50 anos",
    "Criticidade": "Alta",
    "Foto": "img/reservatorios.jpg"
  },
  {
    "ID": "EQ-21",
    "Categoria": "Reservatórios",
    "Equipamento": "Reservatório de Reaproveitamento de Água Pluvial",
    "Local": "Garagem 2",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Concreto Armado",
    "Garantia": "5 anos",
    "Vida_util": "50 anos",
    "Criticidade": "Média",
    "Foto": "img/pluvial.jpg"
  },
  {
    "ID": "EQ-22",
    "Categoria": "Iluminação",
    "Equipamento": "Iluminação das Áreas Comuns & Sensores",
    "Local": "Todo o Condomínio",
    "Fabricante": "Philips / Intelbras",
    "Modelo": "LED",
    "Garantia": "2 anos",
    "Vida_util": "5 anos",
    "Criticidade": "Baixa",
    "Foto": "img/iluminacao.jpg"
  },
  {
    "ID": "EQ-23",
    "Categoria": "Playgrounds",
    "Equipamento": "Playground Infantil",
    "Local": "Área Externa (Garagem 2)",
    "Fabricante": "Brinquedos Sul",
    "Modelo": "Madeira Plástica / Ferro",
    "Garantia": "3 anos",
    "Vida_util": "8 anos",
    "Criticidade": "Média",
    "Foto": "img/playground.jpg"
  },
  {
    "ID": "EQ-24",
    "Categoria": "Jardins",
    "Equipamento": "Jardins e Paisagismo",
    "Local": "Térreo e Áreas Externas",
    "Fabricante": "Paisagismo Cyano",
    "Modelo": "Mudas Nacionais",
    "Garantia": "1 ano",
    "Vida_util": "N/A",
    "Criticidade": "Baixa",
    "Foto": "img/jardim.jpg"
  },
  {
    "ID": "EQ-25",
    "Categoria": "Infraestrutura",
    "Equipamento": "Central de Gás GLP & Prumadas",
    "Local": "Térreo (Frente do Condomínio)",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Rede Cobre",
    "Garantia": "5 anos",
    "Vida_util": "30 anos",
    "Criticidade": "Alta",
    "Foto": "img/gas.jpg"
  },
  {
    "ID": "EQ-26",
    "Categoria": "Infraestrutura",
    "Equipamento": "Fachadas e Pintura Externa",
    "Local": "Fachada das Torres",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Cerâmica / Textura",
    "Garantia": "5 anos",
    "Vida_util": "40 anos",
    "Criticidade": "Alta",
    "Foto": "img/fachada.jpg"
  },
  {
    "ID": "EQ-27",
    "Categoria": "Infraestrutura",
    "Equipamento": "Impermeabilização de Lajes e Estruturas",
    "Local": "Sacadas, Lajes e Cobertura",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Manta Asfáltica",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/impermeabilizacao.jpg"
  },
  {
    "ID": "EQ-28",
    "Categoria": "Infraestrutura",
    "Equipamento": "Coberturas e Telhados",
    "Local": "Cobertura das Torres A e B",
    "Fabricante": "Eternit",
    "Modelo": "Fibrocimento 6mm",
    "Garantia": "5 anos",
    "Vida_util": "20 anos",
    "Criticidade": "Alta",
    "Foto": "img/telhado.jpg"
  },
  {
    "ID": "EQ-29",
    "Categoria": "Infraestrutura",
    "Equipamento": "Drenagem Pluvial e Caixas de Passagem",
    "Local": "Garagens e Subsolo",
    "Fabricante": "Padrão Construtora",
    "Modelo": "Caixas PVC/Concreto",
    "Garantia": "5 anos",
    "Vida_util": "30 anos",
    "Criticidade": "Média",
    "Foto": "img/drenagem.jpg"
  }
];

const FALLBACK_MAINTENANCES = [
  {
    "ID": "M-001",
    "Equipamento": "Elevador Torre A - Social 01",
    "Categoria": "Elevadores",
    "Manutencao": "Inspeção, lubrificação, testes de funcionamento e atendimento a falhas",
    "Periodicidade": "Mensal",
    "Norma": "Mensal e anual, conforme manutenção programada do fabricante e norma aplicável.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-30",
    "Proxima_execucao": "2026-07-30",
    "Status": "Concluído",
    "Empresa": "Técnica Elevadores Ltda",
    "Valor": "1500.00",
    "Observacões": "Item de alta criticidade por segurança e mobilidade. [imobiliariainvista.com]"
  },
  {
    "ID": "M-002",
    "Equipamento": "Elevador Torre A - Social 02",
    "Categoria": "Elevadores",
    "Manutencao": "Inspeção, lubrificação, testes de funcionamento e atendimento a falhas",
    "Periodicidade": "Mensal",
    "Norma": "Mensal e anual, conforme manutenção programada do fabricante e norma aplicável.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-20",
    "Proxima_execucao": "2026-07-20",
    "Status": "Em andamento",
    "Empresa": "Técnica Elevadores Ltda",
    "Valor": "0.00",
    "Observacões": "Item de alta criticidade por segurança e mobilidade. [imobiliariainvista.com]"
  },
  {
    "ID": "M-003",
    "Equipamento": "Elevador Torre B - Social 01",
    "Categoria": "Elevadores",
    "Manutencao": "Inspeção, lubrificação, testes de funcionamento e atendimento a falhas",
    "Periodicidade": "Mensal",
    "Norma": "Mensal e anual, conforme manutenção programada do fabricante e norma aplicável.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-05",
    "Proxima_execucao": "2026-07-05",
    "Status": "Em atraso",
    "Empresa": "Técnica Elevadores Ltda",
    "Valor": "0.00",
    "Observacões": "Item de alta criticidade por segurança e mobilidade. [imobiliariainvista.com]"
  },
  {
    "ID": "M-004",
    "Equipamento": "Elevador Torre B - Social 02",
    "Categoria": "Elevadores",
    "Manutencao": "Inspeção, lubrificação, testes de funcionamento e atendimento a falhas",
    "Periodicidade": "Mensal",
    "Norma": "Mensal e anual, conforme manutenção programada do fabricante e norma aplicável.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-10",
    "Proxima_execucao": "2026-08-09",
    "Status": "Concluído",
    "Empresa": "Técnica Elevadores Ltda",
    "Valor": "1500.00",
    "Observacões": "Item de alta criticidade por segurança e mobilidade. [imobiliariainvista.com]"
  },
  {
    "ID": "M-005",
    "Equipamento": "Motobombas de Recalque de Água Potável (Torre A)",
    "Categoria": "Bombas",
    "Manutencao": "Teste de partida, pressão, ruído, vazamentos e chaveamento",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-30",
    "Proxima_execucao": "2026-07-30",
    "Status": "Concluído",
    "Empresa": "Técnica Bombas Ltda",
    "Valor": "1500.00",
    "Observacões": "Evita falta de água e falha em emergência. [repositorio-aberto.up]"
  },
  {
    "ID": "M-006",
    "Equipamento": "Motobombas de Recalque de Água Potável (Torre B)",
    "Categoria": "Bombas",
    "Manutencao": "Teste de partida, pressão, ruído, vazamentos e chaveamento",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-20",
    "Proxima_execucao": "2026-07-20",
    "Status": "Em andamento",
    "Empresa": "Técnica Bombas Ltda",
    "Valor": "0.00",
    "Observacões": "Evita falta de água e falha em emergência. [repositorio-aberto.up]"
  },
  {
    "ID": "M-007",
    "Equipamento": "Motobomba de Filtragem da Piscina",
    "Categoria": "Bombas",
    "Manutencao": "Inspeção de vazamentos, ruídos, vibrações e operação",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-10",
    "Proxima_execucao": "2026-08-09",
    "Status": "Concluído",
    "Empresa": "Zeladoria / empresa especializada",
    "Valor": "1500.00",
    "Observacões": "Evita paradas e danos em cascata."
  },
  {
    "ID": "M-008",
    "Equipamento": "Piscina Adulto e Infantil",
    "Categoria": "Piscina",
    "Manutencao": "Tratamento químico, filtragem e análise da água",
    "Periodicidade": "Diária / semanal / mensal",
    "Norma": "Diária, semanal, mensal e periódica, conforme controle químico e do sistema de filtração.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Piscineiro ou empresa especializada",
    "Valor": "1500.00",
    "Observacões": "A frequência varia conforme uso e volume de banhistas. [imobiliariainvista.com]"
  },
  {
    "ID": "M-009",
    "Equipamento": "Espaço Fitness (Academia)",
    "Categoria": "Academia",
    "Manutencao": "Inspeção de equipamentos, fixações e desgaste",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Técnica Academia Ltda",
    "Valor": "1500.00",
    "Observacões": "Evita acidentes por falha mecânica."
  },
  {
    "ID": "M-010",
    "Equipamento": "Espaço Coworking Cyano",
    "Categoria": "Coworking",
    "Manutencao": "Revisão geral, testes e limpeza preventiva",
    "Periodicidade": "Mensal / Semestral",
    "Norma": "ABNT NBR 5674",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Empresa credenciada",
    "Valor": "1500.00",
    "Observacões": "Manter a conformidade predial."
  },
  {
    "ID": "M-011",
    "Equipamento": "Salão de Festas & Espaços Gourmet (1 e 2)",
    "Categoria": "Espaço Gourmet",
    "Manutencao": "Revisão geral, testes e limpeza preventiva",
    "Periodicidade": "Mensal / Semestral",
    "Norma": "ABNT NBR 5674",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Empresa credenciada",
    "Valor": "1500.00",
    "Observacões": "Manter a conformidade predial."
  },
  {
    "ID": "M-012",
    "Equipamento": "Churrasqueiras e Exaustão Mecânica",
    "Categoria": "Churrasqueiras",
    "Manutencao": "Limpeza, dutos e verificação de funcionamento",
    "Periodicidade": "Mensal / trimestral",
    "Norma": "Mensal e trimestral.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Zeladoria / empresa especializada",
    "Valor": "1500.00",
    "Observacões": "Importante para higiene e segurança."
  },
  {
    "ID": "M-013",
    "Equipamento": "Central de Alarme e Detecção de Incêndio",
    "Categoria": "Sistemas de Incêndio",
    "Manutencao": "Teste de alarmes, detectores, botoeiras, sinalização e iluminação de emergência",
    "Periodicidade": "Mensal / semestral",
    "Norma": "Mensal e semestral, conforme o subsistema e a IT local.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-30",
    "Proxima_execucao": "2026-07-30",
    "Status": "Concluído",
    "Empresa": "Técnica Sistemas de Incêndio Ltda",
    "Valor": "1500.00",
    "Observacões": "Fundamental para conformidade e segurança coletiva. [repositorio-aberto.up]"
  },
  {
    "ID": "M-014",
    "Equipamento": "Rede de Hidrantes e Extintores",
    "Categoria": "Sistemas de Incêndio",
    "Manutencao": "Verificação de pressão, mangueiras, registros e sinalização",
    "Periodicidade": "Mensal / anual",
    "Norma": "Mensal e anual, conforme inspeção e testes do sistema.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-10",
    "Proxima_execucao": "2026-08-09",
    "Status": "Concluído",
    "Empresa": "Técnica Sistemas de Incêndio Ltda",
    "Valor": "1500.00",
    "Observacões": "Itens essenciais de combate a incêndio. [repositorio-aberto.up]"
  },
  {
    "ID": "M-015",
    "Equipamento": "Sistema de Proteção contra Descargas Atmosféricas (SPDA)",
    "Categoria": "Sistemas de Incêndio",
    "Manutencao": "Inspeção visual e medições de continuidade/aterramento",
    "Periodicidade": "Anual",
    "Norma": "Anual.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-06-05",
    "Proxima_execucao": "2026-07-05",
    "Status": "Em atraso",
    "Empresa": "Engenheiro/empresa habilitada",
    "Valor": "0.00",
    "Observacões": "Muito importante em edifícios verticais. [repositorio-aberto.up]"
  },
  {
    "ID": "M-016",
    "Equipamento": "Rede de Hidrantes e Extintores",
    "Categoria": "Sistemas de Incêndio",
    "Manutencao": "Inspeção visual, lacre, pressão, validade e recarga quando necessária",
    "Periodicidade": "Mensal / anual",
    "Norma": "Inspeção mensal; manutenção anual; ensaio hidrostático conforme prazo normativo aplicável.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-10",
    "Proxima_execucao": "2026-08-09",
    "Status": "Concluído",
    "Empresa": "Empresa certificada",
    "Valor": "1500.00",
    "Observacões": "Deve ficar sempre visível, acessível e dentro da validade. [repositorio-aberto.up]"
  },
  {
    "ID": "M-017",
    "Equipamento": "Portões Eletrônicos de Veículos e Pedestres",
    "Categoria": "Portões",
    "Manutencao": "Teste de sensores, motor, fotocélulas e trilhos",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Técnica Portões Ltda",
    "Valor": "1500.00",
    "Observacões": "Reduz risco de acidentes e travamentos."
  },
  {
    "ID": "M-018",
    "Equipamento": "Sistema de Monitoramento (CFTV) e Controle de Acesso",
    "Categoria": "CFTV",
    "Manutencao": "Teste de gravação, câmeras, nobreak e leitores",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-06-20",
    "Proxima_execucao": "2026-07-20",
    "Status": "Em andamento",
    "Empresa": "Empresa de segurança eletrônica",
    "Valor": "0.00",
    "Observacões": "Garante rastreabilidade e segurança."
  },
  {
    "ID": "M-019",
    "Equipamento": "Central de Interfonia e Comunicação",
    "Categoria": "Interfone",
    "Manutencao": "Teste de áudio, vídeo, centrais e alimentação",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Técnica Interfone Ltda",
    "Valor": "1500.00",
    "Observacões": "Essencial para portaria e comunicação interna."
  },
  {
    "ID": "M-020",
    "Equipamento": "Reservatórios de Água Potável & Cisternas",
    "Categoria": "Reservatórios",
    "Manutencao": "Limpeza e desinfecção",
    "Periodicidade": "Semestral",
    "Norma": "Semestral.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-06-05",
    "Proxima_execucao": "2026-07-05",
    "Status": "Em atraso",
    "Empresa": "Técnica Reservatórios Ltda",
    "Valor": "0.00",
    "Observacões": "Recomendado manter registro com laudo e fotos. [repositorio-aberto.up]"
  },
  {
    "ID": "M-021",
    "Equipamento": "Iluminação das Áreas Comuns & Sensores",
    "Categoria": "Iluminação",
    "Manutencao": "Troca de lâmpadas, sensores, temporizadores e fotocélulas",
    "Periodicidade": "Semanal / mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Zeladoria / manutenção",
    "Valor": "1500.00",
    "Observacões": "Mantém circulação segura e reduz consumo."
  },
  {
    "ID": "M-022",
    "Equipamento": "Playground Infantil",
    "Categoria": "Playgrounds",
    "Manutencao": "Inspeção de peças, fixação, piso e desgaste",
    "Periodicidade": "Mensal",
    "Norma": "Mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Técnica Playgrounds Ltda",
    "Valor": "1500.00",
    "Observacões": "Alta criticidade por uso infantil."
  },
  {
    "ID": "M-023",
    "Equipamento": "Jardins e Paisagismo",
    "Categoria": "Jardins",
    "Manutencao": "Poda, irrigação, adubação e controle de pragas",
    "Periodicidade": "Semanal / mensal",
    "Norma": "Semanal e mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Jardineiro",
    "Valor": "1500.00",
    "Observacões": "Melhora estética e evita pragas."
  },
  {
    "ID": "M-024",
    "Equipamento": "Jardins e Paisagismo",
    "Categoria": "Jardins",
    "Manutencao": "Dedetização, desratização e desinsetização",
    "Periodicidade": "Trimestral / semestral",
    "Norma": "Trimestral ou semestral.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Empresa licenciada",
    "Valor": "1500.00",
    "Observacões": "Pode variar conforme infestação e contrato."
  },
  {
    "ID": "M-025",
    "Equipamento": "Iluminação das Áreas Comuns & Sensores",
    "Categoria": "Iluminação",
    "Manutencao": "Fachadas, halls, garagens, pisos e ralos",
    "Periodicidade": "Diária / semanal / mensal",
    "Norma": "Diária, semanal e mensal.",
    "Obrigatoria": "Não",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Conservação / terceirizada",
    "Valor": "1500.00",
    "Observacões": "Mantém higiene e reduz desgaste."
  },
  {
    "ID": "M-026",
    "Equipamento": "Fachadas e Pintura Externa",
    "Categoria": "Infraestrutura",
    "Manutencao": "Fachadas, halls, garagens, pisos e ralos",
    "Periodicidade": "Diária / semanal / mensal",
    "Norma": "Diária, semanal e mensal.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Conservação / terceirizada",
    "Valor": "1500.00",
    "Observacões": "Mantém higiene e reduz desgaste."
  },
  {
    "ID": "M-027",
    "Equipamento": "Impermeabilização de Lajes e Estruturas",
    "Categoria": "Infraestrutura",
    "Manutencao": "Inspeção de infiltrações, fissuras e pontos críticos",
    "Periodicidade": "Semestral / anual",
    "Norma": "Semestral e anual.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Engenheiro civil / empresa especializada",
    "Valor": "1500.00",
    "Observacões": "Deve ser acompanhada por sinais de umidade."
  },
  {
    "ID": "M-028",
    "Equipamento": "Fachadas e Pintura Externa",
    "Categoria": "Infraestrutura",
    "Manutencao": "Vistoria, trincas, desprendimentos e pintura",
    "Periodicidade": "Anual",
    "Norma": "Anual.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Engenheiro civil",
    "Valor": "1500.00",
    "Observacões": "Crítica para segurança de pedestres e patrimônio."
  },
  {
    "ID": "M-029",
    "Equipamento": "Coberturas e Telhados",
    "Categoria": "Infraestrutura",
    "Manutencao": "Limpeza de calhas, rufos e inspeção de telhas",
    "Periodicidade": "Semestral / após chuvas fortes",
    "Norma": "Semestral e após eventos climáticos relevantes.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Técnica Infraestrutura Ltda",
    "Valor": "1500.00",
    "Observacões": "Evita infiltrações e danos estruturais."
  },
  {
    "ID": "M-030",
    "Equipamento": "Drenagem Pluvial e Caixas de Passagem",
    "Categoria": "Infraestrutura",
    "Manutencao": "Limpeza de grelhas, caixas e conduítes",
    "Periodicidade": "Mensal / trimestral",
    "Norma": "Mensal e trimestral.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Zeladoria / empresa especializada",
    "Valor": "1500.00",
    "Observacões": "Evita alagamento e retorno de água."
  },
  {
    "ID": "M-031",
    "Equipamento": "Central de Gás GLP & Prumadas",
    "Categoria": "Infraestrutura",
    "Manutencao": "Teste de estanqueidade, reguladores e ventilação",
    "Periodicidade": "Anual ou conforme contrato",
    "Norma": "Anual.",
    "Obrigatoria": "Sim",
    "Última_execucao": "2026-07-03",
    "Proxima_execucao": "2026-08-02",
    "Status": "Concluído",
    "Empresa": "Empresa habilitada",
    "Valor": "1500.00",
    "Observacões": "Segurança máxima por risco de explosão."
  }
];

const FALLBACK_DOCUMENTS = [
  {
    "ID": "D-01",
    "Categoria": "Laudos",
    "Equipamento": "Central de Gás GLP & Prumadas",
    "Documento": "Laudo de Estanqueidade da Rede de Gás",
    "Data": "2026-05-10",
    "Validade": "2027-05-10",
    "Arquivo_PDF": "docs/laudo_estanqueidade_gas.pdf"
  },
  {
    "ID": "D-02",
    "Categoria": "ART",
    "Equipamento": "Sistema de Proteção contra Descargas Atmosféricas (SPDA)",
    "Documento": "ART de Inspeção Anual do SPDA",
    "Data": "2026-06-15",
    "Validade": "2027-06-15",
    "Arquivo_PDF": "docs/art_spda.pdf"
  },
  {
    "ID": "D-03",
    "Categoria": "Certificados",
    "Equipamento": "Reservatórios de Água Potável & Cisternas",
    "Documento": "Certificado de Limpeza e Potabilidade de Água",
    "Data": "2026-04-20",
    "Validade": "2026-10-20",
    "Arquivo_PDF": "docs/limpeza_caixas_agua.pdf"
  },
  {
    "ID": "D-04",
    "Categoria": "Licenças",
    "Equipamento": "Elevador Torre A - Social 01",
    "Documento": "Relatório de Inspeção Anual (RIA) Elevadores",
    "Data": "2026-03-01",
    "Validade": "2027-03-01",
    "Arquivo_PDF": "docs/ria_elevador_a.pdf"
  },
  {
    "ID": "D-05",
    "Categoria": "Garantias",
    "Equipamento": "Espaço Fitness (Academia)",
    "Documento": "Termo de Garantia dos Equipamentos Movement",
    "Data": "2023-04-15",
    "Validade": "2026-04-15",
    "Arquivo_PDF": "docs/garantia_academia.pdf"
  },
  {
    "ID": "D-06",
    "Categoria": "Notas fiscais",
    "Equipamento": "Portões Eletrônicos de Veículos e Pedestres",
    "Documento": "Nota Fiscal de Aquisição e Instalação de Motores PPA",
    "Data": "2025-10-05",
    "Validade": "N/A",
    "Arquivo_PDF": "docs/nf_motores_portao.pdf"
  },
  {
    "ID": "D-07",
    "Categoria": "Manuais",
    "Equipamento": "Piscina Adulto e Infantil",
    "Documento": "Manual de Operação dos Filtros e Bombas Dancor",
    "Data": "2023-04-15",
    "Validade": "N/A",
    "Arquivo_PDF": "docs/manual_filtro_piscina.pdf"
  },
  {
    "ID": "D-08",
    "Categoria": "Projetos",
    "Equipamento": "Sistema de Proteção contra Descargas Atmosféricas (SPDA)",
    "Documento": "Projeto As-Built do SPDA",
    "Data": "2023-04-15",
    "Validade": "N/A",
    "Arquivo_PDF": "docs/projeto_spda_asbuilt.pdf"
  },
  {
    "ID": "D-09",
    "Categoria": "Laudos",
    "Equipamento": "Fachadas e Pintura Externa",
    "Documento": "Laudo Técnico de Vistoria de Fachada",
    "Data": "2026-01-10",
    "Validade": "2029-01-10",
    "Arquivo_PDF": "docs/laudo_fachada.pdf"
  },
  {
    "ID": "D-10",
    "Categoria": "TRT",
    "Equipamento": "Central de Gás GLP & Prumadas",
    "Documento": "TRT do Responsável Técnico de Inspeção de Gás",
    "Data": "2026-05-10",
    "Validade": "2027-05-10",
    "Arquivo_PDF": "docs/trt_gas.pdf"
  }
];

const FALLBACK_DASHBOARD = [
  {
    "Indicador": "Nome do Condomínio",
    "Valor": "Cyano Smart Residence"
  },
  {
    "Indicador": "Endereço",
    "Valor": "Rua João Theodoro da Silva, Roçado – São José/SC"
  },
  {
    "Indicador": "Responsável Técnico",
    "Valor": "Luciano Folador (Síndico Profissional)"
  },
  {
    "Indicador": "Última Atualização",
    "Valor": "2026-07-15"
  },
  {
    "Indicador": "Total de Blocos",
    "Valor": "2 Torres (A e B)"
  },
  {
    "Indicador": "Número de Apartamentos",
    "Valor": "264 unidades"
  },
  {
    "Indicador": "Meta de Saúde Condominial",
    "Valor": "95%"
  },
  {
    "Indicador": "Telefone de Emergência",
    "Valor": "(48) 3380-1929"
  }
];

// Global State
let gEquipments = [];
let gMaintenances = [];
let gDocuments = [];
let gDashboardInfo = {};

// Budget State (Monthly values, to be mapped from Estimativa BC.xlsx)
let gBudgetMonthly = {
    'Elevadores': 6100,
    'Bombas': 500,
    'Piscina': 1200,
    'Incêndio': 1000,
    'Áreas comuns': 37250
};

// Current selected budget period: 'monthly' or 'annual'
let gBudgetPeriod = 'monthly';

// Active Calendar Month & Year (Initial: July 2026)
let currentCalendarDate = new Date(2026, 6, 15); // Month is 0-indexed (6 is July)

// Chart Instances
let costsChartInstance = null;
let executionChartInstance = null;

// ==========================================================
// Authentication System
// ==========================================================
window.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    lucide.createIcons();
});

function checkAuthentication() {
    const isAuth = sessionStorage.getItem('cyano_auth');
    const lockScreen = document.getElementById('lock-screen');
    if (isAuth === 'true') {
        lockScreen.classList.add('unlocked');
        initDashboard();
    } else {
        lockScreen.classList.remove('unlocked');
    }
}

function validatePassword(event) {
    event.preventDefault();
    const passwordInput = document.getElementById('lock-password-input');
    const errorMsg = document.getElementById('lock-error-msg');
    
    if (passwordInput.value === 'Cyano2026') {
        sessionStorage.setItem('cyano_auth', 'true');
        document.getElementById('lock-screen').classList.add('unlocked');
        errorMsg.style.display = 'none';
        initDashboard();
    } else {
        errorMsg.style.display = 'flex';
        passwordInput.classList.add('shake');
        passwordInput.value = '';
        setTimeout(() => {
            passwordInput.classList.remove('shake');
        }, 500);
    }
}

function lockPortal() {
    sessionStorage.removeItem('cyano_auth');
    const lockScreen = document.getElementById('lock-screen');
    lockScreen.classList.remove('unlocked');
    document.getElementById('lock-password-input').value = '';
    document.getElementById('lock-error-msg').style.display = 'none';
}

// ==========================================================
// Page Switching Logic (SPA)
// ==========================================================
function switchPage(pageId) {
    // Hide all views
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Deactivate menu links
    document.querySelectorAll('.menu-item-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show active page & highlight menu
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Find matching link
    const activeLink = Array.from(document.querySelectorAll('.menu-item-link')).find(link => {
        const onClickAttr = link.getAttribute('onclick');
        return onClickAttr && onClickAttr.includes(`'${pageId}'`);
    });
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // Update Navbar Title
    const navTitle = document.getElementById('navbar-page-title');
    const navSubtitle = document.getElementById('navbar-page-subtitle');
    
    const titles = {
        'dashboard': { t: 'Dashboard Geral', s: 'Painel de Transparência das Manutenções' },
        'calendar': { t: 'Calendário Mensal', s: 'Cronograma visual das manutenções prediais' },
        'equipments': { t: 'Equipamentos e Ativos', s: 'Inventário completo e especificações dos ativos' },
        'documents': { t: 'Documentos Técnicos', s: 'Biblioteca de laudos, ARTs, licenças e manuais' }
    };
    
    if (titles[pageId]) {
        navTitle.textContent = titles[pageId].t;
        navSubtitle.textContent = titles[pageId].s;
    }
    
    // If screen is small, auto-close sidebar on navigate
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
    
    // Re-render calendars or charts if needed
    if (pageId === 'calendar') {
        renderCalendar();
    } else if (pageId === 'dashboard') {
        setTimeout(() => {
            renderCharts();
        }, 100);
    }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

// ==========================================================
// Theme Toggle (Light / Dark Mode)
// ==========================================================
function toggleTheme() {
    const html = document.documentElement;
    const themeIcon = document.getElementById('theme-icon');
    const currentTheme = html.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        html.setAttribute('data-theme', 'light');
        themeIcon.setAttribute('data-lucide', 'moon');
    } else {
        html.setAttribute('data-theme', 'dark');
        themeIcon.setAttribute('data-lucide', 'sun');
    }
    lucide.createIcons();
    
    // Re-draw charts to fit theme colours
    if (costsChartInstance || executionChartInstance) {
        renderCharts();
    }
}

// ==========================================================
// Data Initialization & Parsing
// ==========================================================
function initDashboard() {
    // Fetch Excel Files in Parallel
    Promise.all([
        fetch('Manutencoes.xlsx').then(res => {
            if (!res.ok) throw new Error("Falha ao abrir Manutencoes.xlsx");
            return res.arrayBuffer();
        }),
        fetch('Estimativa BC.xlsx').then(res => {
            if (!res.ok) throw new Error("Falha ao abrir Estimativa BC.xlsx");
            return res.arrayBuffer();
        })
    ])
    .then(([manutData, budgetData]) => {
        // Parse Manutencoes.xlsx
        const wbManut = XLSX.read(new Uint8Array(manutData), { type: 'array', cellDates: true });
        
        if (wbManut.Sheets['Equipamentos']) {
            gEquipments = XLSX.utils.sheet_to_json(wbManut.Sheets['Equipamentos']);
        }
        if (wbManut.Sheets['Manutenções']) {
            gMaintenances = XLSX.utils.sheet_to_json(wbManut.Sheets['Manutenções']);
        }
        if (wbManut.Sheets['Documentos']) {
            gDocuments = XLSX.utils.sheet_to_json(wbManut.Sheets['Documentos']);
        }
        if (wbManut.Sheets['Dashboard']) {
            const dashList = XLSX.utils.sheet_to_json(wbManut.Sheets['Dashboard']);
            gDashboardInfo = {};
            dashList.forEach(item => {
                gDashboardInfo[item.Indicador] = item.Valor;
            });
        }
        
        // Parse Estimativa BC.xlsx
        const wbBudget = XLSX.read(new Uint8Array(budgetData), { type: 'array' });
        const budgetSheetName = wbBudget.SheetNames[0];
        const rawBudget = XLSX.utils.sheet_to_json(wbBudget.Sheets[budgetSheetName]);
        processBudgetFile(rawBudget);
        
        // Process and render
        processAndCalculateKPIs();
        renderViews();
    })
    .catch(err => {
        console.warn("Aviso: Carregando dados integrados de segurança devido a CORS local. Detalhe:", err);
        loadFallbacks();
    });
}

function processBudgetFile(rawBudget) {
    const budgetTemp = {
        'Elevadores': 0,
        'Bombas': 0,
        'Piscina': 0,
        'Incêndio': 0,
        'Áreas comuns': 0
    };
    
    rawBudget.forEach(row => {
        const desc = (row['Despesa mensal estimada'] || '').toLowerCase().trim();
        const val = parseFloat(row['Valor mensal'] || 0);
        
        if (desc.includes('elevador')) {
            budgetTemp['Elevadores'] += val;
        } else if (desc.includes('bomba') || desc.includes('recalque') || desc.includes('portão') || desc.includes('pressuriz')) {
            budgetTemp['Bombas'] += val;
        } else if (desc.includes('piscina')) {
            budgetTemp['Piscina'] += val;
        } else if (desc.includes('incêndio') || desc.includes('alarme') || desc.includes('extintor') || desc.includes('spda')) {
            budgetTemp['Incêndio'] += val;
        } else if (
            desc.includes('ete') || desc.includes('caixa') || desc.includes('hidrossanit') ||
            desc.includes('jardin') || desc.includes('horta') || desc.includes('paisagis') ||
            desc.includes('dedetiz') || desc.includes('reservat') || desc.includes('coleta') ||
            desc.includes('lâmpada') || desc.includes('reparo') || desc.includes('ferramenta') ||
            desc.includes('fundo de reserva') || desc.includes('utensil') || desc.includes('decora') ||
            desc.includes('cftv') || desc.includes('monitor')
        ) {
            budgetTemp['Áreas comuns'] += val;
        }
    });
    
    // Only update if we successfully read some values
    const totalRead = Object.values(budgetTemp).reduce((a, b) => a + b, 0);
    if (totalRead > 0) {
        gBudgetMonthly = budgetTemp;
    }
}

function loadFallbacks() {
    gEquipments = FALLBACK_EQUIPMENTS;
    gMaintenances = FALLBACK_MAINTENANCES;
    gDocuments = FALLBACK_DOCUMENTS;
    gDashboardInfo = {};
    FALLBACK_DASHBOARD.forEach(item => {
        gDashboardInfo[item.Indicador] = item.Valor;
    });
    
    gBudgetMonthly = {
        'Elevadores': 6100,
        'Bombas': 500,
        'Piscina': 1200,
        'Incêndio': 1000,
        'Áreas comuns': 37250
    };
    
    const navSubtitle = document.getElementById('navbar-page-subtitle');
    if (navSubtitle && !navSubtitle.innerHTML.includes("Estática")) {
        navSubtitle.innerHTML += ' <span style="background-color: var(--color-warning-light); color: var(--color-warning); font-size: 0.7rem; padding: 0.15rem 0.4rem; border-radius: 4px; font-weight: 700; margin-left: 0.5rem; border: 1px solid rgba(245,158,11,0.2);">Visualização Estática (Offline)</span>';
    }
    
    processAndCalculateKPIs();
    renderViews();
}

// Format Date Utility
function formatDateStr(dateVal) {
    if (!dateVal) return '-';
    if (typeof dateVal === 'string') return dateVal;
    
    // Check if it is a Date object
    if (dateVal instanceof Date) {
        const day = String(dateVal.getDate()).padStart(2, '0');
        const month = String(dateVal.getMonth() + 1).padStart(2, '0');
        const year = dateVal.getFullYear();
        return `${year}-${month}-${day}`; // ISO format for parsing
    }
    return dateVal;
}

function formatDateBR(dateStr) {
    if (!dateStr || dateStr === '-') return '-';
    // If it's already in BR format
    if (dateStr.includes('/')) return dateStr;
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
}

// Format Currency
function formatCurrency(value) {
    const num = parseFloat(value);
    if (isNaN(num)) return 'R$ 0,00';
    return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ==========================================================
// Calculations and KPIs Processors
// ==========================================================
let condoHealth = 95; // Default fallback
let completedCount = 0;
let progressCount = 0;
let overdueCount = 0;
let totalInvestment = 0;

function processAndCalculateKPIs() {
    // Reset counters
    completedCount = 0;
    progressCount = 0;
    overdueCount = 0;
    totalInvestment = 0;
    
    // Map actual completed expenditures per mapped category
    const spentByCategory = {
        'Elevadores': 0,
        'Bombas': 0,
        'Piscina': 0,
        'Incêndio': 0,
        'Áreas comuns': 0
    };
    
    gMaintenances.forEach(m => {
        const val = parseFloat(m.Valor || 0);
        const status = (m.Status || 'Concluído').trim();
        
        let mappedCat = 'Áreas comuns';
        const cat = m.Categoria || '';
        if (cat === 'Elevadores') {
            mappedCat = 'Elevadores';
        } else if (cat === 'Bombas' || cat === 'Portões') {
            mappedCat = 'Bombas';
        } else if (cat === 'Piscina') {
            mappedCat = 'Piscina';
        } else if (cat === 'Sistemas de Incêndio' || cat === 'Incêndio') {
            mappedCat = 'Incêndio';
        }
        
        if (status === 'Concluído') {
            completedCount++;
            spentByCategory[mappedCat] += val;
            totalInvestment += val;
        } else if (status === 'Em andamento') {
            progressCount++;
        } else if (status === 'Em atraso') {
            overdueCount++;
        }
    });
    
    const previstasCount = gMaintenances.length;
    const pendentesCount = progressCount + overdueCount;
    const pctExecucao = previstasCount > 0 ? ((completedCount / previstasCount) * 100).toFixed(1) : '0.0';
    
    // Calculate total budget based on the multiplier (Mensal vs Anual)
    const multiplier = (gBudgetPeriod === 'annual') ? 12 : 1;
    let totalBudget = 0;
    for (const cat in gBudgetMonthly) {
        totalBudget += gBudgetMonthly[cat] * multiplier;
    }
    
    const budgetSaldo = totalBudget - totalInvestment;
    const pctBudgetUtilized = totalBudget > 0 ? ((totalInvestment / totalBudget) * 100).toFixed(1) : '0.0';
    
    // Update Dashboard DOM elements
    document.getElementById('kpi-previstas').textContent = previstasCount;
    document.getElementById('kpi-executadas').textContent = completedCount;
    document.getElementById('kpi-pendentes').textContent = pendentesCount;
    document.getElementById('kpi-pct-execucao').textContent = `${pctExecucao}%`;
    
    document.getElementById('kpi-orc-previsto').textContent = formatCurrency(totalBudget);
    document.getElementById('kpi-orc-previsto-label').textContent = gBudgetPeriod === 'annual' ? 'Orçamento Anual' : 'Orçamento Mensal';
    document.getElementById('kpi-orc-realizado').textContent = formatCurrency(totalInvestment);
    document.getElementById('kpi-orc-saldo').textContent = formatCurrency(budgetSaldo);
    document.getElementById('kpi-orc-utilizado').textContent = `${pctBudgetUtilized}%`;
    
    const updateDate = gDashboardInfo['Última Atualização'] || '2026-07-15';
    document.getElementById('dash-update-date').textContent = formatDateBR(formatDateStr(updateDate));
    
    // Calculate Weighted Health Index based on equipment criticality
    let totalScore = 0;
    let maxPossibleScore = 0;
    
    // Map equipment compliance status
    const eqStatusMap = {};
    gEquipments.forEach(eq => {
        eqStatusMap[eq.Equipamento] = {
            conformant: true,
            criticality: eq.Criticidade || 'Média'
        };
    });
    
    gMaintenances.forEach(m => {
        if (m.Status === 'Em atraso' && eqStatusMap[m.Equipamento]) {
            eqStatusMap[m.Equipamento].conformant = false;
        }
    });
    
    gEquipments.forEach(eq => {
        const crit = eq.Criticidade || 'Média';
        let weight = 2;
        if (crit === 'Alta') weight = 3;
        if (crit === 'Baixa') weight = 1;
        
        maxPossibleScore += weight;
        
        const eqStatus = eqStatusMap[eq.Equipamento];
        if (eqStatus && eqStatus.conformant) {
            totalScore += weight;
        }
    });
    
    condoHealth = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 100;
    document.getElementById('sidebar-health-val').textContent = `${condoHealth}%`;
}

function setBudgetPeriod(period) {
    gBudgetPeriod = period;
    
    const btnMensal = document.getElementById('btn-budget-mensal');
    const btnAnual = document.getElementById('btn-budget-anual');
    
    if (period === 'monthly') {
        btnMensal.classList.add('active');
        btnAnual.classList.remove('active');
    } else {
        btnAnual.classList.add('active');
        btnMensal.classList.remove('active');
    }
    
    processAndCalculateKPIs();
    renderViews();
}

// ==========================================================
// Views Renderers
// ==========================================================
function renderViews() {
    renderAlerts();
    renderTimeline();
    renderEquipments();
    renderMaintenances();
    renderDocuments();
    renderBudgetForecastTable();
    renderCharts();
    populateFilters();
}

// Populates filter dropdowns dynamically based on parsed data categories
function populateFilters() {
    const categories = [...new Set(gEquipments.map(eq => eq.Categoria))].sort();
    const manutCatSelect = document.getElementById('manut-filter-category');
    
    if (manutCatSelect) {
        manutCatSelect.innerHTML = '<option value="">Todas as Categorias</option>';
        categories.forEach(cat => {
            manutCatSelect.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
    }
    
    const equipCatSelect = document.getElementById('equip-filter-category');
    if (equipCatSelect) {
        equipCatSelect.innerHTML = '<option value="">Todas as Categorias</option>';
        categories.forEach(cat => {
            equipCatSelect.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
    }
}

// 1. Dashboard Alerts Panel (EXCLUSIVELY filter 3 rules)
function renderAlerts() {
    const alertsContainer = document.getElementById('dash-alerts-list');
    if (!alertsContainer) return;
    alertsContainer.innerHTML = '';
    
    const today = new Date(2026, 6, 15); // Context July 15, 2026
    const limit30Days = new Date(2026, 6, 15);
    limit30Days.setDate(limit30Days.getDate() + 30); // August 14, 2026
    
    const overdueAlerts = [];
    const upcoming30DaysAlerts = [];
    const budgetExceededAlerts = [];
    
    // Check Overdue and Upcoming tasks
    gMaintenances.forEach(m => {
        const status = (m.Status || '').trim();
        const nextStr = formatDateStr(m.Próxima_execução || m.Próxima_execucao);
        
        if (status === 'Em atraso') {
            overdueAlerts.push(m);
        } else if (status !== 'Concluído' && nextStr && nextStr !== '-') {
            const nextDate = new Date(nextStr);
            if (nextDate >= today && nextDate <= limit30Days) {
                upcoming30DaysAlerts.push(m);
            }
        }
    });
    
    // Check Budget Exceeded categories
    const spentByCategory = {
        'Elevadores': 0,
        'Bombas': 0,
        'Piscina': 0,
        'Incêndio': 0,
        'Áreas comuns': 0
    };
    
    gMaintenances.forEach(m => {
        const val = parseFloat(m.Valor || 0);
        const status = (m.Status || '').trim();
        
        let mappedCat = 'Áreas comuns';
        const cat = m.Categoria || '';
        if (cat === 'Elevadores') mappedCat = 'Elevadores';
        else if (cat === 'Bombas' || cat === 'Portões') mappedCat = 'Bombas';
        else if (cat === 'Piscina') mappedCat = 'Piscina';
        else if (cat === 'Sistemas de Incêndio' || cat === 'Incêndio') mappedCat = 'Incêndio';
        
        if (status === 'Concluído') {
            spentByCategory[mappedCat] += val;
        }
    });
    
    const multiplier = (gBudgetPeriod === 'annual') ? 12 : 1;
    for (const cat in gBudgetMonthly) {
        const budgetVal = gBudgetMonthly[cat] * multiplier;
        const spentVal = spentByCategory[cat];
        if (spentVal > budgetVal) {
            budgetExceededAlerts.push({
                category: cat,
                budget: budgetVal,
                spent: spentVal,
                over: spentVal - budgetVal
            });
        }
    }
    
    let html = '';
    
    // 1. Render Overdue alerts
    if (overdueAlerts.length > 0) {
        html += `
            <div class="alert-group-section">
                <div class="alert-group-title text-danger">
                    <i data-lucide="alert-octagon" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;"></i>
                    <span>Itens em Atraso (${overdueAlerts.length})</span>
                </div>
                <div class="alert-group-items">
        `;
        overdueAlerts.forEach(task => {
            html += `
                <div class="alert-item danger">
                    <i data-lucide="alert-triangle" class="alert-icon"></i>
                    <div class="alert-content">
                        <div class="alert-title">${task.Equipamento}</div>
                        <div class="alert-desc">${task.Manutenção || task.Manutencao}</div>
                        <div class="alert-time">Vencido em: ${formatDateBR(formatDateStr(task.Próxima_execução || task.Próxima_execucao))} | Norma: ${task.Norma || '-'}</div>
                    </div>
                </div>
            `;
        });
        html += `</div></div>`;
    }
    
    // 2. Render Upcoming 30 days alerts
    if (upcoming30DaysAlerts.length > 0) {
        html += `
            <div class="alert-group-section">
                <div class="alert-group-title text-warning">
                    <i data-lucide="calendar" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;"></i>
                    <span>Próximas Manutenções (Próximos 30 dias) (${upcoming30DaysAlerts.length})</span>
                </div>
                <div class="alert-group-items">
        `;
        upcoming30DaysAlerts.forEach(task => {
            html += `
                <div class="alert-item warning">
                    <i data-lucide="clock" class="alert-icon"></i>
                    <div class="alert-content">
                        <div class="alert-title">${task.Equipamento}</div>
                        <div class="alert-desc">${task.Manutenção || task.Manutencao}</div>
                        <div class="alert-time">Previsão: ${formatDateBR(formatDateStr(task.Próxima_execução || task.Próxima_execucao))} | Periodicidade: ${task.Periodicidade}</div>
                    </div>
                </div>
            `;
        });
        html += `</div></div>`;
    }
    
    // 3. Render Over Budget alerts
    if (budgetExceededAlerts.length > 0) {
        html += `
            <div class="alert-group-section">
                <div class="alert-group-title text-orange">
                    <i data-lucide="trending-up" style="width:16px;height:16px;vertical-align:middle;margin-right:4px;"></i>
                    <span>Orçamento Excedido por Categoria (${budgetExceededAlerts.length})</span>
                </div>
                <div class="alert-group-items">
        `;
        budgetExceededAlerts.forEach(alert => {
            html += `
                <div class="alert-item budget-danger">
                    <i data-lucide="alert-circle" class="alert-icon"></i>
                    <div class="alert-content">
                        <div class="alert-title">Categoria: ${alert.category}</div>
                        <div class="alert-desc">Gasto excedeu o limite do período em <strong>${formatCurrency(alert.over)}</strong>.</div>
                        <div class="alert-time">Orçamento: ${formatCurrency(alert.budget)} | Realizado: ${formatCurrency(alert.spent)}</div>
                    </div>
                </div>
            `;
        });
        html += `</div></div>`;
    }
    
    if (overdueAlerts.length === 0 && upcoming30DaysAlerts.length === 0 && budgetExceededAlerts.length === 0) {
        html = `
            <div class="alert-item info-success" style="background-color: var(--color-success-light); border-color: rgba(16, 185, 129, 0.15); color: var(--color-success); padding: 1.5rem; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; width: 100%;">
                <i data-lucide="shield-check" style="width: 32px; height: 32px;"></i>
                <div style="font-weight: 700; font-size: 1rem;">Tudo Operando Dentro da Conformidade</div>
                <div style="font-size: 0.825rem; color: var(--color-text-main);">Nenhuma manutenção em atraso, nenhum vencimento nos próximos 30 dias e todos os custos encontram-se dentro do orçamento planejado.</div>
            </div>
        `;
    }
    
    alertsContainer.innerHTML = html;
    lucide.createIcons();
}

// 2. Chronological Timeline (Cronograma)
function renderTimeline() {
    const timelineContainer = document.getElementById('dash-timeline');
    if (!timelineContainer) return;
    timelineContainer.innerHTML = '';
    
    // Sort all tasks chronologically based on execution or scheduling
    const sortedTasks = gMaintenances.map(m => {
        const isConcluded = m.Status === 'Concluído';
        const dateStr = formatDateStr(isConcluded ? (m.Última_execução || m.Ultima_execucao) : (m.Próxima_execução || m.Próxima_execucao));
        return {
            ...m,
            activeDateStr: dateStr,
            activeDate: dateStr ? new Date(dateStr) : new Date(2026, 6, 15)
        };
    }).sort((a, b) => a.activeDate - b.activeDate);
        
    if (sortedTasks.length === 0) {
        timelineContainer.innerHTML = '<p style="font-size:0.875rem; color:var(--color-text-muted);">Nenhuma manutenção registrada.</p>';
        return;
    }
    
    sortedTasks.forEach(task => {
        let dotClass = 'success';
        if (task.Status === 'Em atraso') dotClass = 'danger';
        else if (task.Status === 'Em andamento') dotClass = 'warning';
        
        timelineContainer.innerHTML += `
            <div class="timeline-item">
                <div class="timeline-dot ${dotClass}"></div>
                <div class="timeline-content">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.25rem;">
                        <span class="timeline-date">${formatDateBR(task.activeDateStr)}</span>
                        <span class="badge ${task.Status === 'Concluído' ? 'badge-success' : (task.Status === 'Em atraso' ? 'badge-danger' : 'badge-warning')} badge-dot">${task.Status}</span>
                    </div>
                    <div class="timeline-title" style="font-weight:700; color:var(--color-text-title); cursor:pointer;" onclick="openEquipmentDrawer('${task.Equipamento}')">${task.Equipamento}</div>
                    <div class="timeline-desc" style="font-size:0.825rem; color:var(--color-text-main);">${task.Manutenção || task.Manutencao}</div>
                    <div class="timeline-desc" style="font-size:0.775rem; color:var(--color-text-muted); margin-top:0.2rem;"><strong>Empresa:</strong> ${task.Empresa || '-'} | <strong>Periodicidade:</strong> ${task.Periodicidade}</div>
                </div>
            </div>
        `;
    });
}

// 3. Equipments Grid
function renderEquipments(filterText = '', filterCat = '', filterCrit = '') {
    const container = document.getElementById('equipments-list-grid');
    if (!container) return;
    container.innerHTML = '';
    
    let filtered = gEquipments;
    
    if (filterText) {
        const query = filterText.toLowerCase();
        filtered = filtered.filter(eq => 
            eq.Equipamento.toLowerCase().includes(query) || 
            (eq.Local || '').toLowerCase().includes(query) ||
            (eq.Fabricante || '').toLowerCase().includes(query)
        );
    }
    
    if (filterCat) {
        filtered = filtered.filter(eq => eq.Categoria === filterCat);
    }
    
    if (filterCrit) {
        filtered = filtered.filter(eq => eq.Criticidade === filterCrit);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--color-text-muted);">Nenhum equipamento correspondente encontrado.</div>';
        return;
    }
    
    filtered.forEach(eq => {
        let badgeClass = 'badge-success';
        if (eq.Criticidade === 'Alta') badgeClass = 'badge-danger';
        else if (eq.Criticidade === 'Média') badgeClass = 'badge-warning';
        
        const hasOverdue = gMaintenances.some(m => m.Equipamento === eq.Equipamento && m.Status === 'Em atraso');
        const statusBadge = hasOverdue 
            ? `<span class="badge badge-danger badge-dot" style="margin-left: 0.5rem;">Atenção</span>` 
            : `<span class="badge badge-success badge-dot" style="margin-left: 0.5rem;">Ok</span>`;
            
        const photoPath = eq.Foto || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80';
        
        container.innerHTML += `
            <div class="equipment-card" onclick="openEquipmentDrawer('${eq.Equipamento}')">
                <div class="equipment-card-img">
                    <img src="${photoPath}" alt="${eq.Equipamento}" onerror="this.src='https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80'">
                    <span class="equipment-card-badge badge ${badgeClass}">${eq.Criticidade}</span>
                </div>
                <div class="equipment-card-content">
                    <span class="equipment-card-cat">${eq.Categoria}</span>
                    <span class="equipment-card-title">${eq.Equipamento}</span>
                    
                    <div class="equipment-card-meta">
                        <div class="equipment-card-meta-item">
                            <span>Local:</span>
                            <span>${eq.Local || 'Área Comum'}</span>
                        </div>
                        <div class="equipment-card-meta-item">
                            <span>Status:</span>
                            <span>${statusBadge}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

function filterEquipments() {
    const text = document.getElementById('equip-search-input').value;
    const cat = document.getElementById('equip-filter-category').value;
    const crit = document.getElementById('equip-filter-criticality').value;
    renderEquipments(text, cat, crit);
}

// 4. Maintenances Table View
function renderMaintenances(filterText = '', filterCat = '', filterStatus = '') {
    const tableBody = document.getElementById('maintenances-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = '';
    
    let filtered = gMaintenances;
    
    if (filterText) {
        const query = filterText.toLowerCase();
        filtered = filtered.filter(m => 
            m.Equipamento.toLowerCase().includes(query) || 
            (m.Manutenção || m.Manutencao || '').toLowerCase().includes(query) || 
            (m.Empresa || '').toLowerCase().includes(query)
        );
    }
    
    if (filterCat) {
        filtered = filtered.filter(m => m.Categoria === filterCat);
    }
    
    if (filterStatus) {
        filtered = filtered.filter(m => m.Status === filterStatus);
    }
    
    if (filtered.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="11" style="text-align:center; padding: 2rem; color: var(--color-text-muted);">Nenhuma manutenção correspondente encontrada.</td></tr>';
        return;
    }
    
    filtered.forEach(m => {
        let badgeClass = 'badge-success';
        if (m.Status === 'Em atraso') badgeClass = 'badge-danger';
        else if (m.Status === 'Em andamento') badgeClass = 'badge-warning';
        
        const lastExec = formatDateBR(formatDateStr(m.Última_execução || m.Ultima_execucao));
        const nextExec = formatDateBR(formatDateStr(m.Próxima_execução || m.Próxima_execucao));
        
        tableBody.innerHTML += `
            <tr>
                <td style="font-weight: 700; color: var(--color-text-title);">${m.ID}</td>
                <td style="font-weight: 600; color: var(--color-text-title); cursor: pointer;" onclick="openEquipmentDrawer('${m.Equipamento}')">${m.Equipamento}</td>
                <td>${m.Manutenção || m.Manutencao}</td>
                <td>${m.Categoria}</td>
                <td>${m.Periodicidade}</td>
                <td style="font-weight: 600;">${nextExec}</td>
                <td>${lastExec}</td>
                <td><span class="badge ${badgeClass} badge-dot">${m.Status}</span></td>
                <td>${m.Empresa || '-'}</td>
                <td style="font-weight: 600; color: var(--color-text-title);">${formatCurrency(m.Valor)}</td>
                <td style="font-size: 0.775rem; max-width: 200px; word-break: break-word;">${m.Observações || m.Observacões || '-'}</td>
            </tr>
        `;
    });
}

function filterMaintenances() {
    const text = document.getElementById('manut-search-input').value;
    const cat = document.getElementById('manut-filter-category').value;
    const status = document.getElementById('manut-filter-status').value;
    renderMaintenances(text, cat, status);
}

// 5. Document Library View
function renderDocuments(filterText = '', filterCat = '') {
    const container = document.getElementById('documents-grid-container');
    if (!container) return;
    container.innerHTML = '';
    
    let filtered = gDocuments;
    
    if (filterText) {
        const query = filterText.toLowerCase();
        filtered = filtered.filter(d => 
            d.Documento.toLowerCase().includes(query) || 
            d.Equipamento.toLowerCase().includes(query)
        );
    }
    
    if (filterCat) {
        filtered = filtered.filter(d => d.Categoria === filterCat);
    }
    
    if (filtered.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--color-text-muted);">Nenhum documento correspondente encontrado.</div>';
        return;
    }
    
    filtered.forEach(d => {
        let colorClass = 'blue';
        if (d.Categoria === 'Laudos' || d.Categoria === 'Licenças') colorClass = 'red';
        else if (d.Categoria === 'ART' || d.Categoria === 'TRT') colorClass = 'orange';
        else if (d.Categoria === 'Garantias' || d.Categoria === 'Certificados') colorClass = 'green';
        
        const docDate = formatDateBR(formatDateStr(d.Data));
        const valDate = formatDateBR(formatDateStr(d.Validade));
        
        container.innerHTML += `
            <div class="doc-card">
                <div class="doc-card-header">
                    <div class="doc-icon-box ${colorClass}">
                        <i data-lucide="file-text"></i>
                    </div>
                    <span class="badge badge-info">${d.Categoria}</span>
                </div>
                <span class="doc-card-title">${d.Documento}</span>
                
                <div class="doc-card-meta">
                    <div><strong>Equipamento:</strong> ${d.Equipamento}</div>
                    <div><strong>Emissão:</strong> ${docDate}</div>
                    <div><strong>Validade:</strong> ${valDate || 'N/A'}</div>
                </div>
                
                <a href="${d.Arquivo_PDF || d.Arquivo_pdf || '#'}" target="_blank" class="doc-card-btn">
                    <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
                    <span>Visualizar PDF</span>
                </a>
            </div>
        `;
    });
    
    lucide.createIcons();
}

function filterDocuments() {
    const text = document.getElementById('doc-search-input').value;
    const cat = document.getElementById('doc-filter-category').value;
    renderDocuments(text, cat);
}

// 6. Previsão Orçamentária Comparative Table
function renderBudgetForecastTable() {
    const tableBody = document.getElementById('budget-forecast-table-body');
    if (!tableBody) return;
    tableBody.innerHTML = '';
    
    const spentByCategory = {
        'Elevadores': 0,
        'Bombas': 0,
        'Piscina': 0,
        'Incêndio': 0,
        'Áreas comuns': 0
    };
    
    gMaintenances.forEach(m => {
        const val = parseFloat(m.Valor || 0);
        const status = (m.Status || '').trim();
        
        let mappedCat = 'Áreas comuns';
        const cat = m.Categoria || '';
        if (cat === 'Elevadores') mappedCat = 'Elevadores';
        else if (cat === 'Bombas' || cat === 'Portões') mappedCat = 'Bombas';
        else if (cat === 'Piscina') mappedCat = 'Piscina';
        else if (cat === 'Sistemas de Incêndio' || cat === 'Incêndio') mappedCat = 'Incêndio';
        
        if (status === 'Concluído') {
            spentByCategory[mappedCat] += val;
        }
    });
    
    const multiplier = (gBudgetPeriod === 'annual') ? 12 : 1;
    
    let totalBudget = 0;
    let totalRealized = 0;
    
    const categories = ['Elevadores', 'Bombas', 'Piscina', 'Incêndio', 'Áreas comuns'];
    categories.forEach(cat => {
        const budgetVal = gBudgetMonthly[cat] * multiplier;
        const spentVal = spentByCategory[cat];
        const diffVal = budgetVal - spentVal;
        const pctExecuted = budgetVal > 0 ? ((spentVal / budgetVal) * 100).toFixed(1) : '0.0';
        
        totalBudget += budgetVal;
        totalRealized += spentVal;
        
        let statusBadge = '';
        if (spentVal > budgetVal) {
            statusBadge = `<span class="badge badge-danger">Acima do Previsto</span>`;
        } else {
            statusBadge = `<span class="badge badge-success">Dentro do Previsto</span>`;
        }
        
        tableBody.innerHTML += `
            <tr>
                <td style="font-weight: 700; color: var(--color-text-title);">${cat}</td>
                <td>${formatCurrency(budgetVal)}</td>
                <td style="font-weight: 600; color: var(--color-text-title);">${formatCurrency(spentVal)}</td>
                <td style="font-weight: 600; color: ${diffVal >= 0 ? 'var(--color-success)' : 'var(--color-danger)'}; font-weight: 600;">
                    ${diffVal >= 0 ? '+' : ''}${formatCurrency(diffVal)}
                </td>
                <td>
                    <div style="display:flex; align-items:center; gap:0.5rem;">
                        <span style="font-size:0.75rem; font-weight:600; width:45px;">${pctExecuted}%</span>
                        <div style="flex:1; background-color:var(--color-border); height:6px; border-radius:3px; overflow:hidden;">
                            <div style="background-color:${spentVal > budgetVal ? 'var(--color-danger)' : 'var(--color-accent)'}; width: ${Math.min(pctExecuted, 100)}%; height:100%;"></div>
                        </div>
                    </div>
                </td>
                <td>${statusBadge}</td>
            </tr>
        `;
    });
    
    const diffTotal = totalBudget - totalRealized;
    const pctTotal = totalBudget > 0 ? ((totalRealized / totalBudget) * 100).toFixed(1) : '0.0';
    
    tableBody.innerHTML += `
        <tr style="background-color: var(--color-bg-app); font-weight: 800; border-top: 2px solid var(--color-border);">
            <td style="color: var(--color-text-title); font-weight: 800;">TOTAL GERAL</td>
            <td>${formatCurrency(totalBudget)}</td>
            <td>${formatCurrency(totalRealized)}</td>
            <td style="color: ${diffTotal >= 0 ? 'var(--color-success)' : 'var(--color-danger)'}; font-weight: 800;">
                ${diffTotal >= 0 ? '+' : ''}${formatCurrency(diffTotal)}
            </td>
            <td>
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span style="font-size:0.75rem; font-weight:800; width:45px;">${pctTotal}%</span>
                    <div style="flex:1; background-color:var(--color-border); height:6px; border-radius:3px; overflow:hidden;">
                        <div style="background-color:${totalRealized > totalBudget ? 'var(--color-danger)' : 'var(--color-success)'}; width: ${Math.min(pctTotal, 100)}%; height:100%;"></div>
                    </div>
                </div>
            </td>
            <td>
                <span class="badge ${totalRealized > totalBudget ? 'badge-danger' : 'badge-success'}" style="font-weight:800;">
                    ${totalRealized > totalBudget ? 'Acima do Previsto' : 'Dentro do Previsto'}
                </span>
            </td>
        </tr>
    `;
}

// ==========================================================
// Chart.js Graph Renderers
// ==========================================================
function renderCharts() {
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDarkMode ? '#CBD5E1' : '#475569';
    const gridColor = isDarkMode ? '#1E293B' : '#F1F5F9';
    
    // Group active spent & budget
    const spentByCategory = {
        'Elevadores': 0,
        'Bombas': 0,
        'Piscina': 0,
        'Incêndio': 0,
        'Áreas comuns': 0
    };
    
    gMaintenances.forEach(m => {
        const val = parseFloat(m.Valor || 0);
        const status = (m.Status || '').trim();
        
        let mappedCat = 'Áreas comuns';
        const cat = m.Categoria || '';
        if (cat === 'Elevadores') mappedCat = 'Elevadores';
        else if (cat === 'Bombas' || cat === 'Portões') mappedCat = 'Bombas';
        else if (cat === 'Piscina') mappedCat = 'Piscina';
        else if (cat === 'Sistemas de Incêndio' || cat === 'Incêndio') mappedCat = 'Incêndio';
        
        if (status === 'Concluído') {
            spentByCategory[mappedCat] += val;
        }
    });
    
    const multiplier = (gBudgetPeriod === 'annual') ? 12 : 1;
    const categories = ['Elevadores', 'Bombas', 'Piscina', 'Incêndio', 'Áreas comuns'];
    const budgetData = categories.map(cat => gBudgetMonthly[cat] * multiplier);
    const realizedData = categories.map(cat => spentByCategory[cat]);
    
    // A. Chart: Financeiro (Comparativo Previsto × Realizado)
    const costsCanvas = document.getElementById('chart-costs');
    if (costsCanvas) {
        if (costsChartInstance) {
            costsChartInstance.destroy();
        }
        
        costsChartInstance = new Chart(costsCanvas, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [
                    {
                        label: 'Previsão Orçamentária',
                        data: budgetData,
                        backgroundColor: isDarkMode ? 'rgba(148, 163, 184, 0.25)' : 'rgba(148, 163, 184, 0.4)',
                        borderColor: '#94A3B8',
                        borderWidth: 1.5,
                        borderRadius: 4
                    },
                    {
                        label: 'Valor Realizado (Gasto)',
                        data: realizedData,
                        backgroundColor: 'rgba(2, 132, 199, 0.8)',
                        borderColor: '#0284C7',
                        borderWidth: 1.5,
                        borderRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { color: textColor, font: { family: 'Plus Jakarta Sans', size: 11 } }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.dataset.label + ': ' + formatCurrency(context.raw);
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: { color: textColor, font: { family: 'Plus Jakarta Sans' } },
                        grid: { display: false }
                    },
                    y: {
                        ticks: { 
                            color: textColor,
                            font: { family: 'Plus Jakarta Sans' },
                            callback: function(value) {
                                return value >= 1000 ? 'R$ ' + (value/1000) + 'k' : 'R$ ' + value;
                            }
                        },
                        grid: { color: gridColor }
                    }
                }
            }
        });
    }
    
    // B. Chart: Execução Física Doughnut
    const executionCanvas = document.getElementById('chart-execution');
    if (executionCanvas) {
        if (executionChartInstance) {
            executionChartInstance.destroy();
        }
        
        executionChartInstance = new Chart(executionCanvas, {
            type: 'doughnut',
            data: {
                labels: ['Concluídas', 'Em andamento', 'Programadas / Em atraso'],
                datasets: [{
                    data: [completedCount, progressCount, overdueCount],
                    backgroundColor: [
                        'rgba(16, 185, 129, 0.85)',  // Emerald Green
                        'rgba(245, 158, 11, 0.85)',   // Amber
                        'rgba(239, 68, 68, 0.85)'     // Red
                    ],
                    borderColor: isDarkMode ? '#0B0F19' : '#FFFFFF',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: textColor,
                            padding: 15,
                            font: { family: 'Plus Jakarta Sans', size: 12 }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const pct = total > 0 ? ((context.raw / total) * 100).toFixed(1) : 0;
                                return ` ${context.label}: ${context.raw} (${pct}%)`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });
    }
}

// ==========================================================
// Slide-over Drawer controller (Equipment details)
// ==========================================================
function openEquipmentDrawer(eqName) {
    const eq = gEquipments.find(e => e.Equipamento === eqName);
    if (!eq) return;
    
    document.getElementById('drawer-eq-cat').textContent = eq.Categoria;
    document.getElementById('drawer-eq-name').textContent = eq.Equipamento;
    document.getElementById('drawer-eq-local').textContent = eq.Local || 'Área Comum';
    document.getElementById('drawer-eq-criticality').textContent = eq.Criticidade || 'Média';
    document.getElementById('drawer-eq-fabricante').textContent = eq.Fabricante || '-';
    document.getElementById('drawer-eq-modelo').textContent = eq.Modelo || '-';
    document.getElementById('drawer-eq-garantia').textContent = eq.Garantia || '-';
    document.getElementById('drawer-eq-life').textContent = eq.Vida_útil || eq.Vida_util || '-';
    
    // Set Photo (default if empty)
    const imgEl = document.getElementById('drawer-eq-img');
    imgEl.src = eq.Foto || 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80';
    
    // Fetch associated maintenance tasks (History)
    const associatedManut = gMaintenances.filter(m => m.Equipamento === eqName);
    const historyBody = document.getElementById('drawer-eq-history-body');
    historyBody.innerHTML = '';
    
    if (associatedManut.length === 0) {
        historyBody.innerHTML = '<tr><td colspan="4" style="text-align:center;color:var(--color-text-muted);">Nenhum histórico operacional.</td></tr>';
        document.getElementById('drawer-eq-norma').textContent = '-';
        document.getElementById('drawer-eq-frequency').textContent = '-';
    } else {
        // Sort latest first
        associatedManut.sort((a,b) => {
            const dateA = new Date(formatDateStr(a.Última_execução || a.Ultima_execucao));
            const dateB = new Date(formatDateStr(b.Última_execução || b.Ultima_execucao));
            return dateB - dateA;
        });
        
        // Use first task to populate general technical norms/frequencies
        const primaryTask = associatedManut[0];
        document.getElementById('drawer-eq-norma').textContent = primaryTask.Norma || 'Requisitos técnicos ABNT';
        document.getElementById('drawer-eq-frequency').textContent = primaryTask.Periodicidade || '-';
        
        associatedManut.forEach(m => {
            let statusBadge = 'badge-success';
            if (m.Status === 'Em atraso') statusBadge = 'badge-danger';
            else if (m.Status === 'Em andamento') statusBadge = 'badge-warning';
            
            const dateStr = formatDateBR(formatDateStr(m.Última_execução || m.Ultima_execucao));
            historyBody.innerHTML += `
                <tr>
                    <td><strong>${dateStr}</strong></td>
                    <td>${m.Manutenção}</td>
                    <td>${m.Empresa || '-'}</td>
                    <td><span class="badge ${statusBadge} badge-dot">${m.Status}</span></td>
                </tr>
            `;
        });
    }
    
    // Fetch associated documents
    const associatedDocs = gDocuments.filter(d => d.Equipamento === eqName);
    const docsContainer = document.getElementById('drawer-eq-docs-list');
    docsContainer.innerHTML = '';
    
    if (associatedDocs.length === 0) {
        docsContainer.innerHTML = '<p style="font-size:0.8rem; color:var(--color-text-muted); text-align:center; padding:1rem;">Nenhum documento arquivado para este ativo.</p>';
    } else {
        associatedDocs.forEach(d => {
            const docDate = formatDateBR(formatDateStr(d.Data));
            docsContainer.innerHTML += `
                <div class="alert-item info" style="cursor:pointer;" onclick="window.open('${d.Arquivo_PDF || d.Arquivo_pdf || '#'}', '_blank')">
                    <i data-lucide="file-check" class="alert-icon"></i>
                    <div class="alert-content">
                        <div class="alert-title">${d.Documento}</div>
                        <div class="alert-desc" style="font-size:0.75rem;">Categoria: ${d.Categoria} | Data: ${docDate}</div>
                    </div>
                </div>
            `;
        });
    }
    
    // Show drawer
    document.getElementById('drawer-backdrop').classList.add('active');
    document.getElementById('equipment-drawer').classList.add('active');
    
    lucide.createIcons();
}

function closeDrawer() {
    document.getElementById('drawer-backdrop').classList.remove('active');
    document.getElementById('equipment-drawer').classList.remove('active');
}

// ==========================================================
// Monthly Calendar Controller
// ==========================================================
function adjustMonth(delta) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + delta);
    renderCalendar();
}

function setCalendarToToday() {
    currentCalendarDate = new Date(2026, 6, 15); // Locked current user time context: 2026-07-15
    renderCalendar();
}

function renderCalendar() {
    const monthYearEl = document.getElementById('calendar-month-year');
    const gridEl = document.getElementById('calendar-grid');
    if (!monthYearEl || !gridEl) return;
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    const monthsBR = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];
    
    monthYearEl.textContent = `${monthsBR[month]} ${year}`;
    gridEl.innerHTML = '';
    
    // Day of week labels
    const dayNames = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    dayNames.forEach(name => {
        gridEl.innerHTML += `<div class="calendar-day-name">${name}</div>`;
    });
    
    // First day of month (0 = Sunday, 1 = Monday, etc.)
    const firstDayIndex = new Date(year, month, 1).getDay();
    
    // Total days in month
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Total days in previous month (to fill blank cells)
    const prevMonthTotalDays = new Date(year, month, 0).getDate();
    
    // 1. Fill previous month's trailing days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
        const dNum = prevMonthTotalDays - i;
        gridEl.innerHTML += `
            <div class="calendar-day-cell other-month">
                <span class="calendar-day-number">${dNum}</span>
            </div>
        `;
    }
    
    // 2. Fill current month's days
    for (let day = 1; day <= totalDays; day++) {
        const currentDateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        // Find tasks scheduled for this day
        // check both next_execution and last_execution depending on status
        const dayTasks = gMaintenances.filter(m => {
            const nextStr = formatDateStr(m.Próxima_execução || m.Próxima_execucao);
            return nextStr === currentDateString;
        });
        
        let eventsHtml = '';
        dayTasks.forEach(task => {
            let evtClass = 'concluded';
            if (task.Status === 'Em atraso') evtClass = 'overdue';
            else if (task.Status === 'Em andamento') evtClass = 'progress';
            else if (task.Status === 'Pendente') evtClass = 'pending';
            
            eventsHtml += `
                <div class="calendar-event ${evtClass}" title="${task.Equipamento}: ${task.Manutenção}">
                    ${task.Equipamento.substring(0, 15)}...
                </div>
            `;
        });
        
        const isToday = (day === 15 && month === 6 && year === 2026); // Today in the scenario context
        const todayClass = isToday ? 'today' : '';
        
        gridEl.innerHTML += `
            <div class="calendar-day-cell ${todayClass}" onclick="selectCalendarDay('${currentDateString}', ${day})">
                <span class="calendar-day-number">${day}</span>
                ${eventsHtml}
            </div>
        `;
    }
    
    // 3. Fill next month's starting days (to complete 6 weeks grid if necessary)
    const totalCells = firstDayIndex + totalDays;
    const remainingCells = 42 - totalCells; // 6 weeks * 7 days = 42 cells
    
    for (let day = 1; day <= remainingCells; day++) {
        gridEl.innerHTML += `
            <div class="calendar-day-cell other-month">
                <span class="calendar-day-number">${day}</span>
            </div>
        `;
    }
    
    // Select today's details by default
    selectCalendarDay('2026-07-15', 15);
}

function selectCalendarDay(dateStr, dayNum) {
    const detailsEl = document.getElementById('calendar-selected-day-details');
    if (!detailsEl) return;
    const parts = dateStr.split('-');
    const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
    
    const dayTasks = gMaintenances.filter(m => {
        const nextStr = formatDateStr(m.Próxima_execução || m.Próxima_execucao);
        return nextStr === dateStr;
    });
    
    let html = `
        <div style="font-weight: 700; font-size: 1rem; color: var(--color-text-title); margin-bottom: 1rem; display:flex; align-items:center; gap:0.5rem;">
            <i data-lucide="calendar-check" style="color:var(--color-accent);"></i>
            <span>Manutenções em ${formattedDate}</span>
        </div>
    `;
    
    if (dayTasks.length === 0) {
        html += `<p style="color: var(--color-text-muted); font-style: italic;">Nenhuma manutenção programada para este dia.</p>`;
    } else {
        html += `<div style="display:flex; flex-direction:column; gap:0.75rem;">`;
        dayTasks.forEach(task => {
            let statusBadge = 'badge-success';
            if (task.Status === 'Em atraso') statusBadge = 'badge-danger';
            else if (task.Status === 'Em andamento') statusBadge = 'badge-warning';
            
            html += `
                <div style="border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: 0.75rem; background-color: var(--color-bg-app);">
                    <div style="font-weight: 700; color: var(--color-text-title); margin-bottom: 0.25rem;">${task.Equipamento}</div>
                    <div style="font-size: 0.8rem; margin-bottom: 0.5rem; color: var(--color-text-muted);">${task.Manutenção}</div>
                    <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem;">
                        <span>Frequência: <strong>${task.Periodicidade}</strong></span>
                        <span class="badge ${statusBadge} badge-dot">${task.Status}</span>
                    </div>
                </div>
            `;
        });
        html += `</div>`;
    }
    
    detailsEl.innerHTML = html;
    lucide.createIcons();
}
