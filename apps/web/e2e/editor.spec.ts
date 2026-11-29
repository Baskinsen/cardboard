import { expect, test, type Page } from '@playwright/test';

const SCENE_WIDTH = 1200;

async function canvasPoint(page: Page, x: number, y: number) {
  const box = await page.getByTestId('editor-canvas').boundingBox();
  if (!box) throw new Error('Canvas is not visible');
  const scale = box.width / SCENE_WIDTH;
  return { x: box.x + x * scale, y: box.y + y * scale };
}

async function pixelAt(page: Page, x: number, y: number) {
  return page.getByTestId('editor-canvas').evaluate(
    (canvas: HTMLCanvasElement, point) => {
      const ratio = canvas.width / 1200;
      const data = canvas
        .getContext('2d')
        ?.getImageData(Math.round(point.x * ratio), Math.round(point.y * ratio), 1, 1).data;
      return data ? [data[0], data[1], data[2]] : null;
    },
    { x, y },
  );
}

test('builds a layer, moves it, and undoes and redoes the move', async ({ page }) => {
  await page.goto('/editor');
  await expect(page.getByTestId('editor-canvas')).toBeVisible();

  await page.getByRole('button', { name: 'Rectangle', exact: true }).click();
  const x = page.getByLabel('X', { exact: true });
  await expect(x).toHaveValue('400');
  await expect.poll(() => pixelAt(page, 600, 315)).toEqual([99, 102, 241]);

  const start = await canvasPoint(page, 600, 315);
  const end = await canvasPoint(page, 700, 315);
  await page.mouse.move(start.x, start.y);
  await page.mouse.down();
  await page.mouse.move(end.x, end.y, { steps: 8 });
  await page.mouse.up();

  await expect.poll(async () => Number(await x.inputValue())).toBeGreaterThan(495);
  const moved = await x.inputValue();
  await expect.poll(() => pixelAt(page, 880, 315)).toEqual([99, 102, 241]);

  await page.keyboard.press('ControlOrMeta+z');
  await expect(x).toHaveValue('400');

  await page.keyboard.press('ControlOrMeta+Shift+z');
  await expect(x).toHaveValue(moved);
});

test('deletes the selected layer and brings it back with undo', async ({ page }) => {
  await page.goto('/editor');
  await page.getByRole('button', { name: 'Rectangle', exact: true }).click();
  const layers = page.getByRole('region', { name: 'Layers' });
  await expect(layers.getByRole('button', { name: /Rectangle/, pressed: true })).toBeVisible();

  await page.keyboard.press('Delete');
  await expect(layers.getByText('Rectangle')).toHaveCount(0);

  await page.keyboard.press('ControlOrMeta+z');
  await expect(layers.getByText('Rectangle')).toHaveCount(1);
});

test('types into a text layer directly on the canvas', async ({ page }) => {
  await page.goto('/editor');
  await page.getByRole('button', { name: 'Text', exact: true }).click();

  const editor = page.getByRole('textbox', { name: 'Edit text' });
  await expect(editor).toBeFocused();
  await page.keyboard.type('Hello canvas');
  await page.keyboard.press('Enter');

  await expect(editor).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Layers' })).toContainText('Text');
  await expect(
    page.getByRole('region', { name: 'Properties' }).locator('textarea').first(),
  ).toHaveValue('Hello canvas');

  const point = await canvasPoint(page, 600, 315);
  await page.mouse.dblclick(point.x, point.y);
  await expect(editor).toHaveValue('Hello canvas');
});

test('makes a layer change per card and previews a value', async ({ page }) => {
  await page.goto('/editor');
  const fields = page.getByRole('region', { name: 'Card fields' });
  await expect(fields.getByLabel('Title', { exact: true })).toBeVisible();

  const footer = await canvasPoint(page, 300, 525);
  await page.mouse.click(footer.x, footer.y);
  await page.getByRole('switch', { name: 'Changes per card' }).click();
  await expect(page.getByLabel('Field name')).toHaveValue('footer');
  await expect(fields.getByLabel('Footer', { exact: true })).toBeVisible();

  await fields.getByLabel('Title', { exact: true }).fill('Hello from Cardboard');
  const preview = fields.getByRole('switch', { name: 'Preview' });
  await preview.click();
  await expect(preview).toBeChecked();
});
