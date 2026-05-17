import { AppProviders } from "@/app/components/providers/AppProviders";
import { AuthProvider } from "@/app/components/providers/AuthProvider";
import MainPage from "@/app/components/pages/MainPage";

export default function Page() {
	return (
		<AppProviders>
			<AuthProvider>
				<MainPage />
			</AuthProvider>
		</AppProviders>
	);
}
