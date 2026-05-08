import { Component, inject, signal, computed } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { PaymentProxyService } from '../../services/payment.proxy';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  cartService = inject(CartService);
  paymentProxy = inject(PaymentProxyService);
  userService = inject(UserService);

  //Signal para mostrar um "Carregando..." enquanto o "banco" processa
  isProcessing = signal(false);

  paymentForm = this.fb.group({
    printedName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
    expiryDate: ['', Validators.required],
    cvc: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(4)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    installments: ['1', Validators.required] // Começa em 1x por padrão
  });

  // Arrya numérico máximo de parcelas
  availableInstallments = [1, 2, 3, 4, 5, 6];

  async onSubmit() {
    // Se a forma de pagamento for válida E se o carrinho não estiver vazio, o pagamento prossegue
    if (this.paymentForm.valid && this.cartService.items().length > 0) {

      this.isProcessing.set(true); // Trava o botão e mostra "Processando..."

      const paymentData = this.paymentForm.value;

      // Chama o Proxy simulado e "espera" (await) ele responder 
      const isApproved = await this.paymentProxy.processPayment(paymentData);

      this.isProcessing.set(false); // Libera a tela

      if (isApproved) {
        const purchasedItems = this.cartService.items();
        await this.userService.addPurchasedGames(purchasedItems);
      
        this.cartService.clearCart();
      
        alert('Compra realizada com sucesso! Aproveite seus novos títulos.');
        this.router.navigate(['/perfil'])

      } else {
        alert('Pagamento Recusado pelo banco.');
      }
    }
  }
}
