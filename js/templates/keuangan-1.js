'use strict';
/* Desain bertema keuangan, bagian 1. Teks Portugis; Melayunya di js/lang-ms-2.js. */
POSTER_KIT.define({
  id: 'investimento-falso', name: 'Investasi Bodong', tema: 'keuangan', susunan: 'kiri', art: 'grafik', pita: 'miring', tanda: 'silang',
  desc: 'Janji untung pasti, grafik jatuh', keywords: 'investasi bodong untung saham grafik hijau emas',
  judul: 'FALSO\nINVESTIMENTO', sub: 'Suspeita de captar dinheiro com lucro garantido que não existe',
  poin: ['Promete lucro alto e garantido todo mês', 'Paga no começo para ganhar confiança', 'Bloqueia o saque e some com o dinheiro'],
  larangan: 'LUCRO GARANTIDO NÃO EXISTE!', corak: ['kisi', 'rgba(255,255,255,.07)'],
  f: { judul: 'Anton' },
  c: {
    bg: '#062a20', atas: '#0b4a37', judul: '#ffc93c', sub: '#fff', l: '#fff', bingkai: '#ffc93c', stiker: '#d81e2c', bukti: '#ffc93c', buktiTeks: '#062a20',
    panel: '#0b4a37', kepala: '#ffc93c', isi: '#fff', tanda: '#d81e2c', larangan: '#d81e2c', laranganTeks: '#fff', kaki: '#fff', kakiKepala: '#ffc93c',
    ajakan: '#ffc93c', ajakanTeks: '#062a20', plat: '#062a20', platTepi: '#ffc93c', platNama: '#ffc93c',
    art: { a: '#ffc93c', b: '#d81e2c', d: '#062a20', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'piramide', name: 'Skema Piramida', tema: 'keuangan', susunan: 'tengah', art: 'piramida', tanda: 'seru',
  desc: 'Skema Ponzi, wajib cari anggota', keywords: 'piramida ponzi member money game kuning hitam',
  judul: 'PIRÂMIDE\nFINANCEIRA', sub: 'Suspeita de recrutar vítimas com promessa de renda fácil',
  poin: ['Cobra taxa de entrada para participar', 'Exige que você traga amigos e familiares', 'Usa o dinheiro dos novos para pagar os antigos'],
  larangan: 'SE O GANHO VEM DE INDICAR GENTE, DESCONFIE!', ajakan: 'DENUNCIE E COMPARTILHE!', corak: ['sinar', 'rgba(0,0,0,.07)'],
  f: { judul: 'Archivo Black' }, stiker: { fontSize: 62 },
  c: {
    bg: '#f6b912', atas: '#15130d', judul: '#f6b912', sub: '#fff', l: '#fff', bingkai: '#15130d', stiker: '#c91d1d', bukti: '#15130d', buktiTeks: '#f6b912',
    panel: '#15130d', kepala: '#f6b912', isi: '#fff', tanda: '#f6b912', tandaIsi: '#15130d', larangan: '#c91d1d', laranganTeks: '#fff',
    ajakan: '#15130d', ajakanTeks: '#f6b912', plat: '#15130d', platNama: '#f6b912',
    art: { a: '#c91d1d', b: '#15130d', d: '#15130d', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'cripto', name: 'Kripto Palsu', tema: 'keuangan', susunan: 'kanan', art: 'koin', tanda: 'kotak', pita: 'miring', panelTepi: '#22d3c5',
  desc: 'Koin dan platform palsu', keywords: 'kripto bitcoin koin token dompet biru gelap toska',
  judul: 'GOLPE DA\nCRIPTOMOEDA', sub: 'Suspeita de oferecer moedas e corretoras falsas',
  poin: ['Mostra saldo falso em aplicativo desconhecido', 'Pede depósito em carteira de terceiros', 'Cobra taxa para liberar o saque'],
  larangan: 'NÃO ENVIE SUAS CRIPTOS!', corak: ['titik', 'rgba(34,211,197,.10)'],
  f: { judul: 'Oswald' }, stiker: { fontSize: 76 },
  c: {
    bg: '#0b1030', atas: '#1a2260', judul: '#fff', sub: '#8ff0e7', l: '#fff', bingkai: '#22d3c5', stiker: '#ff5a1f', stikerTeks: '#0b1030', bukti: '#22d3c5', buktiTeks: '#0b1030',
    panel: '#0b1030', kepala: '#22d3c5', isi: '#fff', tanda: '#ff8a3d', larangan: '#22d3c5', laranganTeks: '#0b1030', kaki: '#fff', kakiKepala: '#22d3c5',
    ajakan: '#ff8a3d', ajakanTeks: '#0b1030', plat: '#0b1030', platTepi: '#22d3c5',
    art: { a: '#ff8a3d', b: '#22d3c5', d: '#0b1030', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'emprestimo-falso', name: 'Pinjaman Palsu', tema: 'keuangan', susunan: 'kiri', art: 'kontrak', tanda: 'silang',
  desc: 'Minta biaya di muka, pinjaman tidak cair', keywords: 'pinjaman kredit biaya muka kontrak oranye',
  judul: 'EMPRÉSTIMO\nFALSO', sub: 'Suspeita de cobrar taxa antes e nunca liberar o crédito',
  poin: ['Aprova crédito na hora, sem consulta', 'Pede taxa, seguro ou depósito adiantado', 'Some depois que a vítima paga'],
  larangan: 'NÃO PAGUE TAXA ANTECIPADA!',
  f: { judul: 'Archivo Black' }, stiker: { fontSize: 66 },
  c: {
    bg: '#fff', atas: '#f2600c', judul: '#fff', sub: '#1b1208', l: '#fff', bingkai: '#1b1208', stiker: '#1b1208', bukti: '#1b1208', buktiTeks: '#fff',
    panel: '#ffe3cf', kepala: '#9c3500', isi: '#1b1208', tanda: '#c94600', larangan: '#1b1208', laranganTeks: '#ff8b45', kaki: '#1b1208', kakiKepala: '#b84000',
    ajakan: '#f2600c', ajakanTeks: '#1b1208', plat: '#1b1208',
    art: { a: '#ffc08f', b: '#c92a0c', d: '#1b1208', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'agiota', name: 'Pinjaman Ilegal Mengancam', tema: 'keuangan', susunan: 'obrolan', art: 'ancaman',
  desc: 'Bunga mencekik dan ancaman lewat chat', keywords: 'pinjol ilegal rentenir ah long ancaman bunga hitam merah',
  judul: 'EMPRÉSTIMO\nILEGAL', sub: 'Suspeita de cobrar juros abusivos e ameaçar vítimas',
  poin: ['Cobra juros abusivos todo dia', 'Acessa seus contatos e expõe a vítima', 'Ameaça família e colegas de trabalho'],
  larangan: 'NÃO CEDA ÀS AMEAÇAS!', ajakan: 'DENUNCIE E COMPARTILHE!', corak: ['garis', 'rgba(255,255,255,.035)'],
  f: { judul: 'Anton' },
  c: {
    bg: '#141416', atas: '#a80f1c', judul: '#fff', sub: '#fff', l: '#fff', bingkai: '#fff', stiker: '#a80f1c', bukti: '#fff', buktiTeks: '#141416', lingkar: '#141416',
    balon1: '#34343a', balon2: '#c41424', teks1: '#fff', teks2: '#fff', larangan: '#fff', laranganTeks: '#a80f1c', kaki: '#fff', kakiKepala: '#ff6b76',
    ajakan: '#c41424', ajakanTeks: '#fff', plat: '#141416', platTepi: '#fff',
    art: { a: '#e01e30', b: '#77777f', d: '#4a4a52', l: '#fff' },
  },
});
