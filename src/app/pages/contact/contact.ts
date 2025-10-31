import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitting = false;
  submitted = false;

  onSubmit() {
    if (this.submitting) return;
    
    this.submitting = true;
    this.submitted = false;

    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', this.formData);
      this.submitted = true;
      this.submitting = false;
      
      // Reset form after 5 seconds
      setTimeout(() => {
        this.formData = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        };
        this.submitted = false;
      }, 5000);
    }, 1000);
  }
}
