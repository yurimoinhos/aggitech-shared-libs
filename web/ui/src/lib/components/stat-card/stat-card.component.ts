import { Component, input } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "ui-stat-card",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl p-6 border border-secondary-200 shadow-sm">
      <div class="flex items-center justify-between">
        <div>
          <p class="text-secondary-500 text-sm font-medium">{{ label() }}</p>
          <p 
            class="text-3xl font-bold mt-1"
            [class]="valueClass()"
          >
            {{ value() }}
          </p>
        </div>
        <div 
          class="w-12 h-12 rounded-lg flex items-center justify-center"
          [class]="iconBgClass()"
        >
          <i [class]="icon() + ' text-xl ' + iconClass()"></i>
        </div>
      </div>
      @if (trend()) {
        <p 
          class="text-sm mt-3"
          [class.text-success-600]="trend()!.direction === 'up'"
          [class.text-danger-500]="trend()!.direction === 'down'"
        >
          <i 
            class="pi text-xs mr-1"
            [class.pi-arrow-up]="trend()!.direction === 'up'"
            [class.pi-arrow-down]="trend()!.direction === 'down'"
          ></i>
          {{ trend()!.value }} {{ trend()!.label }}
        </p>
      }
    </div>
  `,
})
export class StatCardComponent {
  label = input.required<string>()
  value = input.required<string | number>()
  icon = input<string>("pi pi-chart-line")
  iconBgClass = input<string>("bg-primary-100")
  iconClass = input<string>("text-primary-600")
  valueClass = input<string>("text-secondary-900")
  trend = input<{ value: string; label: string; direction: "up" | "down" }>()
}
