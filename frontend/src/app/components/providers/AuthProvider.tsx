"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getJson } from "@/lib/api-client";

interface UserPayload {
	id: string;
	fullName: string;
	email: string;
}

interface AuthResponse {
	user: UserPayload;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const router = useRouter();

	const { data, error, isLoading } = useQuery({
		queryKey: ["me"],
		queryFn: async () => {
			const result = await getJson<AuthResponse>("/auth/me", {
				credentials: "include",
			});
			return result.user;
		},
		retry: false,
		refetchOnWindowFocus: false,
	});

	useEffect(() => {
		if (error) {
			router.replace("/login");
		}
	}, [error, router]);

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-[#232323] text-white">
				<p className="animate-pulse">Checking authentication...</p>
			</div>
		);
	}

	if (!data && !isLoading) {
		return null;
	}

	return <>{children}</>;
}
