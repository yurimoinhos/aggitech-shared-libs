import { Component, input } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ProgressSpinnerModule } from "primeng/progressspinner"

@Component({
  selector: "ui-loading-spinner",
  standalone: true,
  imports: [CommonModule, ProgressSpinnerModule],
  template: `
    <div 
      class="flex flex-col items-center justify-center"
      [class.py-12]="!inline()"
      [class.py-2]="inline()"
    >
      <p-progressSpinner 
        [strokeWidth]="strokeWidth()" 
        [style]="{ width: size(), height: size() }"
      />
      @if (message()) {
        <p class="text-secondary-500 mt-4">{{ message() }}</p>
      }
    </div>
  `,
})
export class LoadingSpinnerComponent {
  size = input<string>("50px")
  strokeWidth = input<string>("4")
  message = input<string>()
  inline = input(false)
}
