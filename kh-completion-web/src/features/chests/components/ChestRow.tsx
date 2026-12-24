import type { Chest } from "../types";

type Props = {
	chest: Chest;
};

export function ChestRow({ chest }: Props) {
	return (
		<div
			className="flex items-center gap-5 border-b border-[#303B69]
                 px-4 py-4 transition-colors hover:bg-[#83191E]"
		>
			<img
				src="/images/chests/small-chest.png"
				alt="Treasure chest"
				className="h-16 w-16 shrink-0 object-contain"
			/>

			<div className="flex min-w-0 flex-1 items-center gap-4">
				<img
					src={chest.item.imageUrl ?? "/images/items/placeholder.webp"}
					alt={chest.item.name}
					className="h-12 w-12 shrink-0 object-contain"
				/>

				<span className="text-lg font-semibold text-white">
					{chest.item.name}
				</span>
			</div>
		</div>
	);
}
