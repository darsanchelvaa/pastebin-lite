// Shared storage
const pastes = new Map<string, any>();

export function savePaste(id: string, data: any) {
  pastes.set(id, data);
}

export function getPaste(id: string) {
  return pastes.get(id);
}

export function deletePaste(id: string) {
  pastes.delete(id);
}