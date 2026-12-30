# Keeping credentials private

Dashboard X serves public JavaScript. Anyone who can open the site can read its files and any constants compiled into them. The Google web client ID is public by design. Drive and Calendar request OAuth access from Google without a shared developer API key.

- Enter personal AI credentials in Settings on a trusted device. Never paste them into source files, issues, screenshots, or example backups.
- Keep private server settings outside the web root. The browser should receive session cookies and the data needed to render widgets.
- Store any Google Web client secret and session key in the server's private configuration only. Never include them in a front-end build or a public Pages variable. Keep cookies and request bodies out of logs. See [remembered sign-in](server/README.md#remembered-google-sign-in).
- Run `npm run check:credentials` before publishing. The build checks source files and the packager checks the contents of both releases. These checks recognise common key formats and cannot identify arbitrary passwords.
- To check the staged changes in a Git checkout, run `node scripts/check-credentials.cjs --staged`. You can also run it from a local pre-commit hook.

If a key is published, revoke it with its provider right away and check recent usage. Removing a file or rewriting history cannot invalidate credentials in an old clone, a cached commit or an earlier deployment. Report any exposure privately to the maintainer. Include the affected path and revision without including the credential itself.
