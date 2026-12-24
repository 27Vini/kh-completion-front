import axios from "axios";

export const api = axios.create({
	baseURL: "/kh-api",
	timeout: 10000,
});
