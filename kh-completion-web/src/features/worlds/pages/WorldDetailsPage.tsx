import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router";

import { worldService } from "../api/worldService";
import { chestService } from "../../chests/api/chestService";
import { ChestRow } from "../../chests/components/ChestRow";
import type { Chest } from "../../chests/types";

export function WorldDetailsPage() {
	const { worldId } = useParams();

	const id = Number(worldId);
	const validId = Number.isInteger(id) && id > 0;

	const {
		data: worlds,
		isPending: loadingWorlds,
		isError: worldsError,
	} = useQuery({
		queryKey: ["worlds"],
		queryFn: worldService.getAll,
	});

	const {
		data: chests,
		isPending: loadingChests,
		isError: chestsError,
	} = useQuery({
		queryKey: ["chests", id],
		queryFn: () => chestService.getByWorldId(id),
		enabled: validId,
	});

	if (!validId) {
		return <p className="p-8 text-white">Invalid world.</p>;
	}

	if (loadingWorlds || loadingChests) {
		return <p className="p-8 text-white">Loading treasures...</p>;
	}

	if (worldsError || chestsError) {
		return <p className="p-8 text-white">Could not load this world.</p>;
	}

	const world = worlds.find((w) => w.id === id);

	if (!world) {
		return <p className="p-8 text-white">World not found.</p>;
	}

	const chestsByLocation = (chests ?? []).reduce<Record<string, Chest[]>>(
		(groups, chest) => {
			(groups[chest.location] ??= []).push(chest);
			return groups;
		},
		{},
	);

	return (
		<main className="min-h-screen bg-[#070B32] px-6 py-12 text-white">
			<div className="mx-auto max-w-6xl">
				<Link
					to="/worlds"
					className="text-sm font-semibold text-[#55D7F5] hover:text-white"
				>
					← Back to Worlds
				</Link>

				<header className="mt-10 mb-12 flex flex-wrap items-center gap-8">
					{world.imageUrl && (
						<img
							src={world.imageUrl}
							alt={world.name}
							className="h-32 w-32 object-contain"
						/>
					)}

					<div>
						<p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F5A34C]">
							Kingdom Hearts II Final Mix
						</p>

						<h1 className="kh-font text-3xl text-white md:text-4xl">
							{world.name}
						</h1>

						<p className="mt-4 text-[#55D7F5]">
							{chests?.length ?? 0} Treasure Chests
						</p>
					</div>
				</header>

				<div className="mb-8 bg-[#142AFF] px-6 py-3">
					<h2 className="kh-font text-xl text-white">TREASURE CHESTS</h2>
				</div>

				{Object.entries(chestsByLocation).length === 0 ? (
					<p className="text-[#B9C7FF]">
						No treasure chests registered for this world.
					</p>
				) : (
					<div className="space-y-10">
						{Object.entries(chestsByLocation).map(
							([location, locationChests]) => (
								<section key={location}>
									<div className="border-b-2 border-[#243AFF] px-4 py-3">
										<h3 className="text-xl font-semibold text-[#F5A34C]">
											{location}
										</h3>
									</div>

									<div className="bg-[#101449]">
										{locationChests.map((chest) => (
											<ChestRow key={chest.id} chest={chest} />
										))}
									</div>
								</section>
							),
						)}
					</div>
				)}
			</div>
		</main>
	);
}
