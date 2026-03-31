import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterModule, FormsModule ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
    name = '';
    email = '';
    message = '';






    sendMessage() {
      const contactData = {
        name: this.name,
        email: this.email,
        message: this.message
                };
}
}