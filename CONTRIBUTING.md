# Contributing to READRUSH

Contributions are welcome! Start by checking open issues and discussing substantial changes before coding.

## Local setup

```sh
git clone https://github.com/syrah09/ROAD-RUSH-World-Engine.git
cd ROAD-RUSH-World-Engine
python3 -m http.server 8000
```
Open http://localhost:8000. Fork the repository, create a topic branch, and submit a pull request against main.

## Testing

Use Node.js 22 and run:

```sh
node --experimental-default-type=module tests/chase.test.mjs
node --experimental-default-type=module tests/boss.test.mjs
node --experimental-default-type=module tests/haptics.test.mjs
```
For browser smoke testing follow `.github/workflows/roadrush-checks.yml`. Report actual results and any untested devices. Keep changes focused and preserve upstream MIT attribution. Only contribute assets you have permission to distribute; do not include secrets, personal data or copyrighted audio without permission. Road safety content needs reliable sources. The maintainer reviews all proposed changes.
