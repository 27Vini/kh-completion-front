import { Link } from "react-router";

export function HomePage() {
	return (
		<main className="mx-auto max-w-6xl px-6 py-20">
			<section className="mb-20 max-w-3xl">
				<span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#3974BB]">
					Kingdom Hearts II Final Mix
				</span>

				<h1 className="mt-6 text-5xl font-bold leading-tight text-[#173B69] md:text-6xl">
					Your journey,
					<br />
					organized.
				</h1>

				<p className="mt-6 max-w-xl text-lg leading-relaxed text-[#435C78]">
					Explore worlds, discover treasures, and find out which enemies drop
					the materials you need.
				</p>

				<Link
					to="/worlds"
					className="mt-8 inline-block bg-[#2865A9] px-7 py-3 font-semibold text-white transition-colors hover:bg-[#173B69]"
				>
					Explore Worlds
				</Link>
			</section>

			<section className="border-t border-[#BDD1E5] pt-12">
				<h2 className="mb-6 text-3xl font-semibold text-[#173B69]">
					Why this project exists
				</h2>

				<div className="max-w-3xl space-y-5 text-lg leading-relaxed text-[#435C78]">
					<p>
						KH Completion started as a personal project inspired by my love for
						Kingdom Hearts II Final Mix.
					</p>

					<p>
						Finding every treasure chest, collecting materials, and discovering
						enemy drops often means searching through multiple guides and wiki
						pages. This project aims to bring all that information together in
						one place, making the journey toward 100% completion a little
						easier.
					</p>

					<p className="font-semibold text-[#173B69]">
						Made by a fan, for the fans.
					</p>

					<p>
						My hope is that KH Completion becomes a useful companion for
						everyone who loves this game as much as I do, especially those
						determined to unlock every achievement and experience everything
						Kingdom Hearts II Final Mix has to offer, no matter which platform
						they play on.
					</p>

					<p>
						Whether you're revisiting the game or experiencing it for the first
						time, I hope this project makes your journey a little more
						enjoyable.
					</p>
				</div>
			</section>
		</main>
	);
}
