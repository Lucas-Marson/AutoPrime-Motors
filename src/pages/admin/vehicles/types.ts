import { z } from 'zod';

export const vehicleSchema = z.object({
  brand: z.string().min(1, 'Marca obrigatória'),
  name: z.string().min(1, 'Modelo obrigatório'),
  version: z.string().min(1, 'Versão obrigatória'),
  type: z.string().min(1, 'Tipo obrigatório'),
  year_manufacture: z
    .number({ invalid_type_error: 'Ano inválido' })
    .min(1990)
    .max(new Date().getFullYear() + 1),
  year_model: z
    .number({ invalid_type_error: 'Ano inválido' })
    .min(1990)
    .max(new Date().getFullYear() + 2),
  price: z.number({ invalid_type_error: 'Preço inválido' }).min(1, 'Preço obrigatório'),
  mileage: z.number({ invalid_type_error: 'KM inválido' }).min(0),
  engine: z.string().min(1, 'Motor obrigatório'),
  transmission: z.string().min(1, 'Câmbio obrigatório'),
  color: z.string().min(1, 'Cor obrigatória'),
  fuel: z.string().min(1, 'Combustível obrigatório'),
  description: z.string().optional(),
  tag: z.string().optional(),
  status: z.enum(['active', 'reserved', 'sold', 'inactive']),
  is_featured: z.boolean(),
  seller_name: z.string().optional(),
  internal_notes: z.string().optional(),
});

export type VehicleFormData = z.infer<typeof vehicleSchema>;

export interface PhotoItem {
  id: string;
  url: string;
  file?: File;
  isNew?: boolean;
}

export const VEHICLE_TYPES = ['SUV', 'Sedan', 'Hatch', 'Pickup', 'Elétrico', 'Conversível', 'Minivan', 'Caminhonete'];
export const TRANSMISSIONS = ['Manual 5 marchas', 'Manual 6 marchas', 'Automático 6 marchas', 'Automático 7 marchas', 'Automático 8 marchas', 'Automático 9 marchas', 'CVT', 'DCT'];
export const FUELS = ['Flex', 'Gasolina', 'Etanol', 'Diesel', 'Elétrico', 'Híbrido', 'GNV'];
export const BRANDS = ['Acura', 'Alfa Romeo', 'Audi', 'BMW', 'Caoa Chery', 'Chevrolet', 'Citroën', 'Fiat', 'Ford', 'GWM', 'Honda', 'Hyundai', 'Jaguar', 'Jeep', 'Kia', 'Land Rover', 'Lexus', 'Maserati', 'Mercedes-Benz', 'Mitsubishi', 'Nissan', 'Peugeot', 'Porsche', 'RAM', 'Renault', 'Subaru', 'Toyota', 'Volkswagen', 'Volvo'];
export const COMMON_OPTIONALS = [
  'Teto Solar', 'Teto Solar Panorâmico', 'Bancos em Couro', 'Câmera de Ré', 'Câmera 360°',
  'Sensor de Estacionamento', 'Piloto Automático', 'Piloto Automático Adaptativo',
  'Frenagem Autônoma', 'Alerta de Ponto Cego', 'Apple CarPlay', 'Android Auto',
  'Carregador Wireless', 'Faróis LED', 'Faróis Full LED', 'Faróis Laser',
  'Rodas 16"', 'Rodas 17"', 'Rodas 18"', 'Rodas 19"', 'Rodas 20"',
  'Ar-condicionado Digital', 'Ar-condicionado Bi-zona', 'Som Premium',
  'Som Harman Kardon', 'Som Alpine', 'Som Bose', '4x4', '4x4 Inteligente',
  'Suspensão Adaptativa', 'Direção Elétrica', 'Freios ABS', 'Controle de Estabilidade',
];
export const STATUS_OPTIONS = [
  { value: 'active', label: 'Ativo', color: 'text-green-600', bg: 'bg-green-50' },
  { value: 'reserved', label: 'Reservado', color: 'text-amber-600', bg: 'bg-amber-50' },
  { value: 'sold', label: 'Vendido', color: 'text-gray-500', bg: 'bg-gray-100' },
  { value: 'inactive', label: 'Inativo', color: 'text-red-500', bg: 'bg-red-50' },
] as const;
