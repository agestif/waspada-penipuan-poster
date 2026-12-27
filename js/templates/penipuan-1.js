'use strict';
/* Desain bertema penipuan sehari-hari, bagian 1. Teks Portugis; Melayunya di js/lang-ms-2.js. */
POSTER_KIT.define({
  id: 'loja-falsa', name: 'Toko Online Palsu', tema: 'penipuan', susunan: 'kiri', art: 'toko', tanda: 'silang',
  desc: 'Bayar dulu, barang tidak pernah datang', keywords: 'toko online belanja olshop murah merah muda',
  judul: 'LOJA ONLINE\nFALSA', sub: 'Suspeita de receber pagamento e não entregar nada',
  poin: ['Anuncia preço muito abaixo do mercado', 'Só aceita pagamento por transferência', 'Apaga comentários e troca de perfil'],
  larangan: 'PREÇO BAIXO DEMAIS É ISCA!', corak: ['titik', 'rgba(209,16,108,.10)'],
  f: { judul: 'Luckiest Guy' }, stiker: { fontSize: 72 },
  c: {
    bg: '#fff0f6', atas: '#d1106c', judul: '#fff', sub: '#fff', l: '#fff', bingkai: '#d1106c', stiker: '#2b0a3d', bukti: '#ffd400', buktiTeks: '#2b0a3d',
    panel: '#fff', kepala: '#d1106c', isi: '#2b0a3d', tanda: '#d1106c', larangan: '#ffd400', laranganTeks: '#2b0a3d', kaki: '#2b0a3d', kakiKepala: '#d1106c',
    ajakan: '#2b0a3d', ajakanTeks: '#ffd400', plat: '#2b0a3d',
    art: { a: '#ffd400', b: '#ff5fa2', d: '#2b0a3d', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'comprovante-falso', name: 'Bukti Transfer Palsu', tema: 'penipuan', susunan: 'dokumen', art: 'struk', tanda: 'silang', sobek: true,
  desc: 'Struk editan untuk mengambil barang', keywords: 'bukti transfer struk editan pix resit kertas',
  judul: 'COMPROVANTE\nFALSO', sub: 'Suspeita de enviar comprovante editado para levar produtos',
  poin: ['Envia comprovante editado ou agendado', 'Tem pressa para levar o produto', 'O dinheiro nunca entra na conta'],
  larangan: 'CONFIRA O SALDO ANTES DE ENTREGAR!', cap: '#c81e1e', corak: ['garis', 'rgba(255,255,255,.04)'],
  f: { judul: 'Special Elite', isi: 'Barlow' }, stiker: { fontSize: 68 },
  c: {
    bg: '#22343b', kertas: '#fdfdf8', judul: '#1a1a1a', sub: '#3a3a3a', l: '#fff', d: '#1a1a1a', bingkai: '#1a1a1a', stiker: '#c81e1e', bukti: '#c81e1e', buktiTeks: '#fff',
    kepala: '#c81e1e', isi: '#1a1a1a', tanda: '#c81e1e', larangan: '#fdfdf8', laranganTeks: '#c81e1e', kaki: '#1a1a1a',
    ajakan: '#1a1a1a', ajakanTeks: '#fff', plat: '#1a1a1a',
    art: { a: '#2f9a5d', b: '#c81e1e', d: '#1a1a1a', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'nao-entrega', name: 'Barang Tidak Dikirim', tema: 'penipuan', susunan: 'koran', art: 'paket', tanda: 'ketupat',
  desc: 'Sudah bayar, barangnya tidak ada', keywords: 'barang tidak dikirim paket jual beli marketplace kardus cokelat',
  judul: 'PAGOU E\nNÃO RECEBEU', sub: 'Suspeita de vender produto que não existe',
  poin: ['Usa fotos copiadas de outros anúncios', 'Pede sinal para reservar o produto', 'Inventa desculpas e depois bloqueia'],
  larangan: 'VEJA O PRODUTO ANTES DE PAGAR!',
  f: { judul: 'Alfa Slab One', isi: 'Barlow' }, stiker: { fontSize: 62 },
  c: {
    bg: '#d8ab72', d: '#2a1a0c', judul: '#2a1a0c', sub: '#3a2410', l: '#fff', bingkai: '#fff6e8', stiker: '#a5281b', bukti: '#2a1a0c', buktiTeks: '#fff6e8',
    kepala: '#7d1a10', isi: '#2a1a0c', tanda: '#a5281b', larangan: '#2a1a0c', laranganTeks: '#ffd89a', kaki: '#2a1a0c', kakiKepala: '#7d1a10',
    ajakan: '#a5281b', ajakanTeks: '#fff', plat: '#2a1a0c',
    art: { a: '#b87f3f', b: '#a5281b', d: '#2a1a0c', l: '#f3d3a2' },
  },
});
POSTER_KIT.define({
  id: 'emprego-falso', name: 'Lowongan Kerja Palsu', tema: 'penipuan', susunan: 'kanan', art: 'koper', tanda: 'seru', panelTepi: '#0f45b8',
  desc: 'Lowongan yang minta bayaran', keywords: 'lowongan kerja loker gaji pelamar biru kuning',
  judul: 'FALSA VAGA\nDE EMPREGO', sub: 'Suspeita de cobrar por vaga que não existe',
  poin: ['Promete salário alto sem experiência', 'Cobra curso, uniforme ou exame', 'Coleta documentos para usar seus dados'],
  larangan: 'EMPREGO SÉRIO NÃO COBRA TAXA!',
  f: { judul: 'Oswald' }, stiker: { fontSize: 76 },
  c: {
    bg: '#fff', atas: '#0f45b8', judul: '#ffe04a', sub: '#fff', l: '#fff', bingkai: '#0f45b8', stiker: '#d22222', bukti: '#ffe04a', buktiTeks: '#0a2460',
    panel: '#fff', kepala: '#0f45b8', isi: '#101a33', tanda: '#0f45b8', larangan: '#ffe04a', laranganTeks: '#0a2460', kaki: '#101a33', kakiKepala: '#0f45b8',
    ajakan: '#0f45b8', ajakanTeks: '#fff', plat: '#0a2460', platNama: '#ffe04a',
    art: { a: '#e2a35c', b: '#d22222', d: '#0a2460', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'premio-falso', name: 'Hadiah Palsu', tema: 'penipuan', susunan: 'kiri', art: 'hadiah', tanda: 'silang', pita: 'miring', kuas: true,
  desc: 'Menang undian yang tidak pernah diikuti', keywords: 'hadiah undian giveaway menang ungu kuning',
  judul: 'PRÊMIO\nFALSO', sub: 'Suspeita de cobrar taxa por sorteio que não existe',
  poin: ['Avisa que você ganhou sem participar', 'Cobra frete ou imposto do prêmio', 'Usa o nome de uma marca conhecida'],
  larangan: 'PRÊMIO DE VERDADE NÃO SE PAGA!', corak: ['sinar', 'rgba(255,255,255,.06)'],
  f: { judul: 'Bangers' }, stiker: { fontSize: 86 },
  c: {
    bg: '#4a1a96', atas: '#ffcf1f', judul: '#d8162f', sub: '#2c0d60', l: '#fff', garis: '#fff', bingkai: '#fff', stiker: '#d8162f', bukti: '#ffcf1f', buktiTeks: '#2c0d60',
    panel: '#2c0d60', kepala: '#ffcf1f', isi: '#fff', tanda: '#d8162f', larangan: '#d8162f', laranganTeks: '#fff', kaki: '#fff', kakiKepala: '#ffcf1f',
    ajakan: '#ffcf1f', ajakanTeks: '#2c0d60', plat: '#2c0d60', platNama: '#ffcf1f',
    art: { a: '#7d3be0', b: '#d8162f', d: '#2c0d60', l: '#fff' },
  },
});
