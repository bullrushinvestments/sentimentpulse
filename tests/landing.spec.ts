import { test, expect } from '@playwright/test';

test.describe('SentimentPulse Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct page title', async ({ page }) => {
    await expect(page).toHaveTitle(/SentimentPulse/);
  });

  test('displays hero section with headline', async ({ page }) => {
    const headline = page.locator('h1');
    await expect(headline).toContainText('Turn Customer Feedback Into Actionable Insights');
  });

  test('displays brand name in hero', async ({ page }) => {
    await expect(page.getByText('SentimentPulse').first()).toBeVisible();
  });

  test('has call-to-action buttons', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Start free trial' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Book a demo' })).toBeVisible();
  });

  test('displays key metrics in hero', async ({ page }) => {
    await expect(page.getByText('92%')).toBeVisible();
    await expect(page.getByText('Sentiment accuracy')).toBeVisible();
    await expect(page.getByText('3 min')).toBeVisible();
    await expect(page.getByText('24/7', { exact: true })).toBeVisible();
  });

  test('features section is visible', async ({ page }) => {
    const featuresSection = page.locator('#features');
    await expect(featuresSection).toBeVisible();
    await expect(featuresSection.getByText('Features')).toBeVisible();
  });

  test('displays all 6 feature cards', async ({ page }) => {
    const featureCards = page.locator('#features').locator('[class*="rounded-xl"]');
    await expect(featureCards).toHaveCount(6);
  });

  test('pricing section displays 3 plans', async ({ page }) => {
    const pricingSection = page.locator('#pricing');
    await expect(pricingSection).toBeVisible();

    await expect(pricingSection.getByRole('heading', { name: 'Starter', exact: true })).toBeVisible();
    await expect(pricingSection.getByRole('heading', { name: 'Growth', exact: true })).toBeVisible();
    await expect(pricingSection.getByRole('heading', { name: 'Pro', exact: true })).toBeVisible();
  });

  test('displays correct pricing amounts', async ({ page }) => {
    const pricingSection = page.locator('#pricing');
    await expect(pricingSection.getByText('$49')).toBeVisible();
    await expect(pricingSection.getByText('$99')).toBeVisible();
    await expect(pricingSection.getByText('$199')).toBeVisible();
  });

  test('contact form has all required fields', async ({ page }) => {
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeVisible();

    await expect(page.locator('#fullName')).toBeVisible();
    await expect(page.locator('#workEmail')).toBeVisible();
    await expect(page.locator('#companySize')).toBeVisible();
    await expect(page.locator('#message')).toBeVisible();
  });

  test('form labels are properly associated with inputs', async ({ page }) => {
    const fullNameLabel = page.locator('label[for="fullName"]');
    await expect(fullNameLabel).toBeVisible();
    await expect(fullNameLabel).toContainText('Full name');

    const emailLabel = page.locator('label[for="workEmail"]');
    await expect(emailLabel).toBeVisible();
    await expect(emailLabel).toContainText('Work email');
  });

  test('submit button is visible in contact form', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Request a demo' })).toBeVisible();
  });

  test('footer displays brand name', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
    await expect(footer.getByText('SentimentPulse')).toBeVisible();
  });

  test('footer navigation has correct links', async ({ page }) => {
    const footerNav = page.locator('footer nav');
    await expect(footerNav.getByText('Product')).toBeVisible();
    await expect(footerNav.getByText('Pricing')).toBeVisible();
    await expect(footerNav.getByText('Security')).toBeVisible();
    await expect(footerNav.getByText('Contact')).toBeVisible();
  });

  test('page has no accessibility violations for headings', async ({ page }) => {
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    const h2Elements = page.locator('h2');
    await expect(h2Elements).toHaveCount(3);
  });

  test('navigation anchor links exist', async ({ page }) => {
    await expect(page.locator('a[href="#features"]')).toBeVisible();
    await expect(page.locator('a[href="#pricing"]')).toBeVisible();
    await expect(page.locator('a[href="#contact"]')).toBeVisible();
  });
});
