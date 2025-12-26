export function Copyright() {
  const currentYear = new Date().getFullYear();
  
  return (
    <section>
      <div className="footer-copyright">
        2009-{currentYear} © BosaNoga.ru — модный интернет-магазин обуви и аксессуаров.
        Все права защищены.<br/>Доставка по всей России!
      </div>
    </section>
  );
}