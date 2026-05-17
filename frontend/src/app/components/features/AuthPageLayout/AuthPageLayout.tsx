import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AuthPageLayoutProps {
	children: ReactNode;
	title: string;
	subtitle?: string;
	backHref?: string;
	hasGradient?: boolean;
	headerPosition?: "left" | "center";
}

export function AuthPageLayout({
	children,
	title,
	subtitle,
	backHref = "/",
	hasGradient = false,
	headerPosition = "center",
}: AuthPageLayoutProps) {
	return (
		<div className="relative min-h-[100svh] w-full bg-[#232323] text-white flex items-center justify-center p-4 overflow-hidden">
			{}
			{hasGradient && (
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#b3a0ff]/20 blur-[120px] rounded-full -z-10" />
			)}

			{}
			<div className="relative z-10 w-full max-w-[480px] bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10 rounded-[40px] shadow-2xl">
				{}
				{headerPosition === "left" ? (
					<div className="flex items-center justify-between mb-8">
						<Link
							href={backHref}
							aria-label="Go back"
							className="p-2 hover:bg-white/10 rounded-full transition">
							<ArrowLeft
								size={20}
								className="text-[#E2F163]"
							/>
						</Link>
						<h1 className="text-xl font-bold text-[#E2F163]">{title}</h1>
						<div className="w-9" />
					</div>
				) : (
					<>
						<Link
							href={backHref}
							aria-label="Go back"
							className="absolute top-8 left-8 p-2 hover:bg-white/10 rounded-full transition">
							<ArrowLeft
								size={20}
								className="text-[#E2F163]"
							/>
						</Link>

						<div className="text-center mb-8">
							<h1 className="text-3xl font-bold mb-2">{title}</h1>
							{subtitle && (
								<p className="text-zinc-400 text-sm leading-relaxed px-4">
									{subtitle}
								</p>
							)}
						</div>
					</>
				)}

				{}
				{children}
			</div>

			{}
			{headerPosition === "center" && (
				<div className="hidden lg:block absolute bottom-10 right-10 opacity-10">
					<h2 className="text-[120px] font-black italic text-[#E2F163]">
						GodBod
					</h2>
				</div>
			)}
		</div>
	);
}
