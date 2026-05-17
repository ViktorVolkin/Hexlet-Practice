import { ButtonProps } from "./Button.types";
import { cn } from "@/lib/utils";

export const Button = ({
	children,
	variant = "primary",
	className,
	...props
}: ButtonProps) => {
	const styles =
		variant === "primary"
			? "bg-[#E2F163] text-[#232323] shadow-lg shadow-[#E2F163]/10"
			: "bg-white/5 border border-white/10 text-white hover:bg-white/10";

	return (
		<button
			{...props}
			className={cn(
				"w-full font-bold py-4 rounded-2xl transition-all transform active:scale-95",
				styles,
				className,
			)}>
			{children}
		</button>
	);
};
