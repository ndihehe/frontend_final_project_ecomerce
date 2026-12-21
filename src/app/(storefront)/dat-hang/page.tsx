export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">Đặt hàng hỏa tốc 2 giờ</h1>
      <p className="mt-2 text-neutral-600">
        Sẵn sàng kết nối POST /addresses, POST /checkout/quote, POST /orders và POST /orders/&#123;id&#125;/payments (VNPay).
      </p>
    </main>
  )
}
