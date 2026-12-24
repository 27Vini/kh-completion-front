import { NavLink } from "react-router";

export function Navbar() {
	const linkClass = ({ isActive }: { isActive: boolean }) =>
		`px-3 py-2 text-sm font-semibold uppercase tracking-wide
    transition-colors ${
			isActive ? "text-[#F5A34C]" : "text-[#B9C7FF] hover:text-white"
		}`;

	return (
		<header className="border-b-[3px] border-[#243AFF] bg-[#10177D]">
			<nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
				<NavLink to="/" className="kh-font text-base italic text-white">
					KH COMPLETION
				</NavLink>

				<div className="flex items-center gap-5">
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
