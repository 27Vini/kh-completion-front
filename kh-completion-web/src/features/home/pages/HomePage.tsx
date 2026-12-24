import { Link } from "react-router";
import { ChevronRight } from "lucide-react";
import "./HomePage.css";

export function HomePage() {
	return (
		<main className="kh-home">
			<div className="kh-home-heading">
				<span>KINGDOM HEARTS II — FINAL MIX</span>
				<h1 className="kh-font">KH COMPLETION</h1>
				<p>YOUR JOURNEY STARTS HERE</p>
			</div>

			<div className="kh-home-content">
				<section className="kh-menu" aria-label="Main menu">
					<div className="kh-menu-heading kh-font">MENU</div>

					<Link to="/worlds" className="kh-menu-option">
						<span className="kh-pointer">➜</span>
						<span>Explore Worlds</span>
						<ChevronRight size={20} />
					</Link>

					<div className="kh-menu-caption">
						Discover treasures, enemies and materials.
					</div>
				</section>

				<section className="kh-about">
					<div className="kh-section-heading">
						<span className="kh-font">ABOUT THIS JOURNEY</span>
					</div>

					<div className="kh-about-content">
						<p>
							KH Completion started as a personal project inspired by my love
							for Kingdom Hearts II Final Mix.
						</p>

						<p>
							Finding every treasure chest, collecting materials, and
							discovering enemy drops often means searching through multiple
							guides and wiki pages.
						</p>

						<h2>Made by a fan, for the fans.</h2>

						<p>
							My hope is that this becomes a useful companion for everyone who
							loves this game, especially those chasing every achievement and
							100% completion, no matter which platform they play on.
						</p>

						<p>
							Whether this is your first journey or your tenth, I hope it makes
							your adventure a little more enjoyable.
						</p>
					</div>
				</section>
			</div>

			<footer className="kh-home-footer">
				<span>KINGDOM HEARTS II FINAL MIX</span>
				<span>AN UNOFFICIAL FAN PROJECT</span>
			</footer>
		</main>
	);
}
