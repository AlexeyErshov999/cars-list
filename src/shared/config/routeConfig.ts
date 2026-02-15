export enum AppRoutes {
  HOME = 'home',
  CARS = 'cars',
  MAP = 'map',
  LOGIN = 'login',
  NOT_EXIST = 'not_exist'
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.HOME]: '/',
  [AppRoutes.CARS]: '/cars',
  [AppRoutes.MAP]: '/map',
  [AppRoutes.LOGIN]: '/login',
  [AppRoutes.NOT_EXIST]: '*'
};
