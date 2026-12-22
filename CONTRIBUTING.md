# Contributing to READRUSH

Contributions are welcome! Start by checking open issues and discussing substantial changes before coding.

## Local setup

```sh
git clone https://github.com/syrah09/ROAD-RUSH-World-Engine.git
cd ROAD-RUSH-World-Engine
python3 -m http.server 8000 --bind 127.0.0.1
```
Open <http://127.0.0.1:8000/>. Fork the repository, create a topic branch, and submit a pull request against main.

## Testing

From the repository root, run the logic tests in one command. Use Node.js 22.7 or later with default module detection. These checks need no package installation.

```sh
node --test tests/chase.test.mjs tests/boss.test.mjs tests/haptics.test.mjs tests/lesson-upload.test.mjs
```

If an older setup command gives `bad option: --experimental-default-type=module`, use the command above. Node.js [detects the ES module syntax](https://nodejs.org/en/blog/release/v22.7.0) in the imported game files.

The mobile browser check is separate. It needs Playwright, Chromium and a local server on **port 8123**. Follow the [mobile browser smoke test](.github/workflows/roadrush-checks.yml) in the workflow. Running plain `node --test` can pick up this browser test before those prerequisites are ready.

## Pull requests

Report actual results and any untested devices. Keep changes focused and preserve upstream MIT attribution. Only contribute assets you have permission to distribute; do not include secrets, personal data or copyrighted audio without permission. Road safety content needs reliable sources. The maintainer reviews all proposed changes.
