# @aggitech/shared-interfaces

Shared TypeScript interfaces and types for Aggitech applications.

## Installation

```bash
npm install @aggitech/shared-interfaces
# or
bun add @aggitech/shared-interfaces
```

## Usage

```typescript
import { User, UserRole, LoginDto, RegisterDto } from '@aggitech/shared-interfaces';
import { Team, TeamMember } from '@aggitech/shared-interfaces';
import { Transaction, Category, TransactionType } from '@aggitech/shared-interfaces';
```

## Exports

### Auth
- `LoginDto`
- `RegisterDto`
- `AuthResponse`
- `JwtPayload`

### User
- `User`
- `UserRole` (enum)
- `CreateUserDto`
- `UpdateUserDto`
- `UserProfile`

### Team
- `Team`
- `TeamMember`
- `TeamRole` (enum)
- `CreateTeamDto`
- `UpdateTeamDto`
- `AddTeamMemberDto`
- `TeamStats`

### Finance
- `Transaction`
- `Category`
- `TransactionType` (enum)
- `CreateTransactionDto`
- `UpdateTransactionDto`
- `CreateCategoryDto`
- `TransactionFilters`
- `FinanceSummary`
- `FinanceStats`

### Common
- `PaginatedResponse<T>`
- `PaginationParams`
- `SortParams`
- `SearchParams`
- `QueryParams`
- `ApiResponse<T>`
- `SelectOption<T>`

## Development

```bash
# Build
npm run build

# Publish
npm publish
```


