import { ArrowRight, CalendarDays, Clock3, ShieldCheck } from "lucide-react";
import Button from "../common/Button";

const highlights = [
	{ icon: CalendarDays, title: "Easy appointments", description: "Book in minutes" },
	{ icon: Clock3, title: "24/7 availability", description: "Care when you need it" },
	{ icon: ShieldCheck, title: "Trusted specialists", description: "Experienced doctors" },
];

const HeroSection = () => (
	<section className="relative overflow-hidden bg-slate-50">
		<div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-primary/5" />
		<div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.05fr_0.95fr] lg:min-h-[600px] lg:px-8 lg:py-20">
			<div className="max-w-2xl">
				<span className="inline-flex items-center rounded-full border border-primary/15 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
					Compassionate healthcare
				</span>

				<h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
					Your health deserves{" "}
					<span className="text-primary">expert care.</span>
				</h1>

				<p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
					Connect with trusted doctors, book appointments, and manage your
					healthcare journey—all in one place.
				</p>

				<div className="mt-8 flex flex-col gap-3 sm:flex-row">
					<Button size="lg" className="gap-2">
						Book appointment <ArrowRight className="size-4" />
					</Button>
					<Button variant="outline" size="lg">
						Find a doctor
					</Button>
				</div>

				<div className="mt-10 grid gap-4 sm:grid-cols-3">
					{highlights.map(({ icon: Icon, title, description }) => (
						<div
							key={title}
							className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
						>
							<div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
								<Icon className="size-5" />
							</div>
							<div>
								<p className="text-sm font-semibold text-slate-800">
									{title}
								</p>
								<p className="mt-1 text-xs text-slate-500">
									{description}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>

			<div className="relative mx-auto w-full max-w-lg">
				<div className="absolute -inset-6 rounded-full bg-primary/10 blur-3xl" />
				<div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-blue-100 to-cyan-50 shadow-2xl shadow-slate-300/50">
					<div
						className="absolute inset-0 opacity-30"
						style={{
							backgroundImage:
								"radial-gradient(circle at 20% 20%, #2563eb 0, transparent 35%), radial-gradient(circle at 80% 70%, #06b6d4 0, transparent 30%)",
						}}
					/>
					<div className="absolute bottom-0 left-1/2 h-[88%] w-[70%] -translate-x-1/2 rounded-t-full bg-white/80 shadow-xl" />
					<div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 items-end gap-3">
						<div className="h-32 w-24 rounded-t-[3rem] bg-primary" />
						<div className="mb-4 flex size-20 items-center justify-center rounded-full border-8 border-white bg-slate-100 shadow-lg">
							<span className="text-4xl">🩺</span>
						</div>
					</div>
				</div>

				<div className="absolute -bottom-5 left-1/2 flex w-[88%] -translate-x-1/2 items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
					<div>
						<p className="text-xs text-slate-500">Next available</p>
						<p className="mt-1 text-sm font-bold text-slate-900">
							Today, 10:30 AM
						</p>
					</div>
					<div className="flex size-10 items-center justify-center rounded-full bg-success/10 text-success">
						<CalendarDays className="size-5" />
					</div>
				</div>
			</div>
		</div>
	</section>
);

export default HeroSection;
