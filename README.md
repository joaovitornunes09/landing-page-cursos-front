# Landing Page Cursos - Frontend

Uma landing page moderna e responsiva, desenvolvida com React, TypeScript e Tailwind CSS. Este frontend integra-se perfeitamente com a API Laravel para fornecer uma solução completa de apresentação de cursos com conteúdo dinâmico, interatividade avançada e uma experiência de usuário otimizada.

## ✨ Principais Funcionalidades

### Funcionalidades Principais
- **Arquitetura Moderna**: Construída com React 18, TypeScript e Vite para performance otimizada
- **Design Responsivo**: Abordagem mobile-first com Tailwind CSS garantindo experiência perfeita em todos os dispositivos
- **Conteúdo Dinâmico**: Banner e informações que se adaptam baseados no curso selecionado
- **Sistema de Navegação**: Menu hamburger funcional com animações suaves e overlay interativo
- **Carrossel Interativo**: Cards clicáveis com animações hover avançadas e filtro automático
- **Scroll Inteligente**: Navegação suave ao topo da página ao selecionar novos cursos
- **Seções Informativas**: Accordions com informações detalhadas sobre cursos, módulos e investimento
- **Componentização**: Arquitetura modular com componentes reutilizáveis e hooks customizados

### Destaques Técnicos
- **Segurança de Tipos**: Integração completa com TypeScript e definições de tipos abrangentes
- **Hooks Customizados**: Gerenciamento de estado otimizado com hooks especializados
- **Integração com API**: Cliente HTTP robusto com tratamento de erros e loading states
- **Biblioteca de Componentes**: Componentes UI customizados baseados em Radix UI
- **Animações Fluidas**: Transições suaves e efeitos hover polidos para melhor UX

## 🚀 Início Rápido

### Pré-requisitos
- Docker e Docker Compose
- Git

### Instalação

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/joaovitornunes09/landing-page-cursos-front.git
   cd landing-page-cursos-front
   ```

2. **Configure o ambiente:**
   ```bash
   cp .env.example .env
   ```

   Edite o arquivo `.env` com suas configurações:
   ```env
   VITE_API_BASE_URL=http://localhost:8005/api
   VITE_API_PORT=8005
   ```

3. **Inicie a aplicação:**
   ```bash
   docker-compose up -d --build
   ```

4. **Acesse a aplicação:**
   Abra seu navegador e navegue para `http://localhost:5177`

### Scripts de Desenvolvimento

- `npm run dev` - Iniciar servidor de desenvolvimento
- `npm run build` - Gerar build para produção
- `npm run preview` - Visualizar build de produção
- `npm run lint` - Executar linting do código

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── ui/                    # Componentes base (Radix UI)
│   ├── Header.tsx            # Cabeçalho com navegação responsiva
│   ├── HeroSection.tsx       # Banner principal dinâmico
│   ├── CourseStats.tsx       # Estatísticas do curso
│   ├── DecisionInfo.tsx      # Informações para decisão
│   ├── CourseModules.tsx     # Módulos do curso
│   ├── InvestmentSection.tsx # Seção de investimento
│   ├── Footer.tsx            # Rodapé completo
│   └── LandingPage.tsx       # Página principal orquestradora
├── hooks/                     # Hooks customizados
│   ├── useCourses.ts         # Gerenciamento de cursos
│   └── useLandingPage.ts     # Hook principal da landing
├── services/                  # Camada de serviços da API
│   └── api.ts               # Configuração e endpoints
├── types/                     # Definições TypeScript
│   └── course.ts            # Tipos dos cursos
└── lib/                       # Utilitários
    └── utils.ts             # Funções auxiliares
```

## 🔧 Stack Tecnológico

- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Estilização:** Tailwind CSS
- **Componentes:** Shadcn UI + Componentes customizados
- **Ícones:** Lucide React
- **HTTP Client:** Axios
- **Linting:** ESLint + TypeScript ESLint

### Variáveis de Ambiente

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_ENVIRONMENT=development
```

## 🎯 Funcionalidades Específicas

### Banner Dinâmico
- Conteúdo adaptável baseado no curso selecionado
- Imagens dinâmicas com transições suaves
- Responsividade com layout adaptativo

### Carrossel Interativo
- Cards com animações hover avançadas
- Filtro automático do curso em destaque
- Scroll suave ao selecionar novos cursos

### Sistema de Componentes
- Header responsivo com menu hamburger funcional
- Seções modulares para fácil manutenção
- Hooks customizados para lógica reutilizável
