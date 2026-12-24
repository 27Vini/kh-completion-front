import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

export function MainLayout() {
	return (
		<div className="min-h-screen bg-[#EAF4FF]">
			<Navbar />

			<Outlet />
		</div>
	);
}
