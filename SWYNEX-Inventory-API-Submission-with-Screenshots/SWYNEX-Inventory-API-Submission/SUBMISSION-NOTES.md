# Submission notes

## Included files
- `server.js`: Express API implementation.
- `package.json`: scripts and dependencies.
- `data/practice-data.csv`: original supplied practice input transcribed from the assignment screenshot (24 rows).
- `data/data-dictionary.csv`: supplied field dictionary transcribed from the screenshot.
- `data/inventory.json`: separate working JSON data used by the API.
- `API-CONTRACT.md`: endpoints, request fields, responses, and status codes.
- `validation-template.csv`: validation cases with expected/observed results and automated test evidence.
- `tests/api.test.js`: repeatable automated checks.

## Before submitting
1. Run `npm.cmd install`.
2. Run `npm.cmd test` and confirm all tests pass.
3. Run `npm.cmd run dev` and manually check the GET URL.
4. Keep a screenshot of the passing test output and browser/API response as evidence.
5. Review the CSV transcription against the original practice-data.csv supplied by your internship, because the screenshot was used to transcribe the 24 rows.
6. Submit the ZIP and any additional evidence/report format requested by your supervisor.

The validation evidence column describes the repeatable automated tests. Re-run the tests on your computer and retain the actual terminal screenshot as evidence.
