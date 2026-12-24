import QRCode from "qrcode";
import { expect, test } from "@playwright/test";

const presetPayload = Buffer.from(
  JSON.stringify({
    phone: "081234567890",
    msg: "Halo dari preset",
  }),
  "utf-8",
).toString("base64");

test.describe("WAlinkQ launch smoke", () => {
  test("can generate a link and stores it in history", async ({ page }) => {
    await page.goto(`/#p=${presetPayload}`);

    const phoneInput = page.locator("#phone");
    const messageInput = page.locator("#message");
    const submitButton = page.getByRole("button", { name: "Buat Link" });

    await page.getByRole("button", { name: "Muat preset" }).click();
    await expect(phoneInput).toHaveValue("812 3456 7890");

    await messageInput.fill("Halo dari smoke test");
    await expect(submitButton).toBeEnabled();
    await submitButton.click();

    const resultInput = page.getByLabel("Link WhatsApp siap disalin");
    await expect(resultInput).toHaveValue(
      "https://wa.me/6281234567890?text=Halo%20dari%20smoke%20test",
    );

    await page.goto("/riwayat");
    await expect(page.getByText("+6281234567890", { exact: true })).toBeVisible();
    await expect(page.getByText("Halo dari smoke test")).toBeVisible();
  });

  test("asks confirmation before applying preset links", async ({ page }) => {
    await page.goto(`/#p=${presetPayload}`);

    await expect(page.getByRole("heading", { name: "Muat preset dari link?" })).toBeVisible();
    await expect(page.getByText("Halo dari preset")).toBeVisible();

    await page.getByRole("button", { name: "Muat preset" }).click();
    await expect(page.locator("#phone")).toHaveValue("812 3456 7890");
    await expect(page.locator("#message")).toHaveValue("Halo dari preset");
  });

  test("publishes updated privacy and sitemap content", async ({ page }) => {
    await page.goto("/privasi");
    await expect(page.getByRole("heading", { name: "Privasi", exact: true })).toBeVisible();
    await expect(
      page.getByText("WAlinkQ dipublikasikan lewat platform hosting Lovable."),
    ).toBeVisible();
    await expect(page.getByText("Font dimuat dari server WAlinkQ")).toBeVisible();

    const sitemap = await page.request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const xml = await sitemap.text();
    expect(xml).toContain("<loc>https://link-wa.alfindigital.com/</loc>");
    expect(xml).toContain("<loc>https://link-wa.alfindigital.com/pengaturan</loc>");
    expect(xml).toContain("<loc>https://link-wa.alfindigital.com/privasi</loc>");
  });
});

test("source labels switch without stacking and reach the link and QR", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.locator("#phone").fill("081234567890");
  const message = page.locator("#message");
  await message.fill("Halo & harga?");
  await page.getByRole("button", { name: "Instagram", exact: true }).click({ timeout: 4000 });
  await expect(message).toHaveValue("[Instagram] Halo & harga?");
  await page.getByRole("button", { name: "TikTok", exact: true }).click();
  await expect(message).toHaveValue("[TikTok] Halo & harga?");
  await page.getByRole("button", { name: "Buat Link" }).click();
  const link = page.getByLabel("Link WhatsApp siap disalin");
  await expect(link).toHaveValue(
    "https://wa.me/6281234567890?text=%5BTikTok%5D%20Halo%20%26%20harga%3F",
  );
  await page.getByRole("button", { name: "QR code", exact: true }).click();
  const qr = page.getByAltText("QR code link WhatsApp");
  await expect(qr).toBeVisible();
  const expected = QRCode.create(await link.inputValue()).modules;
  const pixels = await qr.evaluate((image: HTMLImageElement, size) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = image.naturalWidth;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(image, 0, 0);
    const step = canvas.width / (size + 4);
    return Array.from({ length: size * size }, (_, i) => {
      const x = ((i % size) + 2.5) * step;
      const y = (Math.floor(i / size) + 2.5) * step;
      return ctx.getImageData(x, y, 1, 1).data[0] < 128 ? 1 : 0;
    });
  }, expected.size);
  expect(pixels).toEqual(Array.from(expected.data));
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Unduh QR" }).click();
  await (await download).saveAs(test.info().outputPath("source.png"));
  await page.getByRole("button", { name: "TikTok", exact: true }).click();
  await expect(message).toHaveValue("Halo & harga?");
  await expect(link).toHaveCount(0);
  await message.fill("[Instagram]\nHalo");
  await page.getByRole("button", { name: "Brosur", exact: true }).click();
  await expect(message).toHaveValue("[Brosur] Halo");
  await message.fill("a".repeat(1000));
  await expect(page.getByRole("button", { name: "Instagram", exact: true })).toBeDisabled();
  await expect(message).toHaveValue("a".repeat(1000));
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBeTruthy();
});
