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

			<div className="mt-4 h-9 overflow-hidden">
				<h2
					className="translate-y-3 text-xl font-semibold text-[#183a70]
                     opacity-0 transition-all duration-300
                     group-hover:translate-y-0 group-hover:opacity-100
                     group-focus-visible:translate-y-0
                     group-focus-visible:opacity-100"
				>
					{world.name}
				</h2>
			</div>
		</button>
	);
}
