import axios from 'axios';
import { useState, useEffect } from 'react';
import {useNavigate} from 'react-router';


import {OrderSummary} from './OrderSummary';

import { formatMoney } from '../../utils/money';
import { CheckoutHeader } from './CheckoutHeader';
import './CheckoutPage.css';

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCheckoutData =async ()=>{
      const response = await  axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
      setDeliveryOptions(response.data);
    };
    fetchCheckoutData();
  },[])


    useEffect(()=>{
      const fetchpayment = async ()=>{
        const response = await axios.get('/api/payment-summary');
        setPaymentSummary(response.data);
      };
      fetchpayment();
      
    },[cart])



  return (
    <>
      <title>Checkout</title>
      <link rel="icon" type="image/png" href="cart-favicon.png" />

      <CheckoutHeader />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart}/>


        {paymentSummary && (
            <div className="payment-summary">
              <div className="payment-summary-title">
                Payment Summary
              </div>

               
              <div className="payment-summary-row">
                <div>Items ({paymentSummary.totalItems}):</div>
                <div className="payment-summary-money">
                  {formatMoney(paymentSummary.productCostCents)}
                </div>
              </div>

              <div className="payment-summary-row">
                <div>Shipping &amp; handling:</div>
                <div className="payment-summary-money">
                  {formatMoney(paymentSummary.shippingCostCents)}
                </div>
              </div>

              <div className="payment-summary-row subtotal-row">
                <div>Total before tax:</div>
                <div className="payment-summary-money">
                  {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
                </div>
              </div>

              <div className="payment-summary-row">
                <div>Estimated tax (10%):</div>
                <div className="payment-summary-money">
                  {formatMoney(paymentSummary.taxCents)}
                </div>
              </div>

              <div className="payment-summary-row total-row">
                <div>Order total:</div>
                <div className="payment-summary-money">
                  {formatMoney(paymentSummary.totalCostCents)}
                </div>
              </div>

              <button className="place-order-button button-primary"
              onClick={
               async ()=>{
                await axios.post('/api/orders');
                await loadCart();
                navigate('/orders')
                }
              }>
                Place your order
              </button>
            
            </div>
          )}

        </div>
      </div>
    </>
  );
}