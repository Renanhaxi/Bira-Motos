const fs = require('fs');
const path = require('path');
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');

async function createAtaPdf() {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Paleta WSA
  const cBlack = rgb(0.04, 0.04, 0.05);       // #0A0A0D
  const cCard = rgb(0.08, 0.08, 0.10);        // #14141A
  const cBorder = rgb(0.18, 0.18, 0.22);      // #2E2E38
  const cRed = rgb(0.85, 0.11, 0.13);         // #D91B22
  const cGold = rgb(0.84, 0.76, 0.65);        // #D6C3A5
  const cWhite = rgb(0.96, 0.96, 0.97);       // #F5F5F7
  const cMuted = rgb(0.65, 0.65, 0.70);       // #A6A6B3
  const cGreen = rgb(0.20, 0.75, 0.45);       // #33BF73

  // Imagens incorporadas
  const logoBytes = fs.readFileSync(path.join(__dirname, 'public', 'wsa-logo.jpg'));
  const feedBytes = fs.readFileSync(path.join(__dirname, 'public', 'docs', 'wsa-patio-feed.png'));
  
  const embeddedLogo = await pdfDoc.embedJpg(logoBytes);
  const embeddedFeed = await pdfDoc.embedPng(feedBytes);

  // ==========================================
  // PÁGINA 1 — ATA OFICIAL & PROPÓSITO
  // ==========================================
  const page1 = pdfDoc.addPage([595.28, 841.89]); // A4
  const { width, height } = page1.getSize();

  // Fundo Dark Carbon
  page1.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: cBlack,
  });

  // Top Accent Bar
  page1.drawRectangle({
    x: 0,
    y: height - 6,
    width,
    height: 6,
    color: cRed,
  });

  // Logo da WSA
  page1.drawImage(embeddedLogo, {
    x: 40,
    y: height - 85,
    width: 60,
    height: 60,
  });

  // Cabeçalho Oficial
  page1.drawText('DOCUMENTO OFICIAL DE ESPECIFICAÇÃO & ATA TÉCNICA', {
    x: 115,
    y: height - 42,
    size: 9,
    font: fontBold,
    color: cGold,
  });

  page1.drawText('WSA VEÍCULOS — PLATAFORMA VITRINE & CAPTAÇÃO ATIVA', {
    x: 115,
    y: height - 58,
    size: 13,
    font: fontBold,
    color: cWhite,
  });

  page1.drawText('Razão Social: WSA Comércio de Veículos Ltda | CNPJ: 52.255.211/0001-79 | Belém/PA', {
    x: 115,
    y: height - 72,
    size: 8,
    font: fontRegular,
    color: cMuted,
  });

  // Linha divisória
  page1.drawLine({
    start: { x: 40, y: height - 100 },
    end: { x: width - 40, y: height - 100 },
    thickness: 1,
    color: cBorder,
  });

  // 1. Resumo Executivo
  let curY = height - 125;
  page1.drawText('1. RESUMO EXECUTIVO & OBJETIVO DO PROJETO', {
    x: 40,
    y: curY,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  curY -= 18;
  const p1 = [
    'A plataforma digital da WSA Veículos foi concebida como uma ferramenta de antecipação comercial',
    'e proteção de comissões, funcionando como uma vitrine de alta conversão associada ao pátio real.',
    'Seu papel principal é capturar e qualificar compradores antes da visita física, garantindo a comissão',
    'de R$ 1.000 por fechamento via protocolo atômico e redirecionamento direto para o WhatsApp oficial.'
  ];
  for (const line of p1) {
    page1.drawText(line, { x: 40, y: curY, size: 9.5, font: fontRegular, color: cMuted });
    curY -= 14;
  }

  // 2. Os 4 Pilares da Plataforma (Caixas)
  curY -= 10;
  page1.drawText('2. OS QUATRO PILARES ESTRATÉGICOS DA PLATAFORMA', {
    x: 40,
    y: curY,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  curY -= 18;
  const boxW = (width - 80 - 15) / 2;
  const boxH = 75;

  const pilares = [
    {
      title: 'A. Vitrine Showroom Dark',
      desc: 'Visual estético com iluminação LED de pátio, filtros táteis por marca/preço e cálculo automático de parcelas sugeridas.'
    },
    {
      title: 'B. Blindagem de Comissão (R$ 1k)',
      desc: 'Zero vazamento para o WhatsApp sem protocolo. Todo lead recebe código WSA-XXXX registrado atômica e permanentemente no banco.'
    },
    {
      title: 'C. Programa Troca 90% FIPE',
      desc: 'Captação ativa de veículos usados para troca rápida com pré-avaliação online e quitação de eventuais financiamentos pendentes.'
    },
    {
      title: 'D. Car Hunter & Consignação',
      desc: 'Captação sob medida de modelos que não estão no pátio físico e módulo de captação de veículos consignados para venda em Belém.'
    }
  ];

  for (let i = 0; i < 4; i++) {
    const bx = 40 + (i % 2) * (boxW + 15);
    const by = curY - Math.floor(i / 2) * (boxH + 12) - boxH;

    page1.drawRectangle({
      x: bx,
      y: by,
      width: boxW,
      height: boxH,
      color: cCard,
      borderColor: cBorder,
      borderWidth: 1,
    });

    page1.drawText(pilares[i].title, {
      x: bx + 12,
      y: by + boxH - 20,
      size: 10,
      font: fontBold,
      color: cGold,
    });

    const lines = [
      pilares[i].desc.slice(0, 52),
      pilares[i].desc.slice(52, 105),
      pilares[i].desc.slice(105)
    ].filter(Boolean);

    let dy = by + boxH - 34;
    for (const l of lines) {
      page1.drawText(l.trim(), { x: bx + 12, y: dy, size: 8, font: fontRegular, color: cMuted });
      dy -= 11;
    }
  }

  curY -= (boxH * 2 + 35);

  // 3. Mecanismo de Funcionamento da Comissão
  page1.drawText('3. FLUXO TÉCNICO DE CAPTURA & PROTEÇÃO DE COMISSÃO', {
    x: 40,
    y: curY,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  curY -= 18;
  const flowSteps = [
    'Etapa 1 (Origem UTM): Parâmetros de marketing (Instagram, Google, Meta Ads) são gravados na sessão.',
    'Etapa 2 (Micro-Modal): Ao clicar em "Simular proposta", o cliente preenche Nome e WhatsApp em 5 segundos.',
    'Etapa 3 (Protocolo Atômico): O sistema gera no banco o código único WSA-XXXX com data, hora e IP mascarado.',
    'Etapa 4 (Disparo WhatsApp): O WhatsApp (91 98470-6312) abre com mensagem amarrando o lead ao código oficial.',
    'Etapa 5 (Auditoria): No painel /admin/leads, o gestor localiza o código e confirma a venda física para comissão.'
  ];

  for (const step of flowSteps) {
    page1.drawRectangle({
      x: 40,
      y: curY - 14,
      width: width - 80,
      height: 20,
      color: cCard,
      borderColor: cBorder,
      borderWidth: 0.5,
    });

    page1.drawText(step, {
      x: 48,
      y: curY - 9,
      size: 8.2,
      font: fontRegular,
      color: cWhite,
    });

    curY -= 25;
  }

  // Rodapé da Página 1
  page1.drawText('WSA Veículos | Travessa Alferes Costa, 486 - Belém/PA | Membro Homologado ASSOVEPA', {
    x: 40,
    y: 25,
    size: 8,
    font: fontRegular,
    color: cMuted,
  });
  page1.drawText('Página 1 de 2', {
    x: width - 85,
    y: 25,
    size: 8,
    font: fontRegular,
    color: cGold,
  });

  // ==========================================
  // PÁGINA 2 — SHOWROOM REAL, OPERAÇÃO & REGRAS
  // ==========================================
  const page2 = pdfDoc.addPage([595.28, 841.89]);

  page2.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: cBlack,
  });

  page2.drawRectangle({
    x: 0,
    y: height - 6,
    width,
    height: 6,
    color: cRed,
  });

  page2.drawText('WSA VEÍCULOS — MANUAL OPERACIONAL DA EQUIPE & PAINEL', {
    x: 40,
    y: height - 38,
    size: 11,
    font: fontBold,
    color: cGold,
  });

  page2.drawLine({
    start: { x: 40, y: height - 50 },
    end: { x: width - 40, y: height - 50 },
    thickness: 1,
    color: cBorder,
  });

  // Seção Showroom Real
  let y2 = height - 72;
  page2.drawText('4. ALINHAMENTO COM O SHOWROOM FÍSICO EM BELÉM', {
    x: 40,
    y: y2,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  y2 -= 18;
  page2.drawText('A estética do site reflete a iluminação de LED tubular e a fachada 3D da loja na Tv. Alferes Costa, 486.', {
    x: 40,
    y: y2,
    size: 9.5,
    font: fontRegular,
    color: cMuted,
  });

  // Imagem do Feed / Pátio Real
  y2 -= 155;
  page2.drawImage(embeddedFeed, {
    x: 40,
    y: y2,
    width: 240,
    height: 140,
  });

  // Caixa explicativa lateral da imagem
  const sideX = 295;
  const sideW = width - 40 - sideX;
  page2.drawRectangle({
    x: sideX,
    y: y2,
    width: sideW,
    height: 140,
    color: cCard,
    borderColor: cBorder,
    borderWidth: 1,
  });

  page2.drawText('Estoque Integrado & Laudo Cautelar', {
    x: sideX + 12,
    y: y2 + 118,
    size: 10,
    font: fontBold,
    color: cWhite,
  });

  const sideTexts = [
    '• Modelos reais cadastrados no pátio: Civic,',
    '  HB20, Onix Plus, Corolla, Compass e BMW.',
    '• Perícia cautelar 100% aprovada indicada em',
    '  cada card do veículo para transmitir máxima',
    '  confiança antes da visita presencial ao showroom.',
    '• Simulador com opções de 20%, 30% e 50%',
    '  de entrada e cálculo de parcelas em até 60x.'
  ];
  let sDy = y2 + 98;
  for (const st of sideTexts) {
    page2.drawText(st, { x: sideX + 12, y: sDy, size: 8, font: fontRegular, color: cMuted });
    sDy -= 12;
  }

  // 5. Backoffice Administrativo
  y2 -= 35;
  page2.drawText('5. FUNCIONALIDADES DO PAINEL DO GESTOR & ESTOQUISTA (/admin)', {
    x: 40,
    y: y2,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  y2 -= 18;
  const adminCards = [
    {
      title: 'A. Gestão de Pátio (/admin/estoque)',
      items: [
        '• Cadastro rápido de novos seminovos.',
        '• Upload direto de fotos do celular/PC para o Supabase Storage.',
        '• Alternância de status: Disponível, Reservado ou Vendido na hora.'
      ]
    },
    {
      title: 'B. Auditoria de Comissões (/admin/leads)',
      items: [
        '• Tabela com busca instantânea por código WSA-XXXX.',
        '• Conferência de vendas fechadas pela equipe na loja física.',
        '• Filtro por comissão: Pendente, Confirmada ou Paga (R$ 1.000).'
      ]
    }
  ];

  for (let i = 0; i < 2; i++) {
    const acX = 40 + i * (boxW + 15);
    const acH = 90;
    page2.drawRectangle({
      x: acX,
      y: y2 - acH,
      width: boxW,
      height: acH,
      color: cCard,
      borderColor: cBorder,
      borderWidth: 1,
    });

    page2.drawText(adminCards[i].title, {
      x: acX + 12,
      y: y2 - 20,
      size: 9.5,
      font: fontBold,
      color: cGold,
    });

    let aDy = y2 - 36;
    for (const item of adminCards[i].items) {
      page2.drawText(item, { x: acX + 12, y: aDy, size: 8, font: fontRegular, color: cMuted });
      aDy -= 14;
    }
  }

  y2 -= 115;

  // 6. Regra Operacional para a Equipe de Vendas
  page2.drawText('6. DIRETRIZ OFICIAL PARA A EQUIPE DE VENDAS & BALCÃO', {
    x: 40,
    y: y2,
    size: 12,
    font: fontBold,
    color: cRed,
  });

  y2 -= 18;
  const ruleBoxH = 80;
  page2.drawRectangle({
    x: 40,
    y: y2 - ruleBoxH,
    width: width - 80,
    height: ruleBoxH,
    color: cCard,
    borderColor: cGold,
    borderWidth: 1,
  });

  page2.drawText('REGRA DE VALIDAÇÃO DE ATENDIMENTO:', {
    x: 52,
    y: y2 - 20,
    size: 10,
    font: fontBold,
    color: cGold,
  });

  const ruleLines = [
    '1. Toda mensagem que chegar no WhatsApp contendo o cabeçalho "[Protocolo: WSA-XXXX]" deve ser cadastrada',
    '   no fechamento da proposta com aquele código.',
    '2. O gestor do showroom valida no painel administrativo a correspondência entre o lead gerado e a nota fiscal/recibo.',
    '3. O código garante a rastreabilidade total do comprador e assegura o repasse acordado da comissão.'
  ];
  let rDy = y2 - 36;
  for (const rl of ruleLines) {
    page2.drawText(rl, { x: 52, y: rDy, size: 8.5, font: fontRegular, color: cWhite });
    rDy -= 13;
  }

  // Rodapé da Página 2
  page2.drawText('WSA Veículos — Confiança, Garantia e Inovação Automotiva em Belém/PA', {
    x: 40,
    y: 25,
    size: 8,
    font: fontRegular,
    color: cMuted,
  });
  page2.drawText('Página 2 de 2', {
    x: width - 85,
    y: 25,
    size: 8,
    font: fontRegular,
    color: cGold,
  });

  // Salvar PDF
  const pdfBytes = await pdfDoc.save();
  const outputPath = path.join(__dirname, 'public', 'docs', 'Ata_Tecnica_WSA_Veiculos.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log('PDF gerado com sucesso em:', outputPath);
}

createAtaPdf().catch(err => console.error(err));
