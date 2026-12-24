export interface ChestItem {
	id: number;
	name: string;
	imageUrl: string | null;
}

export interface Chest {
	id: number;
	location: string;
	item: ChestItem;
}
