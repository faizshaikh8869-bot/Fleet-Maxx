import { vehicles, type Vehicle } from '@/data/vehicles';

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export type AuthUser = {
  name: string;
  identifier: string;
};

export async function signIn(identifier: string, _password: string): Promise<AuthUser> {
  await delay(650);
  void _password;
  const trimmed = identifier.trim();
  const name = trimmed.includes('@') ? trimmed.split('@')[0] ?? 'Fleet Owner' : 'Rajesh Sharma';
  return { name: name === 'Rajesh Sharma' ? name : name, identifier: trimmed };
}

export async function signUp(input: {
  name: string;
  company: string;
  phone: string;
  fleetSize: string;
  password: string;
}): Promise<AuthUser> {
  await delay(650);
  void input.company;
  void input.fleetSize;
  void input.password;
  return { name: input.name.trim(), identifier: input.phone.trim() };
}

export async function fetchVehicles(): Promise<Vehicle[]> {
  await delay(350);
  return vehicles;
}
