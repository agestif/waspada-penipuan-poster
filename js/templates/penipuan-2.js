'use strict';
/* Desain bertema penipuan sehari-hari, bagian 2. Teks Portugis; Melayunya di js/lang-ms-2.js. */
POSTER_KIT.define({
  id: 'aluguel-falso', name: 'Sewa Rumah Palsu', tema: 'penipuan', susunan: 'kanan', art: 'rumah', tanda: 'ketupat',
  desc: 'Rumah sewa atau liburan yang bukan miliknya', keywords: 'sewa rumah kos villa liburan kunci bata krem',
  judul: 'ALUGUEL\nFALSO', sub: 'Suspeita de anunciar imóvel que não lhe pertence',
  poin: ['Usa fotos de imóveis de outras pessoas', 'Pede reserva antes da visita', 'Some no dia da entrega das chaves'],
  larangan: 'VISITE ANTES DE PAGAR!',
  f: { judul: 'Alfa Slab One' }, stiker: { fontSize: 62 },
  c: {
    bg: '#fdf1dd', atas: '#a63a22', judul: '#fdf1dd', sub: '#ffe0b8', l: '#fff', bingkai: '#22433f', stiker: '#22433f', bukti: '#22433f', buktiTeks: '#fdf1dd',
    panel: '#f5d9ae', kepala: '#8a2c17', isi: '#2b1c14', tanda: '#a63a22', larangan: '#22433f', laranganTeks: '#fdf1dd', kaki: '#2b1c14', kakiKepala: '#8a2c17',
    ajakan: '#a63a22', ajakanTeks: '#fff', plat: '#22433f',
    art: { a: '#e5a03c', b: '#22433f', d: '#33150c', l: '#fdf1dd' },
  },
});
POSTER_KIT.define({
  id: 'golpe-amor', name: 'Penipuan Asmara', tema: 'penipuan', susunan: 'tengah', art: 'hati', tanda: 'ketupat',
  desc: 'Pura-pura cinta lalu minta uang', keywords: 'asmara cinta pacar online hati love scam merah muda',
  judul: 'GOLPE DO AMOR', sub: 'Suspeita de fingir romance para pedir dinheiro',
  poin: ['Declara amor em poucos dias', 'Nunca aparece em chamada de vídeo', 'Inventa emergência e pede dinheiro'],
  larangan: 'QUEM AMA NÃO PEDE TRANSFERÊNCIA!', ajakan: 'DENUNCIE E COMPARTILHE!',
  f: { judul: 'Playfair Display' }, stiker: { fontSize: 70 },
  c: {
    bg: '#f9c9d2', atas: '#a10f35', judul: '#fff', sub: '#ffdbe2', l: '#fff', bingkai: '#fff', stiker: '#a10f35', bukti: '#a10f35', buktiTeks: '#fff',
    panel: '#fff', kepala: '#a10f35', isi: '#3b0a18', tanda: '#a10f35', larangan: '#a10f35', laranganTeks: '#fff',
    ajakan: '#3b0a18', ajakanTeks: '#fff', plat: '#3b0a18',
    art: { a: '#d8183f', b: '#a10f35', d: '#3b0a18', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'historia-falsa', name: 'Pinjam dengan Cerita Palsu', tema: 'penipuan', susunan: 'koran', art: 'topeng', tanda: 'silang',
  desc: 'Cerita sedih yang sama ke banyak orang', keywords: 'pinjam uang cerita palsu teman saudara topeng koran hitam putih merah',
  judul: 'PEDIU COM\nHISTÓRIA FALSA', sub: 'Suspeita de enganar várias pessoas com o mesmo pedido',
  poin: ['Conta doença ou acidente que não existe', 'Repete a mesma história a várias pessoas', 'Troca de número depois de receber'],
  larangan: 'CONFIRME A HISTÓRIA ANTES DE AJUDAR!',
  f: { judul: 'Anton', isi: 'Archivo Narrow', tebal: 600 },
  c: {
    bg: '#f1f1ee', d: '#111', judul: '#111', sub: '#3a3a3a', l: '#fff', bingkai: '#111', stiker: '#c4161c', bukti: '#c4161c', buktiTeks: '#fff',
    kepala: '#c4161c', isi: '#111', tanda: '#c4161c', larangan: '#111', laranganTeks: '#fff', kaki: '#111', kakiKepala: '#c4161c',
    ajakan: '#c4161c', ajakanTeks: '#fff', plat: '#111',
    art: { a: '#c4161c', b: '#5aa0d8', d: '#111', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'vaquinha-falsa', name: 'Donasi dan Arisan Palsu', tema: 'penipuan', susunan: 'tengah', art: 'toples', tanda: 'silang',
  desc: 'Uang yang dikumpulkan dibawa kabur', keywords: 'donasi arisan sumbangan derma patungan toples toska',
  judul: 'VAQUINHA FALSA', sub: 'Suspeita de arrecadar dinheiro e ficar com o valor',
  poin: ['Usa foto e história sem autorização', 'Não mostra nota nem presta contas', 'Pede urgência e evita perguntas'],
  larangan: 'DOE SÓ PARA QUEM VOCÊ CONFIRMOU!', ajakan: 'DENUNCIE E COMPARTILHE!', corak: ['titik', 'rgba(7,82,79,.10)'],
  f: { judul: 'Alfa Slab One' }, stiker: { fontSize: 54 },
  c: {
    bg: '#c9ece4', atas: '#07524f', judul: '#ffe9a8', sub: '#fff', l: '#fff', bingkai: '#07524f', stiker: '#d63a26', bukti: '#07524f', buktiTeks: '#fff',
    panel: '#07524f', kepala: '#ffe9a8', isi: '#fff', tanda: '#d63a26', larangan: '#d63a26', laranganTeks: '#fff',
    ajakan: '#07524f', ajakanTeks: '#ffe9a8', plat: '#07524f', platNama: '#ffe9a8',
    art: { a: '#f0b429', b: '#d63a26', d: '#063a38', l: '#fff' },
  },
});
POSTER_KIT.define({
  id: 'falso-parente', name: 'Keluarga Palsu di WhatsApp', tema: 'penipuan', susunan: 'obrolan', art: 'obrolan',
  desc: 'Menyamar jadi keluarga dengan nomor baru', keywords: 'whatsapp keluarga nomor baru mama papa menyamar chat hijau',
  judul: 'FALSO PARENTE\nNO WHATSAPP', sub: 'Suspeita de se passar por familiar para pedir dinheiro',
  poin: ['"Oi, troquei de número. Salva este novo!"', '"Preciso pagar uma conta urgente hoje."', '"Depois eu te devolvo, confia em mim."'],
  larangan: 'LIGUE PARA O NÚMERO ANTIGO!', ajakan: 'DENUNCIE E COMPARTILHE!', corak: ['titik', 'rgba(11,82,66,.07)'],
  f: { judul: 'Archivo Black' }, stiker: { fontSize: 64 },
  c: {
    bg: '#ece4d8', atas: '#0b5242', judul: '#fff', sub: '#c9f2df', l: '#fff', bingkai: '#fff', stiker: '#c9252d', bukti: '#0b5242', buktiTeks: '#fff', lingkar: '#c9f2df',
    balon1: '#fff', balon2: '#c8f0b8', teks1: '#14231e', teks2: '#14231e', larangan: '#c9252d', laranganTeks: '#fff', kaki: '#14231e', kakiKepala: '#0b5242',
    ajakan: '#0b5242', ajakanTeks: '#fff', plat: '#0b2e26',
    art: { a: '#c9252d', b: '#0b5242', d: '#0b2e26', l: '#fff' },
  },
});
