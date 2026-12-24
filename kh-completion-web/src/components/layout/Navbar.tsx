import { NavLink } from "react-router";

export function Navbar() {
	const linkClass = ({ isActive }: { isActive: boolean }) =>
		`border-b-2 px-1 py-2 text-sm font-medium transition-colors ${
			isActive
				? "border-[#2865A9] text-[#173B69]"
				: "border-transparent text-[#526985] hover:text-[#2865A9]"
		}`;

	return (
		<header className="border-b border-[#BDD1E5] bg-[#EAF4FF]">
			<nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
				<NavLink
					to="/"
					className="text-lg font-bold tracking-wide text-[#173B69]"
				>
					KH Completion
				</NavLink>

				<div className="flex items-center gap-8">
					<NavLink to="/" end className={linkClass}>
						Home
					</NavLink>

					<NavLink to="/worlds" className={linkClass}>
						Worlds
					</NavLink>
				</div>
			</nav>
		</header>
	);
}
