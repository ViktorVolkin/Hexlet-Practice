import Link from "next/link";

export function GodBodOnboardingPage() {
	return (
		<div className="relative min-h-[100svh] w-full bg-[#232323] text-white flex items-center justify-center overflow-hidden">
			<img
				className="absolute inset-0 w-full h-full object-cover opacity-40 sm:opacity-50"
				src="/bg-fitness.jpg"
				alt="Background Fitness"
			/>
			<div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#232323]/60 to-[#232323] md:bg-gradient-to-r md:from-[#232323] md:via-[#232323]/40 md:to-transparent" />

			<div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 grid grid-cols-1 md:grid-cols-2 items-center">
				<div className="text-center md:text-left pt-20 md:pt-0">
					<h2 className="text-[#E2F163] text-xl md:text-2xl font-bold uppercase tracking-[0.3em] opacity-90 animate-fade-in">
						Welcome to
					</h2>
					<h1 className="mt-2 text-[#E2F163] text-[72px] sm:text-[90px] lg:text-[120px] font-black italic leading-none drop-shadow-2xl">
						GodBod
					</h1>
					<p className="mt-6 text-zinc-300 text-base md:text-xl max-w-md mx-auto md:mx-0 leading-relaxed">
						Твой персональный трекер активности и контроля веса.
						<span className="hidden sm:inline">
							Профессиональный подход к твоим ежедневным привычкам.
						</span>
						Ничего лишнего — только результат.
					</p>

					<div className="mt-10 mb-20 md:mb-0">
						<Link
							href="/login"
							className="inline-flex w-full sm:w-auto items-center justify-center px-12 bg-[#E2F163] text-[#232323] font-black py-5 rounded-2xl text-lg hover:bg-[#d4e24d] transition-all transform hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(226,241,99,0.3)]">
							НАЧАТЬ ТРЕНИРОВКУ
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
