type Props = { params: Promise<{ id: string }> }

export default async function OrderTrackingPage({ params }: Props) {
  const { id } = await params
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">Theo dõi đơn hàng &amp; Duyệt ảnh ({id})</h1>
      <p className="mt-2 text-neutral-600">
        Sẵn sàng kết nối GET /orders/{id}, POST /orders/{id}/photo-decision và SSE /notifications/stream.
      </p>
    </main>
  )
}
