import { CommonModule } from '@angular/common';
import { Component ,Input,Output,EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CheckIconComponent } from '../../../../shared/icons/check.component';

@Component({
  selector: 'app-add-modal',
  imports: [CommonModule,FormsModule,TranslateModule,CheckIconComponent],
  templateUrl: './add-modal.component.html',

})
export class AddModalComponent {
  @Input() isOpen = false;
  @Input() product: any = null;

  @Output() close = new EventEmitter<void>();
  /** Not called `submit`: that name collides with the native submit event bubbling from the form. */
  @Output() confirmed = new EventEmitter<{ product: any; discount: string }>();

  formData = {
    discount: ''
  };

  handleSubmit() {
    this.confirmed.emit({ product: this.product, discount: this.formData.discount });
    this.formData = { discount: '' };
    this.handleClose();
  }

  handleClose() {
    this.close.emit();
  }
}
