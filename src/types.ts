export interface SubmenuItem {
  label: string;
  link?: string;
}

export interface MenuItem {
  title: string;
  submenu: SubmenuItem[];
}

export interface ProductItem {
  id: string;
  name: string;
  imageUrl: string;
  yOffset: number; // For masonry vertical offset effect
}

export interface OfficeDetail {
  region: string;
  companyName: string;
  address: string;
  phone: string;
  email: string;
}
