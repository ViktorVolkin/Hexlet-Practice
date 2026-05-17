import { AuthPageLayout } from "@/app/components/features/AuthPageLayout/AuthPageLayout";
import { AuthForm } from "@/app/components/features/AuthForm/AuthForm";
import { AUTH_MESSAGES } from "@/app/lib/auth.constants";

export function LogInPage() {
	return (
		<AuthPageLayout
			title={AUTH_MESSAGES.login.title}
			subtitle={AUTH_MESSAGES.login.description}
			backHref="/"
			headerPosition="center">
			<AuthForm mode="login" />
		</AuthPageLayout>
	);
}
