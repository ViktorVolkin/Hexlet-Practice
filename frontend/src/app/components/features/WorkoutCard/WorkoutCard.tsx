import { cn } from "@/lib/utils";
import { Activity, Clock, Flame, Star } from "lucide-react";

export interface WorkoutCardProps {
	workout: {
		id: string | number;
		title: string;
		date: string;
		duration: string;
		difficulty: string;
		description?: string | null;
		exercisesCount?: number;
	};
}

export function WorkoutCard({ workout }: WorkoutCardProps) {
	const exercisesCount = workout.exercisesCount ?? 1;

	return (
		<div
			className={cn(
				"relative bg-white rounded-[20px] p-4 flex flex-col gap-3 text-[#212020] shadow-sm",
				"border border-black/10",
			)}>
			<div className="flex justify-between items-start gap-3">
				<h3 className="font-poppins font-medium text-lg">{workout.title}</h3>
				<button className="rounded-full bg-[#E2F163]/10 p-2 text-[#212020] hover:bg-[#E2F163]/20 transition">
					<Star className="w-4 h-4" />
				</button>
			</div>

			<div className="flex gap-4 items-center text-[12px] font-light text-slate-600">
				<div className="flex items-center gap-1">
					<Clock className="w-3 h-3" />
					{workout.duration}
				</div>
				<div className="flex items-center gap-1">
					<Flame className="w-3 h-3" />
					{workout.difficulty}
				</div>
			</div>

			<div className="flex justify-between items-center mt-2 text-[12px] text-slate-500">
				<div className="flex items-center gap-1">
					<Activity className="w-3 h-3" />
					{exercisesCount} exercise{exercisesCount === 1 ? "" : "s"}
				</div>
				<span>{workout.date}</span>
			</div>

			{workout.description ? (
				<p className="text-sm text-slate-600 mt-3 line-clamp-2">
					{workout.description}
				</p>
			) : null}
		</div>
	);
}
