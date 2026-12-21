import type { Product } from '@/types/api'

// Dữ liệu mẫu tạm thời dùng khi NEXT_PUBLIC_USE_MOCK=true (trước khi nối API thật từ Backend A)
export const MOCK_OCCASIONS = [
  { slug: 'sinh-nhat', name: 'Sinh nhật' },
  { slug: 'tinh-yeu', name: 'Tình yêu' },
  { slug: 'chuc-mung', name: 'Chúc mừng' },
  { slug: 'cam-on', name: 'Cảm ơn' },
  { slug: 'xin-loi', name: 'Xin lỗi' },
  { slug: 'ky-niem', name: 'Kỷ niệm' },
]

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    slug: 'bo-hong-phan-sinh-nhat',
    name: 'Bó Hồng Phấn Sinh Nhật',
    price: 450000,
    badge: 'Bán chạy',
    description: 'Bó hoa hồng phấn phối lá bạc giao hỏa tốc trong 2 giờ, gửi ảnh duyệt thực tế trước khi giao.',
    stems: 'Hoa hồng phấn, hoa phụ theo mùa, lá bạc',
    wrapping: 'Giấy gói hồng pastel',
    occasions: ['sinh-nhat', 'tinh-yeu'],
    inStock: true,
    ratingAvg: 4.9,
    reviewCount: 42,
  },
  {
    id: 'prod-2',
    slug: 'bo-huong-duong-chuc-mung',
    name: 'Bó Hướng Dương Chúc Mừng',
    price: 650000,
    badge: 'Mới',
    description: 'Bó hoa hướng dương rực rỡ phối hồng kem, phù hợp chúc mừng sinh nhật và khai trương.',
    stems: 'Hoa hướng dương, hoa hồng kem, lá phụ',
    wrapping: 'Giấy kraft tự nhiên',
    occasions: ['sinh-nhat', 'chuc-mung', 'cam-on'],
    inStock: true,
    ratingAvg: 4.8,
    reviewCount: 28,
  },
]
