export const DEFAULT_CDN = 'https://assets.compliancebanner.com';

/** Must match web/widget/src/config.js */
export const WIDGET_OVERRIDE_GLOBAL = '__COMPLIANCEBANNER_WIDGET_OVERRIDE__';

export const DSAR_NON_OVERRIDABLE_KEYS = [
    'enableDsar',
    'dsarAllowedRegulations',
    'dsarEnabledRequestTypes',
    'dsarApiUrl',
    'projectUuid',
];

export const LOADER_ONLY_KEYS = ['projectUuid', 'mount', 'cdnBase', 'async', 'onLoad', 'onError'];