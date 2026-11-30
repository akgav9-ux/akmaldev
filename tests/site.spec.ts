import { expect, test } from "@playwright/test";

const url = "http://localhost:5173";

test.beforeEach(async ({ page }) => {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
});

test("renders every reference section and loads every image", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await expect(page).toHaveTitle(/AkmalDev/);
  for (const id of [
    "home",
    "portfolio",
    "about",
    "services",
    "process",
    "contacts",
  ]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator(".project-card")).toHaveCount(3);
  await expect(page.locator(".service-item")).toHaveCount(8);
  await expect(page.locator(".process-step")).toHaveCount(6);
  await page.evaluate(async () => {
    for (const image of document.images) {
      image.loading = "eager";
      await image.decode();
    }
  });
  expect(errors).toEqual([]);
});

test("opens project details and restores focus after Escape", async ({
  page,
}) => {
  const project = page.getByRole("button", {
    name: "Подробнее о проекте UZON",
  });
  await project.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "UZON", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Решение", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(project).toBeFocused();
});

test("filters the full portfolio and opens the selected project", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Все проекты", exact: true }).click();
  await expect(page.locator(".gallery-project")).toHaveCount(3);
  await page
    .getByRole("button", { name: "Веб-приложения", exact: true })
    .click();
  await expect(page.locator(".gallery-project")).toHaveCount(1);
  await expect(page.locator(".gallery-project")).toContainText("UZON");
  await page.getByRole("button", { name: "Сайты услуг", exact: true }).click();
  await expect(page.locator(".gallery-project")).toHaveCount(2);
  await page.locator(".gallery-project").first().click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "ВывозМусора СПб", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Хочу похожий проект" }).click();
  await expect(
    page.getByRole("heading", { name: "Обсудим ваш проект?" }),
  ).toBeVisible();
});

test("shows every service and carries the selected service into the form", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Все услуги", exact: true }).click();
  await expect(page.locator(".service-catalogue > button")).toHaveCount(8);
  await page
    .locator(".service-catalogue > button")
    .filter({ hasText: "Лендинги" })
    .click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "Лендинги", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".includes-list > li")).toHaveCount(4);
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Обсудить проект", exact: true })
    .click();
  await expect(page.getByLabel("Что нужно разработать?")).toHaveValue(
    "Лендинги",
  );
});

test("validates contact details and prepares an explicit Telegram draft", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page
    .locator(".hero-actions")
    .getByRole("button", { name: "Обсудить проект" })
    .click();
  await page.getByLabel("Ваше имя").fill("Тестовый клиент");
  await page.getByLabel("Как с вами связаться").fill("неверный контакт");
  await page.getByLabel("Что нужно разработать?").selectOption("Сайты услуг");
  await page
    .getByLabel("Пара слов о проекте")
    .fill("Нужен современный сайт для студии.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Подготовить сообщение" }).click();
  await expect(page.getByRole("alert")).toContainText("Укажите корректный");
  await page.getByLabel("Как с вами связаться").fill("client@example.com");
  await page.getByRole("button", { name: "Подготовить сообщение" }).click();
  await expect(
    page.getByRole("heading", { name: "Сообщение готово" }),
  ).toBeVisible();
  await expect(page.getByLabel("Подготовленное сообщение")).toHaveValue(
    /Тестовый клиент/,
  );
  const telegram = page.getByRole("link", {
    name: "Открыть Telegram",
    exact: true,
  });
  expect(
    decodeURIComponent((await telegram.getAttribute("href")) ?? ""),
  ).toContain("client@example.com");
  await page.getByRole("button", { name: "Скопировать", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Скопировано", exact: true }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "Нужен современный сайт",
  );
  await page.getByRole("button", { name: "Изменить заявку" }).click();
  await expect(page.getByLabel("Ваше имя")).toHaveValue("Тестовый клиент");
  await expect(page.getByLabel("Что нужно разработать?")).toHaveValue(
    "Сайты услуг",
  );
});

test("navigates through the six process stages", async ({ page }) => {
  await page.locator(".process-step").first().click();
  await expect(
    page.getByRole("heading", { name: "Обсуждение задачи", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Назад", exact: true }),
  ).toBeDisabled();
  for (let index = 1; index < 6; index++) {
    await page.getByRole("button", { name: "Следующий этап" }).click();
    await expect(page.getByRole("dialog").locator(".eyebrow")).toHaveText(
      `Этап ${index + 1} из 6`,
    );
  }
  await page.getByRole("button", { name: "Начнем проект" }).click();
  await expect(
    page.getByRole("heading", { name: "Обсудим ваш проект?" }),
  ).toBeVisible();
});

test("opens the about section details and closes by button", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Узнать больше" }).click();
  await expect(
    page.getByRole("heading", { name: "Привет, я Акмал." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Закрыть окно" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("mobile navigation opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await expect(
    page.getByRole("navigation", { name: "Мобильная навигация" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Мобильная навигация" })
    .getByRole("link", { name: "Услуги" })
    .click();
  await expect(page).toHaveURL(/#services$/);
  await expect(
    page.getByRole("navigation", { name: "Мобильная навигация" }),
  ).toHaveCount(0);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("button", { name: "Открыть меню" }).click();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("navigation", { name: "Мобильная навигация" }),
  ).toHaveCount(0);
});

for (const width of [320, 390, 640, 768, 900, 1024, 1440, 1920]) {
  test(`no page overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const scrollWidth = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(scrollWidth).toBeLessThanOrEqual(width);
    await expect(page.locator("#hero-title")).toBeVisible();
    await expect(page.locator("#contacts")).toBeAttached();
  });
}

test("contact links target the configured channels", async ({ page }) => {
  await expect(page.locator(".telegram-button")).toHaveAttribute(
    "href",
    "https://t.me/akmaldev",
  );
  await expect(
    page.getByRole("link", { name: "+998 90 123 45 67" }),
  ).toHaveAttribute("href", "tel:+998901234567");
  await expect(
    page.getByRole("link", { name: "hello@akmaldev.uz" }),
  ).toHaveAttribute("href", "mailto:hello@akmaldev.uz");
});

test("dialog keeps keyboard focus inside and closes on backdrop click", async ({
  page,
}) => {
  await page.locator(".hero-actions button").click();
  await expect(page.getByLabel("Ваше имя")).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    page.getByRole("button", { name: "Закрыть окно" }),
  ).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(
    page.getByRole("button", { name: "Подготовить сообщение" }),
  ).toBeFocused();
  await page.mouse.click(4, 4);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("all portfolio projects remain reachable on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".project-card").last().click();
  await expect(
    page
      .getByRole("dialog")
      .getByRole("heading", { name: "Ремонт квартир", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Закрыть окно" }).click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});
