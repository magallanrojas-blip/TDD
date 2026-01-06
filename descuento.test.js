
const aplicarDescuento = require("./descuento");

test("aplica 10% de descuento si el monto es mayor a 300", () => {
  expect(aplicarDescuento(400)).toBe(360);
});

test("si el monto es 300, NO aplica descuento", () => {
  expect(aplicarDescuento(300)).toBe(300);
});

test("si el monto es menor a 300, NO aplica descuento", () => {
  expect(aplicarDescuento(250)).toBe(250);
});

// Tests promo20
test("si el usuario tiene promo20, aplica 20% aunque el monto sea menor o igual a 300", () => {
  expect(aplicarDescuento(200, "promo20")).toBe(160);
});

test("si el usuario tiene promo20, aplica 20% aunque el monto sea mayor a 300 (no debe aplicar 10%)", () => {
  expect(aplicarDescuento(400, "promo20")).toBe(320);
});