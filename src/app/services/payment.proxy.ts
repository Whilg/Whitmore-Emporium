import { Injectable } from '@angular/core'

@Injectable({
    providedIn: 'root'
})
export class PaymentProxyService {

    // 'async/await' e 'Promise' simula a demora de uma rede real
    async processPayment(paymentData: any): Promise<boolean> {
        console.log('Iniciando comunicação com o banco...', paymentData);

        return new Promise((resolve) => {
            setTimeout(() => {
                // Depois de 2 segundo, ele resolve a promessa como 'true' (Pagamento Aprovado)
                // Se fosse um sistema real, aqui teria a verificação de limite, fraude, etc.
                resolve(true);
            }, 2000); // 2 segundos
        });
    }
}