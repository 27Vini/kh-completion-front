import { Link } from "react-router";
import type { World } from "../types";

type Props = {
	world: World;
};

export function WorldCard({ world }: Props) {
	return (
		<Link
			to={`/worlds/${world.id}`}
			aria-label={`Explore ${world.name}`}
			className="group flex w-full flex-col items-center text-center"
		>
			<div className="flex h-56 w-full items-center justify-center">
				<img
					src={world.imageUrl ?? "/images/worlds/placeholder.webp"}
					alt={world.name}
					className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
				/>
			</div>

			<div className="mt-4 flex min-h-16 w-full items-start justify-center px-2">
				<h2
					className="max-w-full translate-y-2 text-center text-lg
                     font-semibold leading-snug text-[#F5A34C]
                     opacity-0 transition-all duration-200
                     group-hover:translate-y-0 group-hover:opacity-100
                     group-focus-visible:translate-y-0
                     group-focus-visible:opacity-100"
				>
					{world.name}
				</h2>
			</div>
		</Link>
	);
}
