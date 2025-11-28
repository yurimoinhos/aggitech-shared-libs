import { Component, input, output } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ButtonModule } from "primeng/button"

@Component({
  selector: "ui-page-header",
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-bold text-secondary-900">{{ title() }}</h1>
        @if (subtitle()) {
          <p class="text-secondary-500 mt-1">{{ subtitle() }}</p>
        }
      </div>
      <div class="flex items-center gap-3">
        @if (showBackButton()) {
          <p-button
            icon="pi pi-arrow-left"
            [text]="true"
            severity="secondary"
            (onClick)="back.emit()"
          />
        }
        @if (actionLabel()) {
          <p-button
            [label]="actionLabel()!"
            [icon]="actionIcon()"
            (onClick)="action.emit()"
          />
        }
        <ng-content />
      </div>
    </div>
  `,
})
export class PageHeaderComponent {
  title = input.required<string>()
  subtitle = input<string>()
  actionLabel = input<string>()
  actionIcon = input<string>("pi pi-plus")
  showBackButton = input(false)

  action = output<void>()
  back = output<void>()
}
