import { api } from "../../../lib/api";
import type { Chest } from "../types";

export const chestService = {
	async getByWorldId(worldId: number): Promise<Chest[]> {
		const response = await api.get<Chest[]>("/chests", {
			params: { worldId },
		});

		return response.data;
	},
};
