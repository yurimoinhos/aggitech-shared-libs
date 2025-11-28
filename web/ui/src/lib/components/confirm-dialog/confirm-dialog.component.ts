import { Component, inject } from "@angular/core"
import { CommonModule } from "@angular/common"
import { ConfirmDialogModule } from "primeng/confirmdialog"
import { ConfirmationService } from "primeng/api"

@Component({
  selector: "ui-confirm-dialog",
  standalone: true,
  imports: [CommonModule, ConfirmDialogModule],
  template: `<p-confirmDialog />`,
  providers: [ConfirmationService],
})
export class ConfirmDialogComponent {
  private confirmationService = inject(ConfirmationService)

  confirm(options: {
    message: string
    header?: string
    icon?: string
    accept: () => void
    reject?: () => void
  }): void {
    this.confirmationService.confirm({
      message: options.message,
      header: options.header || "Confirmacao",
      icon: options.icon || "pi pi-exclamation-triangle",
      accept: options.accept,
      reject: options.reject,
      acceptLabel: "Sim",
      rejectLabel: "Nao",
      acceptButtonStyleClass: "p-button-danger",
    })
  }
}
