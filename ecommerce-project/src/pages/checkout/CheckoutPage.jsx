import './CheckoutPage.css';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
export function CheckoutPage({ cart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummery] = useState(null);

    useEffect(() => {
        axios.get('/api/delivery-options?expand=estimateDeliveryTime')
            .then((response) => {
                setDeliveryOptions(response.data);
            })
        axios.get('/api/payment-summary')
            .then((response) => {
                setPaymentSummery(response.data);
            })
    }, [])

    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />

                    <PaymentSummary paymentSummary={paymentSummary} />
                    
                </div>
            </div>
        </>
    );
}