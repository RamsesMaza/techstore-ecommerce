import React, { useEffect } from 'react';

export default function PagoIzipay() {
  useEffect(() => {
    const iziConfig = {
      config: {
        transactionId: 'GENERATE_YOUR_ID',
        merchantCode: 'TU_CODIGO',
        order: {
          orderNumber: 'ORD1234',
          currency: 'PEN',
          amount: totalAmount
        },
        billing: {
          firstName: 'Nombre',
          lastName: 'Apellido',
          email: 'correo@ejemplo.com',
          phoneNumber: '999999999',
          street: 'Av XYZ',
          city: 'Lima',
          state: 'Lima',
          country: 'PE',
          postalCode: '15000',
          documentType: 'DNI',
          document: '12345678'
        },
        render: {
          typeForm: 'embedded',
          container: 'iframe-payment',
          showButtonProcessForm: true
        }
      }
    };

    const checkout = new window.Izipay({ config: iziConfig });
    checkout.LoadForm({
      authorization: 'TOKEN_SESION',
      keyRSA: 'TU_KEY_RSA',
      callbackResponse: (response) => {
        console.log('Pago respuesta:', response);
      }
    });
  }, []);

  return (
    <div>
      <h2>Forma de Pago</h2>
      <div id="iframe-payment" style={{ minHeight: '500px' }}></div>
    </div>
  );
}
