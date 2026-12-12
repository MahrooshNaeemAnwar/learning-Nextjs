// Day14: In-memory items store — API routes isi ko use karti hain
export type Item = {
  id: number;
  name: string;
  price: number;
};

const items: Item[] = [
  { id: 1, name: "Item 1", price: 10 },
  { id: 2, name: "Item 2", price: 20 },
  { id: 3, name: "Item 3", price: 30 },
];

export function listItems(): Item[] {
  return items;
}

export function getItem(id: number): Item | undefined {
  return items.find((item) => item.id === id);
}

export function createItem(data: { name: string; price: number }): Item {
  const item: Item = { id: Date.now(), ...data };
  items.push(item);
  return item;
}

export function updateItem(
  id: number,
  data: Partial<Omit<Item, "id">>
): Item | undefined {
  const item = getItem(id);
  if (!item) return undefined;
  Object.assign(item, data);
  return item;
}

export function deleteItem(id: number): boolean {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  items.splice(index, 1);
  return true;
}
