import assert from 'node:assert/strict';
import test from 'node:test';

import { formatFileSize } from './format-file-size';

test('keeps bytes and kilobytes below the rollover', () => {
  assert.equal(formatFileSize(0), '0 B');
  assert.equal(formatFileSize(1023), '1023 B');
  assert.equal(formatFileSize(1024), '1.0 KB');
  assert.equal(formatFileSize(1048012), '1023.4 KB');
});

test('moves to MB when the KB value rounds up to 1024', () => {
  assert.equal(formatFileSize(1048525), '1.0 MB');
  assert.equal(formatFileSize(1048575), '1.0 MB');
  assert.equal(formatFileSize(1048576), '1.0 MB');
});

test('uses the rounded value for the requested precision', () => {
  assert.equal(formatFileSize(1048571, 2), '1.00 MB');
  assert.equal(formatFileSize(1048570, 2), '1023.99 KB');
  assert.equal(formatFileSize(1048525, 1, ''), '1.0MB');
  assert.equal(formatFileSize(5 * 1024 * 1024, 1, ''), '5.0MB');
});
