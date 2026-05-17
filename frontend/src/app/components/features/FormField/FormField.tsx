import { FieldError } from "react-hook-form";
import { Input } from "@/app/components/ui/Input/Input";
import { cn } from "@/lib/utils";

interface FormFieldProps {
	label: string;
	type?: string;
	placeholder?: string;
	error?: FieldError;
	isRegister?: boolean;
	required?: boolean;
	register: any;
	name: string;
}

export function FormField({
	label,
	type = "text",
	placeholder,
	error,
	register,
	name,
}: FormFieldProps) {
	return (
		<div>
			<Input
				label={label}
				type={type}
				placeholder={placeholder}
				{...register(name)}
				aria-invalid={!!error}
				aria-describedby={error ? `${name}-error` : undefined}
			/>
			{error && (
				<p
					id={`${name}-error`}
					className="text-sm text-rose-400 mt-1 ml-3 animate-pulse">
					{error.message}
				</p>
			)}
		</div>
	);
}
