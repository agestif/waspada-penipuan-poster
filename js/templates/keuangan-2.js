'use strict';
/* Desain bertema keuangan, bagian 2. Teks Portugis; Melayunya di js/lang-ms-2.js. */
POSTER_KIT.define({
  id: 'robo-trader', name: 'Robot Trading Palsu', tema: 'keuangan', susunan: 'kanan', art: 'robot', tanda: 'silang',
  desc: 'Robot yang katanya untung sendiri', keywords: 'robot trading forex saham otomatis biru baja',
  judul: 'ROBÔ DE LUCRO\nFALSO', sub: 'Suspeita de vender robô que promete ganhar sozinho',
  poin: ['Mostra prints de lucro montados', 'Cobra licença e mensalidade do robô', 'Culpa o mercado quando o dinheiro some'],
  larangan: 'ROBÔ NÃO FAZ MILAGRE!', corak: ['kisi', 'rgba(16,58,94,.10)'],
  f: { judul: 'Archivo Black' }, stiker: { fontSize: 66 },
  c: {
    bg: '#dfe8f0', atas: '#103a5e', judul: '#fff', sub: '#bfe0ff', l: '#fff', bingkai: '#103a5e', stiker: '#c8152d', bukti: '#c8152d', buktiTeks: '#fff',
    panel: '#fff', kepala: '#103a5e', isi: '#0d2438', tanda: '#c8152d', larangan: '#c8152d', laranganTeks: '#fff', kaki: '#0d2438', kakiKepala: '#103a5e',
    ajakan: '#103a5e', ajakanTeks: '#fff', plat: '#103a5e',
    art: { a: '#7fb2dc', b: '#e8354b', d: '#081f33', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'carta-credito', name: 'Surat Kredit Palsu', tema: 'keuangan', susunan: 'dokumen', art: 'segel', tanda: 'ketupat', tepi: '#7a1f35', lurus: true,
  desc: 'Surat resmi yang ternyata palsu', keywords: 'surat kredit konsorsium sertifikat dokumen krem marun',
  judul: 'CARTA DE\nCRÉDITO FALSA', sub: 'Suspeita de vender carta contemplada que não existe',
  poin: ['Oferece carta contemplada com desconto', 'Usa contrato e nome de outra empresa', 'Pede entrada urgente por transferência'],
  larangan: 'CONFIRA ANTES DE ASSINAR!',
  f: { judul: 'Playfair Display', isi: 'Barlow' }, stiker: { fontSize: 74 },
  c: {
    bg: '#2a3340', kertas: '#fbf4e2', judul: '#7a1f35', sub: '#2a2320', l: '#fff', d: '#7a1f35', bingkai: '#7a1f35', stiker: '#7a1f35', bukti: '#7a1f35', buktiTeks: '#fbf4e2',
    kepala: '#7a1f35', isi: '#2a2320', tanda: '#b8862b', larangan: '#7a1f35', laranganTeks: '#fbf4e2', kaki: '#2a2320', kakiKepala: '#7a1f35',
    ajakan: '#2a3340', ajakanTeks: '#fbf4e2', plat: '#fbf4e2', platTepi: '#7a1f35', platNama: '#7a1f35', platKota: '#2a2320',
    art: { a: '#b8862b', b: '#7a1f35', d: '#4a3a30', l: '#fffdf6' },
  },
});
POSTER_KIT.define({
  id: 'divida-falsa', name: 'Pelunasan Utang Palsu', tema: 'keuangan', susunan: 'dokumen', art: 'tagihan', tanda: 'kotak', sobek: true, lurus: true,
  desc: 'Tagihan dan diskon palsu', keywords: 'utang tagihan diskon pelunasan boleto kuning biru',
  judul: 'FALSA QUITAÇÃO\nDE DÍVIDA', sub: 'Suspeita de enviar acordo falso para quem quer pagar',
  poin: ['Oferece desconto enorme por tempo limitado', 'Envia boleto falso em nome da empresa', 'A dívida continua e o dinheiro some'],
  larangan: 'CONFIRA QUEM VAI RECEBER!', corak: ['garis', 'rgba(20,45,120,.10)'],
  f: { judul: 'Archivo Black' }, stiker: { fontSize: 62 },
  c: {
    bg: '#ffd42a', kertas: '#fff', judul: '#142d78', sub: '#1b1b22', l: '#fff', d: '#142d78', bingkai: '#142d78', stiker: '#cf2020', bukti: '#142d78', buktiTeks: '#fff',
    kepala: '#142d78', isi: '#1b1b22', tanda: '#cf2020', larangan: '#cf2020', laranganTeks: '#fff', kaki: '#1b1b22', kakiKepala: '#142d78',
    ajakan: '#142d78', ajakanTeks: '#ffd42a', plat: '#142d78',
    art: { a: '#ffd42a', b: '#cf2020', d: '#142d78', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'auxilio-falso', name: 'Bantuan Pemerintah Palsu', tema: 'keuangan', susunan: 'koran', art: 'amplop', tanda: 'kotak', lurus: true,
  desc: 'Bantuan palsu untuk mencuri data', keywords: 'bantuan pemerintah bansos subsidi data koran biru',
  judul: 'FALSO AUXÍLIO\nDO GOVERNO', sub: 'Suspeita de usar benefício falso para roubar dados',
  poin: ['Diz que há dinheiro esquecido para receber', 'Pede senha e foto do documento', 'Cobra taxa para liberar o benefício'],
  larangan: 'NÃO ENVIE SEUS DOCUMENTOS!',
  f: { judul: 'Oswald', isi: 'Barlow' }, stiker: { fontSize: 74 },
  c: {
    bg: '#fff', d: '#0c2c66', judul: '#0c2c66', sub: '#333b4a', l: '#fff', bingkai: '#0c2c66', stiker: '#d32a1e', bukti: '#0c2c66', buktiTeks: '#fff',
    kepala: '#0c2c66', isi: '#1d2430', tanda: '#d32a1e', larangan: '#d32a1e', laranganTeks: '#fff', kaki: '#1d2430', kakiKepala: '#0c2c66',
    ajakan: '#0c2c66', ajakanTeks: '#fff', plat: '#0c2c66',
    art: { a: '#7cc08a', b: '#d32a1e', d: '#0c2c66', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'tarefa-falsa', name: 'Tugas Berbayar Palsu', tema: 'keuangan', susunan: 'obrolan', art: 'tugas',
  desc: 'Kerja like dan ulasan, lalu minta deposit', keywords: 'tugas like ulasan deposit kerja online ungu chat',
  judul: 'TAREFA PAGA\nFALSA', sub: 'Suspeita de prometer renda por curtir e avaliar',
  poin: ['Paga pouco nas primeiras tarefas', 'Exige depósito para subir de nível', 'Trava o saldo e pede mais dinheiro'],
  larangan: 'NÃO PAGUE PARA TRABALHAR!', ajakan: 'DENUNCIE E COMPARTILHE!', corak: ['titik', 'rgba(61,46,176,.08)'],
  f: { judul: 'Luckiest Guy' }, stiker: { fontSize: 72 },
  c: {
    bg: '#ebe8ff', atas: '#3d2eb0', judul: '#fff', sub: '#e4dfff', l: '#fff', bingkai: '#fff', stiker: '#e0246b', bukti: '#3d2eb0', buktiTeks: '#fff', lingkar: '#fff',
    balon1: '#fff', balon2: '#3d2eb0', teks1: '#1e1850', teks2: '#fff', larangan: '#e0246b', laranganTeks: '#fff', kaki: '#1e1850', kakiKepala: '#3d2eb0',
    ajakan: '#3d2eb0', ajakanTeks: '#fff', plat: '#1e1850',
    art: { a: '#3d2eb0', b: '#e0246b', d: '#1e1850', l: '#fff' },
  },
});
