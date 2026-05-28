export type Category = "Закуски" | "Основные блюда" | "Десерты" | "Напитки";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface RestaurantInfo {
  name: string;
  description: string;
  address: string;
  phone: string;
  hours: string;
  email: string;
}