import { Route, Routes } from "react-router";
import { MainLayout } from "../components/layout/MainLayout";
import { HomePage } from "../features/home/pages/HomePage";
import { WorldsPage } from "../features/worlds/pages/WorldsPage";

export default function App() {
	return (
		<Routes>
			<Route element={<MainLayout />}>
				<Route index element={<HomePage />} />
				<Route path="worlds" element={<WorldsPage />} />
			</Route>
		</Routes>
	);
}
