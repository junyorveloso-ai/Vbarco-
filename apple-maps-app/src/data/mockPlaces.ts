export interface Place {
  id: string;
  name: string;
  address: string;
  category: string;
  coordinate: {
    latitude: number;
    longitude: number;
  };
}

export const mockPlaces: Place[] = [
  {
    id: '1',
    name: 'Starbucks Coffee',
    address: 'Av. Paulista, 1578 - São Paulo',
    category: 'Café',
    coordinate: {
      latitude: -23.5629,
      longitude: -46.6544,
    },
  },
  {
    id: '2',
    name: 'Parque Ibirapuera',
    address: 'Av. Pedro Álvares Cabral - São Paulo',
    category: 'Parque',
    coordinate: {
      latitude: -23.5875,
      longitude: -46.6577,
    },
  },
  {
    id: '3',
    name: 'Museu de Arte de São Paulo',
    address: 'Av. Paulista, 1578 - São Paulo',
    category: 'Museu',
    coordinate: {
      latitude: -23.5614,
      longitude: -46.6558,
    },
  },
  {
    id: '4',
    name: 'Shopping Iguatemi',
    address: 'Av. Brigadeiro Faria Lima, 2232',
    category: 'Shopping',
    coordinate: {
      latitude: -23.5773,
      longitude: -46.6890,
    },
  },
  {
    id: '5',
    name: 'Teatro Municipal',
    address: 'Praça Ramos de Azevedo - São Paulo',
    category: 'Teatro',
    coordinate: {
      latitude: -23.5451,
      longitude: -46.6370,
    },
  },
  {
    id: '6',
    name: 'Mercado Municipal',
    address: 'Rua da Cantareira, 306 - São Paulo',
    category: 'Mercado',
    coordinate: {
      latitude: -23.5407,
      longitude: -46.6300,
    },
  },
  {
    id: '7',
    name: 'Estádio do Morumbi',
    address: 'Praça Roberto Gomes Pedrosa, 1 - São Paulo',
    category: 'Estádio',
    coordinate: {
      latitude: -23.6001,
      longitude: -46.7206,
    },
  },
  {
    id: '8',
    name: 'Pinacoteca do Estado',
    address: 'Praça da Luz, 2 - São Paulo',
    category: 'Museu',
    coordinate: {
      latitude: -23.5341,
      longitude: -46.6339,
    },
  },
];
