export type Club = {
  id: string;
  name: string;
  short: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
};

export type Jersey = {
  id: string;
  slot: number; // número de camiseta en la barra
  club: Club;
  season: string;
  name: string;
  edition: "actual" | "retro" | "especial";
  foil: boolean; // edición limitada / collab
  price: number; // precio de reventa en USD (margen sobre costo yuan)
  priceCny: number; // costo real del proveedor en yuanes
  weidianId: string; // ID del item real en Weidian
  image: string; // foto real del proveedor
  sizes: string[];
  description: string;
};

export type CartItem = {
  jerseyId: string;
  size: string;
  qty: number;
};
