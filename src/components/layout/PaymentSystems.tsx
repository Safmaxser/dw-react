const PAYMENT_SYSTEMS = ['paypal', 'master-card', 'visa', 'yandex', 'webmoney', 'qiwi'];

export function PaymentSystems() {  
  return (
    <section>
      <h5>Принимаем к оплате:</h5>
      <div className="footer-pay">
        {PAYMENT_SYSTEMS.map((system) => (
          <div key={system} className={`footer-pay-systems footer-pay-systems-${system}`} />
        ))}
      </div>
    </section>
  );
}