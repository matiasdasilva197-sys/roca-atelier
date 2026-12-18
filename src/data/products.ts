export type Product = {
  code: string; name: string; kind: string; dimensions: string; shape: string;
  installation: string; liters: string; url: string; status: string;
};

// Dados transcritos das páginas oficiais da Roca Brasil. A disponibilidade deve ser confirmada com a marca.
export const products: Product[] = [
  { code: 'A32768C620', name: 'Cuba de apoio em Fineceramic®', kind: 'Cuba de apoio', dimensions: '550 × 345 × 125 mm', shape: 'Retangular assimétrica', installation: 'Sobre o móvel', liters: '3,5 L', url: 'https://www.br.roca.com/produtos/cuba-apoio-fineceramic-32768C..0', status: 'Página oficial sinaliza produto descontinuado' },
  { code: 'A32768J620', name: 'Cuba de apoio redonda em Fineceramic®', kind: 'Cuba de apoio', dimensions: '370 × 370 × 125 mm', shape: 'Redonda', installation: 'Sobre o móvel', liters: '8 L', url: 'https://www.br.roca.com/produtos/cuba-apoio-redonda-fineceramic-32768J..0', status: 'Página oficial sinaliza produto descontinuado' },
  { code: 'A32768B000', name: 'Lavatório suspenso Fineceramic®', kind: 'Lavatório', dimensions: '1200 × 460 × 160 mm', shape: 'Retangular duplo', installation: 'Suspenso', liters: '6,8 L', url: 'https://www.br.roca.com/produtos/lavatorio-suspenso-fineceramic-32768B..0', status: 'Página oficial sinaliza produto descontinuado' },
  { code: 'A327687000', name: 'Lavatório suspenso Fineceramic®', kind: 'Lavatório', dimensions: '650 × 460 × 160 mm', shape: 'Retangular', installation: 'Suspenso', liters: '9 L', url: 'https://www.br.roca.com/produtos/lavatorio-suspenso-fineceramic-327687..0', status: 'Página oficial sinaliza produto descontinuado' },
];
