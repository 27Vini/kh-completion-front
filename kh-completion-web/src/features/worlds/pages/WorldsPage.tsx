import { useQuery } from "@tanstack/react-query";
import { worldService } from "../api/worldService";
import { WorldCard } from "../components/WorldCard";

export function WorldsPage() {
	const {
		data: worlds,
		isPending,
		isError,
	} = useQuery({
		queryKey: ["worlds"],
		queryFn: worldService.getAll,
	});

	if (isPending) return <p>Loading worlds...</p>;
	if (isError) return <p>Could not load worlds.</p>;

	return (
		<main className="min-h-screen bg-[#EAF4FF] px-6 py-12">
			<div className="mx-auto max-w-7xl">
				<header className="mb-14 text-center">
					<p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#4169ae]">
						Kingdom Hearts II Final Mix
					</p>

					<h1 className="text-5xl font-bold text-[#183a70]">Worlds</h1>

					<p className="mt-4 text-slate-600">
						Select a world to explore its treasures and enemies.
					</p>
				</header>

				<div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
					{worlds?.map((world) => (
						<WorldCard key={world.id} world={world} />
					))}
				</div>
			</div>
		</main>
	);
}
