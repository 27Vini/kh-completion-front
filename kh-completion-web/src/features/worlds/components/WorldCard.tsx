import type { World } from "../types";

type Props = {
	world: World;
};

export function WorldCard({ world }: Props) {
	return (
		<button
			type="button"
			aria-label={world.name}
			className="group flex w-full flex-col items-center bg-transparent text-center cursor-pointer"
		>
			<div className="relative flex h-56 w-full items-center justify-center">
				<img
					src={world.imageUrl ?? "/images/worlds/placeholder.webp"}
					alt={world.name}
					className="relative z-10 h-full w-full object-contain
                     transition-all duration-300 ease-out
                     group-hover:scale-110
                     group-hover:drop-shadow-[0_0_18px_rgba(59,130,246,0.6)]"
				/>
			</div>

			<div className="mt-4 flex min-h-16 w-full items-start justify-center px-2">
				<h2
					className="max-w-full text-center text-lg leading-snug
               font-semibold text-[#F5A34C]
               opacity-0 translate-y-2
               transition-all duration-200
               group-hover:opacity-100
               group-hover:translate-y-0
               group-focus-visible:opacity-100
               group-focus-visible:translate-y-0"
				>
					{world.name}
				</h2>
			</div>
		</button>
	);
}
