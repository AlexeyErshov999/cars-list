export interface Car extends UpdateCar {
  id: number;
  latitude: number;
  longitude: number;
}

export interface UpdateCar {
  name: string;
  model: string;
  year: number;
  color: string;
  price: number;
}
