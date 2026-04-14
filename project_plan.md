# AutoCatalog — Plataforma White-Label para Catálogos de Veículos

## 1. Descrição do Projeto

Plataforma SaaS white-label para criação de catálogos digitais de lojas de veículos. Permite que concessionárias e revendas tenham seu próprio catálogo online com identidade visual personalizada, painel administrativo e geração de leads via WhatsApp.

**Modelo de negócio:** White-label multi-tenant — cada loja é um tenant isolado com sua própria identidade visual, veículos e usuários.

**Público-alvo:** Concessionárias, revendas de veículos, lojas multimarcas.

**Valor central:** Catálogo digital bonito e rápido que gera leads via WhatsApp, com painel admin simples para o lojista gerenciar tudo.

---

## 2. Estrutura de Páginas

### Catálogo Público
- `/` — Catálogo público (home com busca, categorias, banners, destaques)
- `/veiculo/:id` — Detalhe do veículo (galeria, specs, CTA WhatsApp)
- `/categoria/:slug` — Lista completa por categoria

### Painel Administrativo
- `/admin` — Redirect para login ou dashboard
- `/admin/login` — Login do administrador
- `/admin/dashboard` — Dashboard com métricas
- `/admin/veiculos` — Tabela de veículos
- `/admin/veiculos/novo` — Formulário novo veículo
- `/admin/veiculos/:id/editar` — Formulário editar veículo
- `/admin/configuracoes` — Configurações da loja

---

## 3. Funcionalidades Principais

### Catálogo Público
- [x] Header fixo com logo, nome da loja, avaliação e total de veículos
- [x] Busca por texto em tempo real
- [x] Categorias com scroll horizontal
- [x] Banner carrossel automático
- [x] Seção "Destaques"
- [x] Seções por categoria
- [x] Card pequeno (foto, tag, preço, nome, ano, km)
- [x] Card grande (foto maior, specs com ícones, botão WhatsApp)
- [x] Página de detalhe com galeria swipe
- [x] CTA fixo (ligar + WhatsApp com mensagem pré-preenchida)
- [x] Identidade visual configurável por loja (cores, logo, nome)

### Painel Administrativo
- [x] Login por email e senha (Supabase Auth)
- [x] Dashboard com métricas (total, ativos, inativos, visualizações, cliques WhatsApp)
- [x] Tabela de veículos com filtros e ações
- [x] Formulário completo de veículo
- [x] Upload múltiplo de fotos com drag-and-drop
- [x] Configurações da loja (nome, logo, cores, WhatsApp, banners)
- [x] Isolamento por store_id (cada admin vê apenas sua loja)

---

## 4. Modelo de Dados (Supabase)

### Tabela: stores
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| name | text | Nome da loja |
| slug | text | Slug único para URL |
| logo_url | text | URL do logo |
| whatsapp | text | Número WhatsApp |
| primary_color | text | Cor primária (hex) |
| secondary_color | text | Cor secundária (hex) |
| phone | text | Telefone opcional |
| address | text | Endereço opcional |
| description | text | Descrição institucional |
| rating | numeric | Avaliação (1-5) |
| favicon_url | text | URL do favicon |
| created_at | timestamptz | Data criação |

### Tabela: store_users
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| store_id | uuid | FK → stores |
| user_id | uuid | FK → auth.users |
| role | text | 'admin' ou 'seller' |
| created_at | timestamptz | Data criação |

### Tabela: vehicles
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| store_id | uuid | FK → stores |
| brand | text | Marca |
| name | text | Nome/modelo |
| version | text | Versão |
| type | text | Tipo (SUV, Sedan, etc.) |
| year_manufacture | int | Ano fabricação |
| year_model | int | Ano modelo |
| price | numeric | Preço |
| mileage | int | Quilometragem |
| engine | text | Motor |
| transmission | text | Câmbio |
| color | text | Cor |
| fuel | text | Combustível |
| description | text | Descrição |
| tag | text | Tag opcional (Destaque, Novo, etc.) |
| status | text | 'active', 'reserved', 'sold', 'inactive' |
| is_featured | boolean | Destaque na home |
| seller_name | text | Vendedor responsável |
| internal_notes | text | Observações internas |
| sort_order | int | Ordem de exibição |
| created_at | timestamptz | Data criação |
| updated_at | timestamptz | Data atualização |

### Tabela: vehicle_photos
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| vehicle_id | uuid | FK → vehicles |
| store_id | uuid | FK → stores |
| url | text | URL da foto |
| sort_order | int | Ordem (0 = capa) |
| created_at | timestamptz | Data criação |

### Tabela: vehicle_optionals
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| vehicle_id | uuid | FK → vehicles |
| store_id | uuid | FK → stores |
| name | text | Nome do opcional |

### Tabela: banners
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| store_id | uuid | FK → stores |
| image_url | text | URL da imagem |
| title | text | Título opcional |
| subtitle | text | Subtítulo opcional |
| link_url | text | Link opcional |
| sort_order | int | Ordem |
| active | boolean | Ativo/inativo |
| created_at | timestamptz | Data criação |

### Tabela: vehicle_metrics
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | uuid | PK |
| vehicle_id | uuid | FK → vehicles |
| store_id | uuid | FK → stores |
| event_type | text | 'view', 'whatsapp_click', 'phone_click' |
| created_at | timestamptz | Data do evento |

---

## 5. Integrações e Backend

- **Supabase Auth:** Login/registro de admins, sessão persistente
- **Supabase Database:** Todas as tabelas acima com RLS
- **Supabase Storage:** Upload de fotos de veículos, logos, banners
- **Row Level Security:** Isolamento total por store_id

### Políticas RLS Principais
- `stores`: leitura pública; escrita apenas pelo próprio admin
- `vehicles`: leitura pública (status=active); escrita apenas pelo admin da loja
- `vehicle_photos`: leitura pública; escrita apenas pelo admin da loja
- `banners`: leitura pública (active=true); escrita apenas pelo admin da loja
- `vehicle_metrics`: inserção pública (anônima); leitura apenas pelo admin da loja
- `store_users`: leitura/escrita apenas pelo próprio usuário

---

## 6. Plano de Desenvolvimento

### Fase 1: Catálogo Público (ATUAL)
- **Objetivo:** Criar o catálogo público completo com mock data
- **Entregáveis:**
  - Home do catálogo (header, busca, categorias, banners, destaques, seções)
  - Página de detalhe do veículo
  - Identidade visual white-label configurável
  - Dados mock realistas

### Fase 2: Autenticação Admin
- **Objetivo:** Login/logout do painel administrativo
- **Entregáveis:**
  - Página de login
  - Proteção de rotas admin
  - Integração Supabase Auth

### Fase 3: Painel Administrativo
- **Objetivo:** Dashboard, gestão de veículos e configurações
- **Entregáveis:**
  - Dashboard com métricas
  - Tabela de veículos com ações
  - Formulário de veículo completo
  - Configurações da loja

### Fase 4: Supabase + RLS
- **Objetivo:** Conectar tudo ao banco real
- **Entregáveis:**
  - Schema SQL completo
  - Políticas RLS
  - Substituição de mock data por dados reais
  - Upload de fotos via Supabase Storage
