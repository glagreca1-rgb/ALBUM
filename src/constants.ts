import { Sticker, StickerType, AlbumPage } from './types';

const getGoogleDriveUrl = (id: string) => {
  // Using the thumbnail endpoint which is more reliable for embedding in iframes
  return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
};

export const PAGES: AlbumPage[] = [
  {
    id: 1,
    title: 'La Squadra',
    description: 'I protagonisti del Tivoli Swimming Club.',
    stickerRange: [1, 20],
  },
  {
    id: 2,
    title: 'La Squadra Matta',
    description: 'I momenti più divertenti e pazzi del club.',
    stickerRange: [21, 40],
  },
  {
    id: 3,
    title: 'Le Foto',
    description: 'Gli scatti più belli della stagione.',
    stickerRange: [41, 50],
  },
];

const generateStickers = (): Sticker[] => {
  const stickers: Sticker[] = [];

  for (let i = 1; i <= 50; i++) {
    let type = StickerType.NORMAL;
    let name = `Figurina ${i}`;
    let description = '';
    let page = 0;
    let imageUrl: string | undefined = undefined;

    if (i >= 1 && i <= 20) {
      page = 1;
      if (i === 1) {
        type = StickerType.NORMAL;
        name = 'DAMIANO CARLONI';
        description = 'Il simbolo della tenacia del club.';
        imageUrl = getGoogleDriveUrl('18fk3E8ekDiyojHrvxgap-yLRK9Qcpkpf');
      } else if (i === 2) {
        name = 'PIETRO BONACCI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1Rj6CJF_voT-xaZEzMs_jewBi_7-nGh7Q');
      } else if (i === 3) {
        type = StickerType.HOLOGRAPHIC;
        name = 'ALESSANDRO CERVELLI';
        description = 'La guida della squadra in acqua.';
        imageUrl = getGoogleDriveUrl('1CcKvJS5dYrIM2MEmfndeKHY1BWTKA6NV');
      } else if (i === 4) {
        name = 'OSKAR COMODINI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1SqOjOJMjhuwexzxioAeuW6dWKynQepuP');
      } else if (i === 5) {
        name = 'ACHILLE COPPOLA';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1TAXoMH4NbSPDCGCR7__ePueICEsDs-Sb');
      } else if (i === 6) {
        name = 'MATTIA DI GIUSEPPE';
        description = 'Il primo baluardo della difesa.';
        imageUrl = getGoogleDriveUrl('1Cw1Kr35crte95oyXRSYD_oeUIlNWLhw8');
      } else if (i === 7) {
        name = 'ALESSANDRO HALLAQ';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('12fFn8igDTyPM9DugyBV4FIjP6BshLbwo');
      } else if (i === 8) {
        type = StickerType.HOLOGRAPHIC;
        name = "MATIAS LA GRECA";
        description = 'Un muro invalicabile.';
        imageUrl = getGoogleDriveUrl('1I5ysX-j5Xo0xMs2gU76yVHxH0R-YaOtZ');
      } else if (i === 9) {
        name = 'ALESSANDRO VALENTINI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1ZCnEuvtI-Gbx2xI-cmsde8xoUN9rrpod');
      } else if (i === 10) {
        name = 'ANDREI RAUTA RAZVAN';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1McycMeQnCapMOVduOaJx6Hz0IEQCKEkV');
      } else if (i === 11) {
        name = 'VALERIO ROSELLINA';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('17o5hggBNexq4Yx4RAlmopCf_tGRZk-92');
      } else if (i === 12) {
        name = 'CARLO TAFANI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('14ET9g9PZqC3zg7LhWLp6TxvdnnJuHQ6Y');
      } else if (i === 13) {
        type = StickerType.HOLOGRAPHIC;
        name = 'LUCA TROISI';
        description = 'Il terrore dei portieri avversari.';
        imageUrl = getGoogleDriveUrl('1oPV17coqV8GeCIeC1rixBSCKmRjaHrWZ');
      } else if (i === 14) {
        name = 'SAMUELE RANDO';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1Byd33mLbtq3FZQbXoEMcl0RYoCrDwqlf');
      } else if (i === 15) {
        type = StickerType.GOLD;
        name = 'IGOR SUNZINI';
        description = 'La mente dietro ogni vittoria.';
        imageUrl = getGoogleDriveUrl('12RlTCZnHgvEnlxwTQuOQYARa8bLWq5Y1');
      } else if (i === 16) {
        name = 'CHRISTIAN ANDREOLI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1TdGHxwQBQyzaLh6AkEjj8z2g9HrVrj7O');
      } else if (i === 17) {
        name = 'CRISTIAN PIETRINI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1EBN-CWtbN6wyL6_ki9NU2ZOOjgNkBCDO');
      } else if (i === 18) {
        name = 'DANIEL SERGI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1lWGF8Hzj03CUF6U7GaUg06sw_GtEfuJv');
      } else if (i === 19) {
        name = 'FEDERICO ALIMONTI';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('1ynJqbkyWPMkV5y0ADSHjc4Xy5P6rCTNH');
      } else if (i === 20) {
        name = 'ALESSIO DI ROMANO';
        description = 'Un pilastro della squadra.';
        imageUrl = getGoogleDriveUrl('14WL8XyFoetbBPfXLpOcGFQmhv8r9FOx6');
      } else {
        name = `Atleta ${i}`;
        description = 'Un pilastro della squadra.';
      }
    } else if (i >= 21 && i <= 40) {
      page = 2;
      if (i === 21) {
        name = 'Matto 21';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1zxw_5dRE5OXqowXts5O7QDhx8IgXR0d9');
      } else if (i === 22) {
        name = 'Matto 22';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1PjtApvG4L2kbGlAcLTWYuqy10-BWr99A');
      } else if (i === 23) {
        name = 'Matto 23';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1-iX_dFI5HpPoajr9Jp_hnTEtMWCevjf6');
      } else if (i === 24) {
        name = 'Matto 24';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1Gfxh7x8kpVbKAl2GYS1dfmJwTFXFIwHL');
      } else if (i === 25) {
        name = 'Matto 25';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1wFX1DLiwszASgMnc-_aR5DIL_ZNNaEZd');
      } else if (i === 26) {
        name = 'Matto 26';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1cDhn24ZMAvh5naT9LOEZxYqrPLKr3bDL');
      } else if (i === 27) {
        name = 'Matto 27';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1Op6Zi8nUb7L8OHXl18d84GSTefeAUVlc');
      } else if (i === 28) {
        name = 'Matto 28';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1FRWsgGj2Vin97aeQwT7748yj4qxMeIBi');
      } else if (i === 29) {
        name = 'Matto 29';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('158lPJRYdDPEkO2f8S_XnC_yqDLCIebiQ');
      } else if (i === 30) {
        name = 'Matto 30';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1bJp_0xRlFaKJKdrClw2CupWOIQ2xy7tN');
      } else if (i === 31) {
        name = 'Matto 31';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1SPw2Qs8Op_buFMTAxZXcn0wf1iqogKSM');
      } else if (i === 32) {
        name = 'Matto 32';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1DMT3FRp_vqGDYRKvTHCBIi5kHh9mxtna');
      } else if (i === 33) {
        name = 'Matto 33';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1I7Zs0NMhU01ZpRjiFqe1FtwrDatsZGu2');
      } else if (i === 34) {
        name = 'Matto 34';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1Et1toYmxewTWNyM_ytd5s5DW8fBrbBKf');
      } else if (i === 35) {
        name = 'Matto 35';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1g1kIVoQLVlYC5v4Ds_jSwY0wTE3cPwIN');
      } else if (i === 36) {
        name = 'Matto 36';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1UZ67i2u7AHey3kyQ3cIIKvDtEr49sDSC');
      } else if (i === 37) {
        name = 'Matto 37';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1FOQ_7PcAS2uI6MHWP1vosrvPdKATbL9u');
      } else if (i === 38) {
        name = 'Matto 38';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1ivungj98kHoOquQJbbWWwpwuoPuhxVDy');
      } else if (i === 39) {
        name = 'Matto 39';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1l4RZNDEah1dPXqqCjE6HWqmKcLZrVfym');
      } else if (i === 40) {
        name = 'Matto 40';
        description = 'Un momento di pura follia in acqua!';
        imageUrl = getGoogleDriveUrl('1k5FbR1r5ob0Ur_ZLeieI9PfitL1szPtx');
      } else {
        name = `Matto ${i}`;
        description = 'Un momento di pura follia in acqua!';
      }
    } else if (i >= 41 && i <= 50) {
      page = 3;
      if (i === 41) {
        type = StickerType.PUZZLE;
        name = 'Lo stemma del club';
        description = 'L\'anima del Tivoli Swimming Club.';
        imageUrl = getGoogleDriveUrl('1_zjBCd1092__l3iHA_QgGtDqvU9Lf2YC');
      } else if (i === 42) {
        name = 'Scatto 42';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1I5RwJ3hZ6Ig3P_fqYuxUdrSCTG84K519');
      } else if (i === 43) {
        name = 'Scatto 43';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1l3R46WJLQqj_vX5mfWsjJSrZ4FmH1S5W');
      } else if (i === 44) {
        name = 'Scatto 44';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('12lJ75kkUpLTBbdY0pPIfLKT-2HpOhoIm');
      } else if (i === 45) {
        name = 'Scatto 45';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1AoSd3czcz1qbrO0mCkJEBLIs05S5qbQT');
      } else if (i === 46) {
        name = 'Scatto 46';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1g3rOq_LwCOcEYlDg0XLPjWkUNz-LGaPz');
      } else if (i === 47) {
        name = 'Scatto 47';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1E29GUWkSoxRqTmbXHo7M5q-nDbTzKnTj');
      } else if (i === 48) {
        name = 'Scatto 48';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1dW5khGYRWrxCu1ZH3UKtrpLwU506riVW');
      } else if (i === 49) {
        name = 'Scatto 49';
        description = 'Un ricordo indelebile.';
        imageUrl = getGoogleDriveUrl('1bqL-39g2CvI_SsmYwmF-PtSW9STvnusr');
      } else if (i === 50) {
        type = StickerType.GOLD;
        name = 'Foto di Classe';
        description = 'Tutti insieme per la vittoria.';
        imageUrl = getGoogleDriveUrl('1-zBrDSzMvSeKrqDjazFOuP0poWy_zdkV');
      } else {
        name = `Scatto ${i}`;
        description = 'Un ricordo indelebile.';
      }
    }

    stickers.push({ id: i, name, type, description, page, imageUrl });
  }
  return stickers;
};

export const STICKERS = generateStickers();
