
import { City, Route } from './types';

export const CITIES: City[] = [
  { id: 'tas', name: 'Tashkent', coords: [5, 0, 2] },
  { id: 'sam', name: 'Samarkand', coords: [0, 0, 0] },
  { id: 'bux', name: 'Bukhara', coords: [-4, 0, -1] },
  { id: 'nuk', name: 'Nukus', coords: [-10, 0, 3] },
  { id: 'nam', name: 'Namangan', coords: [9, 0, 3] },
  { id: 'and', name: 'Andijan', coords: [11.5, 0, 2.5] },
  { id: 'fer', name: 'Fergana', coords: [10, 0, 1] },
  { id: 'ter', name: 'Termez', coords: [-1, 0, -6] },
  { id: 'qar', name: 'Qarshi', coords: [-1, 0, -3] },
  { id: 'xiv', name: 'Khiva', coords: [-8, 0, 0] },
];

export const ROUTES: Route[] = [
  { id: 'r1', from: 'tas', to: 'sam', distance: 300, duration: '4h 30m', price: 120000, frequency: 'Daily (Every 1h)', type: 'bus' },
  { id: 'r2', from: 'sam', to: 'bux', distance: 270, duration: '4h 00m', price: 100000, frequency: 'Daily (Every 2h)', type: 'bus' },
  { id: 'r3', from: 'tas', to: 'nam', distance: 290, duration: '4h 15m', price: 90000, frequency: 'Daily (Every 30m)', type: 'minibus' },
  { id: 'r4', from: 'bux', to: 'xiv', distance: 450, duration: '6h 30m', price: 150000, frequency: 'Mon, Wed, Fri', type: 'bus' },
  { id: 'r5', from: 'tas', to: 'nuk', distance: 1100, duration: '18h 00m', price: 350000, frequency: 'Daily', type: 'bus' },
  { id: 'r6', from: 'sam', to: 'ter', distance: 380, duration: '5h 45m', price: 130000, frequency: 'Daily', type: 'minibus' },
  { id: 'r7', from: 'tas', to: 'and', distance: 350, duration: '5h 30m', price: 110000, frequency: 'Daily (Every 1h)', type: 'bus' },
  { id: 'r8', from: 'tas', to: 'fer', distance: 320, duration: '5h 00m', price: 105000, frequency: 'Daily (Every 1h)', type: 'bus' },
  { id: 'r9', from: 'fer', to: 'and', distance: 80, duration: '1h 20m', price: 30000, frequency: 'Every 30m', type: 'minibus' },
  { id: 'r10', from: 'nam', to: 'fer', distance: 75, duration: '1h 15m', price: 25000, frequency: 'Every 30m', type: 'minibus' },
];
