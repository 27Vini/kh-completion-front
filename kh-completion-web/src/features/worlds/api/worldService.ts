import { api } from "../../../lib/api";
import type { World } from "../types";

export const worldService = {
	async getAll(): Promise<World[]> {
		const response = await api.get<World[]>("/worlds");
		return response.data;
	},
};
