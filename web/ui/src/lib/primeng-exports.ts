/**
 * Barrel file centralizado para componentes PrimeNG
 * Reduz duplicação de imports e melhora tree-shaking
 */

// Componentes mais usados (12x)
export { Button } from 'primeng/button';
export { ButtonModule } from 'primeng/button';

// Inputs (8x)
export { InputText } from 'primeng/inputtext';
export { InputTextModule } from 'primeng/inputtext';

// Cards (8x)
export { Card } from 'primeng/card';
export { CardModule } from 'primeng/card';

// Table (4x)
export { Table, TableModule } from 'primeng/table';

// Tag (3x)
export { Tag } from 'primeng/tag';
export { TagModule } from 'primeng/tag';

// ConfirmDialog (3x)
export { ConfirmDialog } from 'primeng/confirmdialog';
export { ConfirmDialogModule } from 'primeng/confirmdialog';

// Avatar (3x)
export { Avatar } from 'primeng/avatar';
export { AvatarModule } from 'primeng/avatar';

// Menu (2x)
export { Menu } from 'primeng/menu';
export { MenuModule } from 'primeng/menu';

// Select (2x)
export { Select } from 'primeng/select';
export { SelectModule } from 'primeng/select';

// Password (2x)
export { Password } from 'primeng/password';
export { PasswordModule } from 'primeng/password';

// Componentes usados 1x (mantidos para centralização)
export { Tooltip } from 'primeng/tooltip';
export { TooltipModule } from 'primeng/tooltip';

export { Toast } from 'primeng/toast';
export { ToastModule } from 'primeng/toast';

export { Textarea } from 'primeng/textarea';
export { TextareaModule } from 'primeng/textarea';

export { Tabs, TabList, Tab, TabPanels, TabPanel } from 'primeng/tabs';
export { TabsModule } from 'primeng/tabs';

export { SelectButton } from 'primeng/selectbutton';
export { SelectButtonModule } from 'primeng/selectbutton';

export { Popover } from 'primeng/popover';
export { PopoverModule } from 'primeng/popover';

export { InputNumber } from 'primeng/inputnumber';
export { InputNumberModule } from 'primeng/inputnumber';

export { Divider } from 'primeng/divider';
export { DividerModule } from 'primeng/divider';

export { Dialog } from 'primeng/dialog';
export { DialogModule } from 'primeng/dialog';

export { DatePicker } from 'primeng/datepicker';
export { DatePickerModule } from 'primeng/datepicker';

export { ColorPicker } from 'primeng/colorpicker';
export { ColorPickerModule } from 'primeng/colorpicker';

export { Checkbox } from 'primeng/checkbox';
export { CheckboxModule } from 'primeng/checkbox';

// API Services (já fornecidos globalmente em app.config.ts, não precisam estar aqui)
// MessageService, ConfirmationService, MenuItem
