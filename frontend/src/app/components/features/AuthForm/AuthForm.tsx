"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/app/components/ui/Button/Button";
import { FormField } from "@/app/components/features/FormField/FormField";
import { postJson } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import { AUTH_MESSAGES } from "@/app/lib/auth.constants";
import type { AuthFormProps } from "./AuthForm.types";

const loginSchema = z.object({
	email: z.string().email(AUTH_MESSAGES.errors.email),
	password: z.string().min(8, AUTH_MESSAGES.errors.password),
});

const registerSchema = loginSchema
	.extend({
		fullName: z.string().min(2, AUTH_MESSAGES.errors.fullName),
		confirmPassword: z.string().min(8, AUTH_MESSAGES.errors.password),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: AUTH_MESSAGES.errors.passwordMismatch,
		path: ["confirmPassword"],
	});

type AuthFormValues = {
	fullName?: string;
	email: string;
	password: string;
	confirmPassword?: string;
};

export function AuthForm({ mode = "login" }: AuthFormProps) {
	const router = useRouter();
	const isRegister = mode === "register";

	const [loading, setLoading] = useState(false);
	const [serverError, setServerError] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);

	const schema = isRegister ? registerSchema : loginSchema;

	const {
		register,
		handleSubmit,
		formState: { errors, isValid },
		reset,
	} = useForm<AuthFormValues>({
		resolver: zodResolver(schema as any),
		mode: "onChange",
		defaultValues: {
			fullName: "",
			email: "",
			password: "",
			confirmPassword: "",
		},
	});

	const onSubmit = async (values: AuthFormValues) => {
		const endpoint = isRegister ? "/auth/register" : "/auth/login";
		const { confirmPassword, ...submitData } = values;
		const payload = isRegister
			? submitData
			: { email: values.email, password: values.password };

		setLoading(true);
		setServerError(null);
		setSuccessMessage(null);

		try {
			const response = await postJson<{ message?: string }>(endpoint, payload, {
				credentials: "include",
			});

			const successMsg = isRegister
				? AUTH_MESSAGES.register.successMessage
				: AUTH_MESSAGES.login_short.successMessage;

			setSuccessMessage(response.message || successMsg);

			if (isRegister) {
				reset();
			} else {
				router.push("/");
			}
		} catch (error) {
			setServerError(
				error instanceof Error ? error.message : AUTH_MESSAGES.errors.network,
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="w-full max-w-md mx-auto">
			<form
				onSubmit={handleSubmit(onSubmit)}
				noValidate
				className="space-y-5">
				{isRegister && (
					<FormField
						label="Full Name"
						type="text"
						placeholder="John Doe"
						register={register}
						name="fullName"
						error={errors.fullName}
					/>
				)}

				<FormField
					label="Email"
					type="email"
					placeholder="example@example.com"
					register={register}
					name="email"
					error={errors.email}
				/>

				<FormField
					label="Password"
					type="password"
					placeholder="********"
					register={register}
					name="password"
					error={errors.password}
				/>

				{isRegister && (
					<FormField
						label="Confirm Password"
						type="password"
						placeholder="********"
						register={register}
						name="confirmPassword"
						error={errors.confirmPassword}
					/>
				)}

				<div className="min-h-[24px] mt-4">
					{serverError && (
						<p className="text-sm text-rose-400 text-center bg-rose-400/10 py-2 px-3 rounded-xl border border-rose-400/20">
							{serverError}
						</p>
					)}
					{successMessage && (
						<p className="text-sm text-emerald-400 text-center bg-emerald-400/10 py-2 px-3 rounded-xl border border-emerald-400/20">
							{successMessage}
						</p>
					)}
				</div>

				<Button
					type="submit"
					disabled={!isValid || loading}
					className={cn(
						"mt-2",
						loading && "cursor-wait opacity-80",
						!isValid && !loading && "opacity-50 grayscale-[0.5]",
					)}>
					{loading
						? "Отправка..."
						: isRegister
							? AUTH_MESSAGES.register.submit
							: AUTH_MESSAGES.login.submit}
				</Button>
			</form>

			<p className="mt-6 text-center text-sm text-zinc-400">
				{isRegister
					? AUTH_MESSAGES.register.toggle
					: AUTH_MESSAGES.login.toggle}{" "}
				<Link
					href={isRegister ? "/login" : "/register"}
					className="text-[#E2F163] font-bold hover:underline transition-colors">
					{isRegister
						? AUTH_MESSAGES.register.toggleLink
						: AUTH_MESSAGES.login.toggleLink}
				</Link>
			</p>
		</div>
	);
}
