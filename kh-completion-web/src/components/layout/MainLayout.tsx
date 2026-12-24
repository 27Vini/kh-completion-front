import { Outlet } from "react-router";
import { Navbar } from "./Navbar";

export function MainLayout() {
	return (
		<div className="min-h-screen bg-[#070B32]">
			<Navbar />
			<Outlet />
		</div>
	);
}
