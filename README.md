# @compliancebanner/widget

Browser loader for the ComplianceBanner cookie and accessibility widget. **Does not bundle widget code** - it injects your project’s published script from the CDN.

Published to npm as `@compliancebanner/widget`. Source repository: [github.com/compliancebanner/widget](https://github.com/compliancebanner/widget).

Widget runtime (UI, cookie rules, CSS) lives on **`https://assets.compliancebanner.com/{projectUuid}/widget.js`**, built when you publish from the ComplianceBanner dashboard. This package version is only the loader; behavior tracks your published CDN file.

## Install

```bash
npm install @compliancebanner/widget
```

## Usage

```javascript
import { Widget } from '@compliancebanner/widget';

await Widget.init({
  projectUuid: 'YOUR_PROJECT_UUID',
  widgetMode: 'merged-right',
  colorScheme: 'classic',
  privacyPolicyUrl: 'https://yoursite.com/privacy-policy',
});
```

- **`projectUuid`** - Same ID as the script-tag install snippet (project UUID).
- **Overrides** - Optional fields (colors, policy URLs, layout, etc.) are merged on top of the config baked into your published `widget.js`. Use for environment-specific URLs without republishing.
- **DSAR** - `enableDsar` and related fields come **only** from the published widget; npm cannot enable or change DSAR.
- **`mount`** - Element id for widget root (`data-mount` on the script tag).

## License

MIT - see [LICENSE](./LICENSE).

Documentation: [Widget installation guide](https://compliancebanner.com/help/integrations/widget).