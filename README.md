# Fleur Store — Frontend (Đề tài F2)

Repository Frontend độc lập của **Fleur Store** — Vai trò B (Frontend & Digital Marketing), Đồ án cuối kỳ môn Thương mại điện tử (**Đề tài F2**: Hoa tươi & Quà tặng Hỏa tốc 2 Giờ).

## Tech Stack
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Font tiếng Việt (`Be Vietnam Pro`, `Cormorant Garamond`)
- **UI Kit:** Bộ component **Liquid Glass UI** cài sẵn nguyên bản tại `src/components/liquid-glass/`
- **Tích hợp Backend (Vai trò A):** REST API bám sát `docs/openapi.json` (Spring Security `JSESSIONID` + `X-CSRF-TOKEN` + SSE `/notifications/stream`)
- **Phối hợp Data/BI (Vai trò C):** Event Tracking & UTM (`POST /analytics/events`) + khung `/admin/dashboard` (`src/components/dashboard/`)

## Cấu trúc thư mục

```text
frontend/
├── docs/openapi.json                 # Bản đồng bộ hợp đồng API từ Backend A
├── public/                           # Tài nguyên ảnh tĩnh (sẽ nạp từ template giao diện)
└── src/
    ├── app/
    │   ├── (storefront)/             # Phân hệ Khách hàng & SEO (/, /bo-hoa, /hoa/[slug], /dip/[slug], /dat-nhanh/[code], /dat-hang, /don-hang/[id], /tai-khoan)
    │   ├── (ops)/van-hanh/           # Phân hệ Vận hành (cam-hoa, dieu-phoi, giao-hang)
    │   ├── (admin)/admin/dashboard/  # Phân hệ Quản trị & Dashboard của C
    │   ├── robots.ts                 # Technical SEO: robots.txt
    │   └── sitemap.ts                # Technical SEO: sitemap.xml động
    ├── components/
    │   ├── liquid-glass/             # Bộ component Liquid Glass nguyên bản (KHÔNG chỉnh sửa)
    │   ├── storefront/               # Component cửa hàng (sẽ lắp template vào Chặng 1)
    │   ├── checkout/                 # Form đặt hàng 2h, kiểm tra địa chỉ, voucher
    │   ├── order/                    # Theo dõi SLA 2h, duyệt ảnh thực tế, đánh giá
    │   ├── ops/                      # Giao diện cắm hoa, bản đồ gom đơn, shipper POD
    │   └── dashboard/                # Thư mục dành riêng cho biểu đồ Dashboard (C)
    ├── contexts/                     # AuthContext, CartContext, UtmContext
    ├── services/                     # api-client.ts (JSESSIONID + CSRF + USE_MOCK), tracker.ts, *.service.ts
    ├── types/                        # Kiểu dữ liệu TypeScript theo openapi.json
    ├── lib/                          # Helper định dạng tiền/ngày & SEO (canonical, JSON-LD)
    └── mocks/                        # Dữ liệu mẫu dùng khi NEXT_PUBLIC_USE_MOCK=true
```

## Chạy ở máy cục bộ (Local)

```bash
cp .env.example .env.local
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Liên kết Repository liên quan
- Backend Repository (Vai trò A): *(cập nhật link GitHub repo Backend của A tại đây)*
