# Answer uploads: one-time setup

1. Open https://script.google.com, create a project and paste in `Code.gs`.
2. Project Settings, Script properties: add `UPLOAD_CODE` with a code you choose (8 or more characters).
3. In the editor, run `setup` once and allow Drive access.
4. Deploy, New deployment, type Web app. Execute as: Me. Who has access: Anyone.
5. Copy the web app URL (ends in `/exec`) into `hugo.toml` as `uploadURL` under `[params]`.
6. Give the learner the code. It is typed once and remembered on that phone.

Photos appear in Drive under `Class X Answers / subject / chapter / check / time`.
After changing `Code.gs`, use Deploy, Manage deployments, edit, New version.
