
CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Workout" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "date" DATETIME NOT NULL,
    "duration" TEXT NOT NULL,
    "difficulty" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE IF NOT EXISTS "RefreshToken" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "revoked" BOOLEAN NOT NULL DEFAULT false,
    FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);



INSERT INTO "User" ("id", "fullName", "email", "password") 
VALUES ('user-001', 'Иван Иванов', 'test@example.com', '$2a$10$6ny/XpsGf5M/YfB/yOQZdu0eN9.uDq.S5vS9C5y.S5vS9C5y.S5vS');

INSERT INTO "Workout" ("id", "title", "description", "date", "duration", "difficulty", "userId") VALUES
('w-01', 'Утренняя разминка', 'Легкая растяжка и йога', '2026-05-01 08:00:00', '20 мин', 'Easy', 'user-001'),
('w-02', 'Силовая: Грудь и Трицепс', 'Жим лежа, разводка, брусья', '2026-05-02 18:30:00', '60 мин', 'Hard', 'user-001'),
('w-03', 'Кардио: Бег', 'Бег в парке в среднем темпе', '2026-05-04 07:00:00', '45 мин', 'Medium', 'user-001'),
('w-04', 'День спины', 'Подтягивания, тяга штанги', '2026-05-05 19:00:00', '50 мин', 'Hard', 'user-001'),
('w-05', 'Функциональный тренинг', 'Кроссфит комплекс на выносливость', '2026-05-07 18:00:00', '40 мин', 'Medium', 'user-001'),
('w-06', 'Йога перед сном', 'Медитация и расслабление', '2026-05-08 21:30:00', '30 мин', 'Easy', 'user-001'),
('w-07', 'Тренировка плеч', 'Армейский жим, махи гантелями', '2026-05-10 17:00:00', '55 мин', 'Hard', 'user-001'),
('w-08', 'Велопрогулка', 'Интенсивная езда по пересеченной местности', '2026-05-11 10:00:00', '90 мин', 'Medium', 'user-001'),
('w-09', 'День ног (Приседания)', 'Тяжелые приседания и выпады', '2026-05-13 18:00:00', '70 мин', 'Hard', 'user-001'),
('w-10', 'Бассейн', 'Плавание кролем 1000м', '2026-05-14 09:00:00', '40 мин', 'Medium', 'user-001'),
('w-11', 'Домашняя тренировка', 'Отжимания и пресс', '2026-05-15 08:00:00', '15 мин', 'Easy', 'user-001'),
('w-12', 'HIIT сессия', 'Высокоинтенсивный интервальный тренинг', '2026-05-16 19:00:00', '25 мин', 'Hard', 'user-001'),
('w-13', 'Прогулка в горы', 'Активный подъем', '2026-05-17 11:00:00', '120 мин', 'Medium', 'user-001'),
('w-14', 'Растяжка (Stretching)', 'Развитие гибкости', '2026-05-18 18:00:00', '30 мин', 'Easy', 'user-001'),
('w-15', 'Full Body Workout', 'Все группы мышц за одну сессию', '2026-05-19 17:30:00', '65 мин', 'Hard', 'user-001');