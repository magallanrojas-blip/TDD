function aplicarDescuento(monto, promoCode) {
  if (promoCode === "promo20") return monto * 0.8;
  if (monto > 300) return monto * 0.9;
  return monto;
}

module.exports = aplicarDescuento;
