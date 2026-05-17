import { InputProps } from "./Input.types";

export const Input = ({ label, ...props }: InputProps) => (
	<div className="w-full mb-4">
		<label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 ml-4">
			{label}
		</label>
		<input
			{...props}
			className="w-full bg-white text-[#232323] px-6 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#E2F163] transition"
		/>
	</div>
);
