# Dalan conversion settings

A standalone React example based on Dalan’s PDF-to-EPUB settings. It uses
the installed Hashti package exports for Button, Field/Input, Select, and
Theme. The form validates a book title and saves settings on the device.
The preview can switch between English and Persian and light and dark.
Dalan’s converter remains in its own project.

From the Hashti repository root, build and install into a fresh copy. The
example exercises the archives a consumer installs.

```sh
consumer=$(mktemp -d)
mkdir "$consumer/artifacts"
cp -R examples/dalan-settings/. "$consumer"
for package in styles utils react; do
  (cd "packages/$package" && bun pm pack --destination "$consumer/artifacts")
done
cd "$consumer"
npm install --no-save ./artifacts/hashti-styles-*.tgz ./artifacts/hashti-utils-*.tgz ./artifacts/hashti-react-*.tgz
npm run build
npm run preview
```

Include the utils archive in the local install to satisfy React’s
workspace dependency. The app imports styles only through
`@hashti/styles`.
