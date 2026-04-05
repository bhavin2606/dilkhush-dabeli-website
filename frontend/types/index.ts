export type Category = 
  | "Regular Dabeli" 
  | "Cheese Dabeli" 
  | "Butter Dabeli" 
  | "Jumbo Dabeli" 
  | "Party Orders" 
  | "Drinks" 
  | "Raw Materials";

export interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  image: string;
  category: { id: string; name: string };
  isAvailable: boolean;
  isRawMaterial: boolean;
  createdAt: string;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  city: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type DeliveryType = "Pickup" | "Home Delivery";

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address?: string;
  items: CartItem[];
  subtotal: number;
  deliveryType: DeliveryType;
  preferredTime: string;
  status: "Pending" | "Confirmed" | "Preparing" | "Dispatched" | "Delivered" | "Cancelled";
  branchId: string;
  createdAt: string;
}

export interface FranchiseInquiry {
  id: string;
  name: string;
  phone: string;
  city: string;
  investmentRange: string;
  message: string;
  createdAt: string;
}
