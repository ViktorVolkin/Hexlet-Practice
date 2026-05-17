"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
	Search,
	User,
	Bell,
	ArrowLeft,
	Home,
	Bookmark,
	Settings,
	Clock,
	Dumbbell,
	Flame,
	Star,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/app/components/ui/Button";
import { Input } from "@/app/components/ui/Input";
import { WorkoutCard } from "@/app/components/features/WorkoutCard/WorkoutCard";
import { getJson, postJson } from "@/lib/api-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface Workout {
	id: string;
	title: string;
	date: string;
	duration: string;
	difficulty: string;
	description?: string | null;
	exercises: string;
	color: string;
}

interface WorkoutForm {
	title: string;
	description: string;
	date: string;
	duration: string;
	difficulty: string;
}

const initialFormState: WorkoutForm = {
	title: "",
	description: "",
	date: "",
	duration: "",
	difficulty: "",
};

export const workoutSchema = z.object({
	title: z.string().min(3, "Title too short"),
	description: z.string().optional(),
	date: z.string().min(1, "Date is required"),
	duration: z.string().min(1, "Duration is required"),
	difficulty: z.string().min(1, "Difficulty is required"),
});

export type WorkoutFormValues = z.infer<typeof workoutSchema>;

export default function Dashboard() {
	const [modalOpen, setModalOpen] = useState(false);
	const queryClient = useQueryClient();

	const { data: workoutsData, isLoading } = useQuery({
		queryKey: ["workouts"],
		queryFn: () =>
			getJson<{ workouts: any[] }>("/workouts/mine", {
				credentials: "include",
			}),
	});

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<WorkoutFormValues>({
		resolver: zodResolver(workoutSchema),
	});

	const mutation = useMutation({
		mutationFn: (newWorkout: WorkoutFormValues) =>
			postJson("/workouts", newWorkout, { credentials: "include" }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["workouts"] });
			setModalOpen(false);
			reset();
		},
	});

	const onSubmit = (data: WorkoutFormValues) => {
		mutation.mutate(data);
	};

	return (
		<div className="min-h-screen bg-[#232323] text-white pb-24">
			{}

			<main className="px-6 max-w-5xl mx-auto space-y-6">
				<div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
					<div>
						<h2 className="text-zinc-400 uppercase tracking-widest text-xs font-bold">
							Your Favorites
						</h2>
						<p className="text-white/70 mt-1 text-sm">
							Save and manage your workout routines.
						</p>
					</div>
					<Button
						className="max-w-[220px]"
						onClick={() => setModalOpen(true)}>
						Create Workout
					</Button>
				</div>

				{}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{isLoading ? (
						<p>Loading...</p>
					) : (
						workoutsData?.workouts.map((workout: any) => (
							<div
								key={workout.id}
								className="relative group p-6 rounded-[32px] bg-white/5 border border-white/10 overflow-hidden">
								<div className="absolute top-0 right-0 w-32 h-32 blur-[60px] -mr-16 -mt-16 bg-emerald-500/20" />
								<div className="relative z-10">
									<span className="text-[10px] text-zinc-500 font-mono">
										{new Date(workout.date).toLocaleDateString()}
									</span>
									<h3 className="text-xl font-bold mb-6 mt-2">
										{workout.title}
									</h3>
									<div className="space-y-3">
										<div className="flex items-center gap-3 text-sm text-zinc-300">
											<Clock className="w-4 h-4 text-[#E2F163]" />{" "}
											{workout.duration}
										</div>
										<div className="flex items-center gap-3 text-sm text-zinc-300">
											<Flame className="w-4 h-4 text-[#E2F163]" />{" "}
											{workout.difficulty}
										</div>
									</div>
								</div>
							</div>
						))
					)}
				</div>
			</main>

			{}
			{modalOpen && (
				<div className="fixed inset-0 z-50 flex items-center justify-center px-4">
					<div
						className="fixed inset-0 bg-black/70"
						onClick={() => setModalOpen(false)}
					/>
					<div className="relative z-10 w-full max-w-2xl rounded-[32px] bg-[#151515] p-8 border border-white/10">
						<h2 className="text-2xl font-bold mb-6">Create Workout</h2>

						<form
							onSubmit={handleSubmit(onSubmit)}
							className="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div className="md:col-span-2">
								<Input
									{...register("title")}
									label="Workout title"
									placeholder="Back Squat Session"
								/>
								{errors.title && (
									<p className="text-red-400 text-xs mt-1 ml-4">
										{errors.title.message}
									</p>
								)}
							</div>

							<div className="md:col-span-2">
								<label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2 ml-4">
									Notes
								</label>
								<textarea
									{...register("description")}
									className="w-full bg-white text-[#232323] px-6 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#E2F163]"
								/>
							</div>

							<div>
								<Input
									{...register("date")}
									type="date"
									label="Date"
								/>
								{errors.date && (
									<p className="text-red-400 text-xs mt-1 ml-4">
										{errors.date.message}
									</p>
								)}
							</div>
							<div>
								<Input
									{...register("duration")}
									label="Duration"
									placeholder="60 Minutes"
								/>
								{errors.duration && (
									<p className="text-red-400 text-xs mt-1 ml-4">
										{errors.duration.message}
									</p>
								)}
							</div>

							<div className="md:col-span-2">
								<Input
									{...register("difficulty")}
									label="Difficulty"
									placeholder="Hard"
								/>
								{errors.difficulty && (
									<p className="text-red-400 text-xs mt-1 ml-4">
										{errors.difficulty.message}
									</p>
								)}
							</div>

							<div className="md:col-span-2 mt-4">
								<Button
									type="submit"
									disabled={mutation.isPending}>
									{mutation.isPending ? "Saving..." : "Save Workout"}
								</Button>
							</div>
						</form>
					</div>
				</div>
			)}
		</div>
	);
}
