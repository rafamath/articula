// Checks that the lint setup fails when it should (#18).
// Run with `npm run test:lint-rules` (Node's built-in test runner).
//
// Each case lints a snippet under a virtual file path, so the folder-based rules in
// eslint.config.js apply without creating files on disk.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ESLint } from 'eslint';

const eslint = new ESLint();

async function lint(code, filePath) {
  const [result] = await eslint.lintText(code, { filePath });
  return result.messages;
}

function ruleIds(messages) {
  return messages.map((m) => m.ruleId);
}

const SQLITE_RULES = ['no-restricted-imports', 'no-restricted-syntax'];

function sqliteErrors(messages) {
  return messages.filter((m) => SQLITE_RULES.includes(m.ruleId) && m.severity === 2);
}

// expo-sqlite outside src/data/ must fail.

const forbidden = [
  {
    name: 'static import in src/ui',
    file: 'src/ui/Foo.tsx',
    code: "import * as SQLite from 'expo-sqlite';\n\nexport const db = SQLite;\n",
    rule: 'no-restricted-imports',
  },
  {
    name: 'type-only import in src/domain',
    file: 'src/domain/flare.ts',
    code: "import type { SQLiteDatabase } from 'expo-sqlite';\n\nexport type Db = SQLiteDatabase;\n",
    rule: 'no-restricted-imports',
  },
  {
    name: 're-export in src/app',
    file: 'src/app/index.tsx',
    code: "export * from 'expo-sqlite';\n",
    rule: 'no-restricted-imports',
  },
  {
    name: 'subpath import in src/ui',
    file: 'src/ui/Foo.tsx',
    code: "import 'expo-sqlite/kv-store';\n",
    rule: 'no-restricted-imports',
  },
  {
    name: 'require() in src/domain',
    file: 'src/domain/flare.ts',
    code: "export const db = require('expo-sqlite');\n",
    rule: 'no-restricted-syntax',
  },
  {
    name: 'dynamic import() in src/ui',
    file: 'src/ui/Foo.tsx',
    code: "export async function load() {\n  return import('expo-sqlite/kv-store');\n}\n",
    rule: 'no-restricted-syntax',
  },
];

for (const c of forbidden) {
  test(`expo-sqlite is rejected: ${c.name}`, async () => {
    const messages = await lint(c.code, c.file);
    const errors = sqliteErrors(messages);
    assert.ok(
      errors.some((m) => m.ruleId === c.rule),
      `expected a ${c.rule} error, got: ${JSON.stringify(ruleIds(messages))}`,
    );
  });
}

// Control: the same imports inside src/data/ are allowed.

test('expo-sqlite is allowed in src/data (import, require, import())', async () => {
  const code =
    "import * as SQLite from 'expo-sqlite';\n\n" +
    'export const a = SQLite;\n' +
    "export const b = require('expo-sqlite');\n" +
    "export async function load() {\n  return import('expo-sqlite/kv-store');\n}\n";
  const messages = await lint(code, 'src/data/db.ts');
  assert.deepEqual(sqliteErrors(messages), []);
});

// Prettier runs through ESLint.

test('badly formatted code fails with prettier/prettier', async () => {
  const messages = await lint('export const   answer =42\n', 'src/ui/Foo.tsx');
  assert.ok(
    messages.some((m) => m.ruleId === 'prettier/prettier' && m.severity === 2),
    `expected a prettier/prettier error, got: ${JSON.stringify(ruleIds(messages))}`,
  );
});

test('clean, formatted code has no errors', async () => {
  const messages = await lint('export const answer = 42;\n', 'src/ui/Foo.tsx');
  assert.deepEqual(
    messages.filter((m) => m.severity === 2),
    [],
  );
});
