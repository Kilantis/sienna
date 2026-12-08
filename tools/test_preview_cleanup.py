"""Exercise preview-tool cleanup without Vite, a browser or network access."""
import json
import os
from pathlib import Path
import shutil
import signal
import subprocess
import tempfile
import unittest

SOURCE = Path(__file__).resolve().parents[1]

# The stub server records its start and stop; it fails at once when asked to.
VITE_STUB = '''const fs = require('node:fs');
fs.writeFileSync('started', String(process.pid));
if (process.env.TEST_FAILURE === 'server') process.exit(1);
process.on('SIGTERM', () => { fs.writeFileSync('stopped', 'yes'); process.exit(0); });
setInterval(() => {}, 1000);
'''

# The stub browser fails to launch or to open a page, and records its closing.
PLAYWRIGHT_STUB = '''import { writeFileSync } from 'node:fs';
export const chromium = { async launch() {
  if (process.env.TEST_FAILURE === 'launch') throw Error('launch failure');
  return { async newPage() { throw Error('page failure'); },
           async close() { writeFileSync(process.env.TEST_ROOT + '/closed', 'yes'); } };
} };
'''


def install_stubs(root):
    vite = root / 'node_modules/vite/bin'
    vite.mkdir(parents=True)
    (vite / 'vite.js').write_text(VITE_STUB)
    playwright = root / 'node_modules/playwright-core'
    playwright.mkdir(parents=True)
    (playwright / 'package.json').write_text(json.dumps({'type': 'module', 'exports': './index.js'}))
    (playwright / 'index.js').write_text(PLAYWRIGHT_STUB)


def run_tool(root, tool, failure):
    """Run a tool in its own process group; whatever it leaves running is killed."""
    environment = dict(os.environ, TEST_FAILURE=failure, TEST_ROOT=str(root))
    # Start outside the repository to check root-relative paths.
    process = subprocess.Popen(['node', str(root / 'tools' / tool)], cwd=tempfile.gettempdir(),
                               env=environment, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                               text=True, start_new_session=True)
    try:
        stdout, stderr = process.communicate(timeout=8)
    except subprocess.TimeoutExpired:
        os.killpg(process.pid, signal.SIGKILL)
        stdout, stderr = process.communicate()
        return None, stdout, stderr
    finally:
        try:
            os.killpg(process.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
    return process.returncode, stdout, stderr


class PreviewCleanupTests(unittest.TestCase):
    def test_failures_stop_the_preview_and_the_browser(self):
        tool = 'check.mjs'
        for failure in ['launch', 'page', 'server']:
            with self.subTest(failure=failure), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                (root / 'tools').mkdir()
                shutil.copy2(SOURCE / 'tools' / tool, root / 'tools' / tool)
                install_stubs(root)
                code, stdout, stderr = run_tool(root, tool, failure)
                self.assertIsNotNone(code, f'timed out\n{stderr}')
                self.assertNotEqual(code, 0, stdout)
                self.assertTrue((root / 'started').exists(), stderr)
                if failure == 'server':
                    self.assertIn('Preview server exited', stderr)
                else:
                    self.assertTrue((root / 'stopped').exists(), f'preview left running\n{stderr}')
                if failure == 'page':
                    self.assertTrue((root / 'closed').exists(), f'browser left open\n{stderr}')


if __name__ == '__main__':
    unittest.main()
