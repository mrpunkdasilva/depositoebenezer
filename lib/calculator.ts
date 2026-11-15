export interface MaterialCalculado {
  produtoId: string;
  nome: string;
  quantidade: number;
  unidade: string;
  observacao: string;
}

interface Coeficiente {
  produtoId: string;
  nome: string;
  unidade: string;
  porM2: number;
  arredondarParaCima: boolean;
  observacao: string;
}

const COEFICIENTES: Coeficiente[] = [
  {
    produtoId: "tijolo-baiano-9-furos",
    nome: "Tijolo baiano 9 furos",
    unidade: "un",
    porM2: 17,
    arredondarParaCima: true,
    observacao: "Alvenaria de vedação com tijolo de 9 furos.",
  },
  {
    produtoId: "bloco-concreto-14x19x39",
    nome: "Bloco de concreto 14x19x39 cm",
    unidade: "un",
    porM2: 12.5,
    arredondarParaCima: true,
    observacao: "Alvenaria com bloco estrutural de concreto.",
  },
  {
    produtoId: "cimento-cp2-50kg",
    nome: "Cimento CP II 50 kg",
    unidade: "saco",
    porM2: 0.5,
    arredondarParaCima: true,
    observacao: "Estimativa para assentamento e pequenos reforços.",
  },
  {
    produtoId: "areia-media-m3",
    nome: "Areia média",
    unidade: "m³",
    porM2: 0.05,
    arredondarParaCima: false,
    observacao: "Estimativa de areia para argamassa de assentamento.",
  },
  {
    produtoId: "argamassa-ac-iii-20kg",
    nome: "Argamassa AC III 20 kg",
    unidade: "saco",
    porM2: 0.25,
    arredondarParaCima: true,
    observacao: "Estimativa para assentamento de cerâmica ou porcelanato.",
  },
];

export function calcularMateriais(
  areaM2: number,
  perdaPercentual = 10,
): MaterialCalculado[] {
  if (!Number.isFinite(areaM2) || areaM2 <= 0) {
    return [];
  }

  const perda = Math.max(0, perdaPercentual) / 100;
  const fator = 1 + perda;

  return COEFICIENTES.map((coeficiente) => {
    const bruto = Number((areaM2 * coeficiente.porM2 * fator).toFixed(6));
    const quantidade = coeficiente.arredondarParaCima
      ? Math.ceil(bruto)
      : Number(bruto.toFixed(2));

    return {
      produtoId: coeficiente.produtoId,
      nome: coeficiente.nome,
      quantidade,
      unidade: coeficiente.unidade,
      observacao: coeficiente.observacao,
    };
  });
}
