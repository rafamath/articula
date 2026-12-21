import i18n from './index';
import { takeMissingKeys } from './jest.setup';

describe('missing translation keys', () => {
  test('a key that is not in en.json is reported', () => {
    // @ts-expect-error: unknown keys are a type error (typed resources, ADR 0001).
    i18n.t('does.not.exist');
    // Consume the report so the global afterEach check in jest.setup.ts doesn't fail this test.
    expect(takeMissingKeys()).toEqual(['does.not.exist']);
  });

  test('a key that is in en.json is not reported', () => {
    i18n.t('placeholder.title');
    expect(takeMissingKeys()).toEqual([]);
  });
});
