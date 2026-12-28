// Accessibility scan with axe-core, in the same run as the rest of the tests.
//
// Serious and critical findings fail the test. Moderate and minor ones are printed and attached to
// the report but do not fail it: they are judgement calls (landmark regions, for instance), not
// barriers. A project adds each new screen to SCREENS as it is built.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const SCREENS = [
  {
    name: 'home',
    open: async () => {},
  },
];

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'];

test('the screens have no accessibility violations', async ({ page }, testInfo) => {
  test.slow();
  const found = [];

  for (const screen of SCREENS) {
    await page.goto('/');
    await screen.open(page);
    await page.waitForTimeout(200);

    const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    for (const v of result.violations) {
      found.push({
        screen: screen.name,
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => n.target.join(' ')),
      });
    }
    console.log(
      screen.name +
        ': ' +
        result.violations.length +
        ' violations, ' +
        result.passes.length +
        ' rules passed'
    );
  }

  await testInfo.attach('axe-violations.json', {
    body: JSON.stringify(found, null, 2),
    contentType: 'application/json',
  });

  const blocking = found.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  const described = blocking
    .map((v) => `${v.screen}: [${v.impact}] ${v.id} (${v.help}) on ${v.nodes.join(', ')}`)
    .join('\n');
  expect(blocking, described).toEqual([]);
});
