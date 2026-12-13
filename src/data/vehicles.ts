export type GpsStatus = 'Moving' | 'Idle' | 'Stopped';
export type FuelStatus = 'Normal' | 'Low Fuel' | 'Theft Alert';

export type Vehicle = {
  id: string;
  reg: string;
  model: string;
  gpsStatus: GpsStatus;
  fuelStatus: FuelStatus;
  start: string;
  current: string;
  dest: string;
  distanceTraveledKm: number;
  totalDistanceKm: number;
  capacityL: number;
  filledL: number;
  theftL: number;
  mapX: number;
  mapY: number;
  startX: number;
  startY: number;
  mileageKmL: number;
  dailyBurnL: number;
  lastRefuelStation: string;
  lastRefuelAmountL: number;
  calibratedAt: string;
};

export const vehicles: Vehicle[] = [
  { id: 'MH12', reg: 'MH 12 PQ 4821', model: 'Tata Prima 5530', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Pune', current: 'Lonavala', dest: 'Mumbai', distanceTraveledKm: 94, totalDistanceKm: 148, capacityL: 400, filledL: 312, theftL: 0, mapX: 262, mapY: 558, startX: 285, startY: 575, mileageKmL: 4.2, dailyBurnL: 68, lastRefuelStation: 'Pune Depot', lastRefuelAmountL: 120, calibratedAt: '08:30 AM' },
  { id: 'DL01', reg: 'DL 01 GC 9042', model: 'Ashok Leyland 4825', gpsStatus: 'Idle', fuelStatus: 'Theft Alert', start: 'Delhi', current: 'Behror', dest: 'Jaipur', distanceTraveledKm: 132, totalDistanceKm: 270, capacityL: 400, filledL: 142, theftL: 38, mapX: 382, mapY: 242, startX: 425, startY: 210, mileageKmL: 3.8, dailyBurnL: 74, lastRefuelStation: 'Delhi Depot', lastRefuelAmountL: 95, calibratedAt: '06:15 AM' },
  { id: 'KA05', reg: 'KA 05 MN 3318', model: 'BharatBenz 3528', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Bengaluru', current: 'Vellore', dest: 'Chennai', distanceTraveledKm: 210, totalDistanceKm: 346, capacityL: 400, filledL: 360, theftL: 0, mapX: 462, mapY: 686, startX: 405, startY: 675, mileageKmL: 4.6, dailyBurnL: 62, lastRefuelStation: 'Bengaluru Depot', lastRefuelAmountL: 140, calibratedAt: '09:05 AM' },
  { id: 'GJ03', reg: 'GJ 03 BV 7710', model: 'Eicher Pro 6048', gpsStatus: 'Idle', fuelStatus: 'Low Fuel', start: 'Surat', current: 'Vadodara', dest: 'Ahmedabad', distanceTraveledKm: 154, totalDistanceKm: 265, capacityL: 350, filledL: 76, theftL: 0, mapX: 244, mapY: 452, startX: 235, startY: 495, mileageKmL: 4.1, dailyBurnL: 71, lastRefuelStation: 'Surat Depot', lastRefuelAmountL: 80, calibratedAt: '07:20 AM' },
  { id: 'TN09', reg: 'TN 09 AK 5592', model: 'Tata Signa 4225', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Chennai', current: 'Trichy', dest: 'Madurai', distanceTraveledKm: 330, totalDistanceKm: 462, capacityL: 400, filledL: 264, theftL: 0, mapX: 482, mapY: 746, startX: 510, startY: 695, mileageKmL: 4.4, dailyBurnL: 65, lastRefuelStation: 'Chennai Depot', lastRefuelAmountL: 110, calibratedAt: '10:10 AM' },
  { id: 'RJ14', reg: 'RJ 14 TD 2184', model: 'Volvo FM 460', gpsStatus: 'Stopped', fuelStatus: 'Theft Alert', start: 'Jaipur', current: 'Ajmer', dest: 'Udaipur', distanceTraveledKm: 135, totalDistanceKm: 395, capacityL: 450, filledL: 195, theftL: 24, mapX: 298, mapY: 322, startX: 330, startY: 275, mileageKmL: 3.6, dailyBurnL: 79, lastRefuelStation: 'Jaipur Depot', lastRefuelAmountL: 88, calibratedAt: '05:50 AM' },
  { id: 'UP32', reg: 'UP 32 HN 6409', model: 'Mahindra Blazo X', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Lucknow', current: 'Unnao', dest: 'Kanpur', distanceTraveledKm: 62, totalDistanceKm: 92, capacityL: 350, filledL: 290, theftL: 0, mapX: 530, mapY: 272, startX: 535, startY: 265, mileageKmL: 4.8, dailyBurnL: 58, lastRefuelStation: 'Lucknow Depot', lastRefuelAmountL: 130, calibratedAt: '08:45 AM' },
  { id: 'AP16', reg: 'AP 16 TR 8835', model: 'Tata Ultra T.16', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Vijayawada', current: 'Rajahmundry', dest: 'Vizag', distanceTraveledKm: 160, totalDistanceKm: 345, capacityL: 300, filledL: 188, theftL: 0, mapX: 582, mapY: 602, startX: 550, startY: 635, mileageKmL: 4.5, dailyBurnL: 63, lastRefuelStation: 'Vijayawada Depot', lastRefuelAmountL: 105, calibratedAt: '09:30 AM' },
  { id: 'WB22', reg: 'WB 22 CX 1190', model: 'Ashok Leyland 3520', gpsStatus: 'Idle', fuelStatus: 'Normal', start: 'Kolkata', current: 'Bardhaman', dest: 'Durgapur', distanceTraveledKm: 104, totalDistanceKm: 168, capacityL: 350, filledL: 245, theftL: 0, mapX: 668, mapY: 370, startX: 690, startY: 385, mileageKmL: 3.9, dailyBurnL: 72, lastRefuelStation: 'Kolkata Depot', lastRefuelAmountL: 115, calibratedAt: '07:05 AM' },
  { id: 'HR55', reg: 'HR 55 YZ 4077', model: 'Eicher Pro 3015', gpsStatus: 'Moving', fuelStatus: 'Normal', start: 'Gurugram', current: 'Karnal', dest: 'Chandigarh', distanceTraveledKm: 152, totalDistanceKm: 275, capacityL: 300, filledL: 198, theftL: 0, mapX: 418, mapY: 158, startX: 425, startY: 210, mileageKmL: 4.3, dailyBurnL: 66, lastRefuelStation: 'Gurugram Depot', lastRefuelAmountL: 98, calibratedAt: '06:40 AM' },
];

export const homeStats = {
  vehicles: { total: 24, running: 18, idle: 6 },
  fuel: { totalLitres: 4280, installedCount: 22, theftCount: 2 },
  geofence: { totalZones: 22, inside: 19, out: 3 },
} as const;

export function fuelPercent(v: Vehicle): number {
  return Math.round((v.filledL / v.capacityL) * 100);
}

export function theftPercentVisual(v: Vehicle): number {
  const filledPct = fuelPercent(v);
  const theftPct = Math.round((v.theftL / v.capacityL) * 100);
  return Math.min(Math.max(theftPct, v.theftL > 0 ? 6 : 0), Math.max(100 - filledPct, 0));
}

export function routeProgress(v: Vehicle): number {
  if (v.totalDistanceKm <= 0) return 0;
  return Math.min(Math.max(v.distanceTraveledKm / v.totalDistanceKm, 0), 1);
}

export function distanceLabel(v: Vehicle): string {
  return `${v.distanceTraveledKm} km / ${v.totalDistanceKm} km`;
}

export function formatNumber(n: number): string {
  return n.toLocaleString('en-IN');
}
