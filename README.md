# Aggitech Shared Libraries

Bibliotecas compartilhadas entre os projetos Aggitech Manage.

## Estrutura

```
libs/
├── shared/
│   ├── interfaces/    # Interfaces e tipos TypeScript compartilhados
│   └── utils/         # Utilitários compartilhados
└── web/
    ├── ui/            # Componentes UI reutilizáveis
    ├── feature-teams/ # Feature de times
    └── feature-finance/ # Feature de finanças
```

## Como Usar como Submódulo Git

### Adicionar o Submódulo em um Projeto

```bash
# No repositório do projeto (aggitech-web ou aggitech-api)
git submodule add https://github.com/yurimoinhos/aggitech-shared-libs.git libs
```

### Clonar um Projeto com Submódulos

```bash
# Clonar com submódulos
git clone --recurse-submodules https://github.com/yurimoinhos/aggitech-web.git

# Ou se já clonou sem submódulos
git submodule update --init --recursive
```

### Atualizar o Submódulo

```bash
# Atualizar para a última versão
git submodule update --remote libs

# Atualizar e fazer commit
git submodule update --remote libs
git add libs
git commit -m "chore: update shared libraries"
```

### Trabalhar com o Submódulo

```bash
# Entrar no diretório do submódulo
cd libs

# Fazer alterações e commit
git add .
git commit -m "feat: add new interface"
git push origin main

# Voltar ao projeto principal
cd ..

# Atualizar referência do submódulo
git add libs
git commit -m "chore: update libs to latest version"
```

## Desenvolvimento

### Build das Bibliotecas

```bash
# Build interfaces
cd libs/shared/interfaces
npm run build

# Build utils
cd libs/shared/utils
npm run build
```

### Usar em Desenvolvimento Local

Para desenvolvimento local sem submódulo, você pode usar `npm link`:

```bash
# No diretório da lib
cd libs/shared/interfaces
npm link

# No projeto que usa
cd apps/web
npm link @aggitech/shared-interfaces
```

## Estrutura de Pacotes

### @aggitech/shared-interfaces

Interfaces e tipos TypeScript compartilhados entre frontend e backend.

```typescript
import { User, LoginDto, AuthResponse } from '@aggitech/shared-interfaces'
```

### @aggitech/shared-utils

Utilitários compartilhados.

```typescript
import { formatCurrency, formatDate } from '@aggitech/shared-utils'
```

## Versionamento

As bibliotecas seguem [Semantic Versioning](https://semver.org/):
- **MAJOR**: Mudanças incompatíveis na API
- **MINOR**: Novas funcionalidades compatíveis
- **PATCH**: Correções de bugs compatíveis

## Contribuindo

1. Faça alterações no submódulo
2. Commit e push no repositório do submódulo
3. Atualize a referência no projeto que usa
4. Teste em ambos os projetos (web e api)

