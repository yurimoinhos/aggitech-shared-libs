import { Component, input, output } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonModule } from "primeng/button"

@Component({
  selector: "ui-empty-state",
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div class="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
        <i [class]="icon() + ' text-3xl text-secondary-400'"></i>
      </div>
      <h3 class="text-lg font-semibold text-secondary-900 mb-2">{{ title() }}</h3>
      <p class="text-secondary-500 max-w-md mb-6">{{ description() }}</p>
      @if (actionLabel()) {
        <p-button
          [label]="actionLabel()!"
          [icon]="actionIcon()"
          (onClick)="action.emit()"
        />
      }
    </div>
  `,
})
export class EmptyStateComponent {
  title = input.required<string>()
  description = input.required<string>()
  icon = input<string>("pi pi-inbox")
  actionLabel = input<string>()
  actionIcon = input<string>("pi pi-plus")

  action = output<void>()
}
