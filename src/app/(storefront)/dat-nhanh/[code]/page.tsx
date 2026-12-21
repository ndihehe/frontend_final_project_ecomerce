type Props = { params: Promise<{ code: string }> }

export default async function QuickOrderPage({ params }: Props) {
  const { code } = await params
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-bold">Đặt nhanh trên di động ({code})</h1>
      <p className="mt-2 text-neutral-600">Sẵn sàng kết nối GET /quick-order/{code} cho nút Đặt nhanh từ Email nhắc kỷ niệm.</p>
    </main>
  )
}
