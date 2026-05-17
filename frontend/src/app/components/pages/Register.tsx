import { AuthPageLayout } from "@/app/components/features/AuthPageLayout/AuthPageLayout";
import { AuthForm } from "@/app/components/features/AuthForm/AuthForm";
import { AUTH_MESSAGES } from "@/app/lib/auth.constants";

export default function SignUp() {
	return (
		<AuthPageLayout
			title={AUTH_MESSAGES.register.title}
			subtitle=""
			backHref="/"
			hasGradient
			headerPosition="left">
			<AuthForm mode="register" />
		</AuthPageLayout>
	);
}
