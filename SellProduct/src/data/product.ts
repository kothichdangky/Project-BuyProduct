export interface Product {
  image: string;
  detailName: string;
  name: string;
  price: number;
  description: string;
}

export type ProductArray = Product[];

export const Products: ProductArray = [
  {
    image: "/img1.png",
    detailName: "ASUS ROG Ally Z1 Extreme",
    name: "ROG Ally",
    price: 12990000,
    description:
      "là giải pháp thay thế hoàn hảo nếu bạn đã cảm thấy chán khi chiến game trên laptop hay PC. Máy chơi game thế hệ mới của Asus tương thích với đa dạng tựa game hiện nay và được trang bị màn hình vô cùng sắc nét. Sản phẩm hứa hẹn mang đến những trận chiến game mượt mà với chip xử lý mạnh mẽ và dung lượng pin vượt trội.",
  },
];
