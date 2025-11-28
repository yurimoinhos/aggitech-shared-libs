# @aggitech/shared-utils

Shared utility functions for Aggitech applications.

## Installation

```bash
npm install @aggitech/shared-utils
# or
bun add @aggitech/shared-utils
```

## Usage

```typescript
import { formatCurrency, formatNumber, formatPercentage } from '@aggitech/shared-utils';
import { getInitials, truncate, slugify } from '@aggitech/shared-utils';
```

## Exports

### Format Utils
- `formatCurrency(value, locale?, currency?)` - Format as currency (BRL)
- `formatNumber(value, locale?)` - Format with thousands separator
- `formatPercentage(value, decimals?)` - Format as percentage

### String Utils
- `getInitials(name, maxLength?)` - Get initials from name
- `truncate(str, maxLength)` - Truncate string with ellipsis
- `slugify(str)` - Convert string to slug

### Date Utils
- See source for date utilities

### Validation Utils
- See source for validation utilities

## Development

```bash
# Build
npm run build

# Publish
npm publish
```


