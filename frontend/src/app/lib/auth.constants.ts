export const AUTH_COLORS = {
	primary: "#E2F163",
	primaryDark: "#232323",
	primaryHover: "#d4e24d",
	accent: "#b3a0ff",
} as const;

export const AUTH_MESSAGES = {
	login: {
		title: "Welcome",
		description:
			"Войди в свой аккаунт GodBod, чтобы продолжить путь к идеальной форме.",
		submit: "Log In",
		toggle: "Don't have an account?",
		toggleLink: "Sign Up",
	},
	register: {
		title: "Let's start!",
		description: "Заполните поля, чтобы создать новый аккаунт GodBod.",
		submit: "Sign Up",
		toggle: "Already have an account?",
		toggleLink: "Log in",
		successMessage: "Аккаунт создан успешно",
	},
	login_short: {
		successMessage: "Вход выполнен",
	},
	errors: {
		network: "Ошибка при выполнении запроса",
		email: "Введите корректный email",
		password: "Пароль должен содержать минимум 8 символов",
		passwordMismatch: "Пароли должны совпадать",
		fullName: "Укажите ваше имя",
	},
} as const;
