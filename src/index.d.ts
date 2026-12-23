export declare const DEFAULT_CDN = 'https://assets.compliancebanner.com';

export declare const WIDGET_OVERRIDE_GLOBAL = '__COMPLIANCEBANNER_WIDGET_OVERRIDE__';

/** Branding fields that may override the published CDN widget (DSAR fields cannot). */
export interface WidgetConfigOverride {
    colorScheme?: 'contrast' | 'classic' | 'dark';
    widgetMode?: 'merged-left' | 'merged-right' | 'split-rtl' | 'split-ltr';
    preOpen?: 'none' | 'cookie' | 'geo-consent-cookie' | 'accessibility' | 'dsar';
    enableCookie?: boolean;
    enableAccessibility?: boolean;
    privacyPolicyUrl?: string;
    accessibilityStatementUrl?: string;
    fontFamily?: string;
    fontSize?: string;
    color?: string;
    contrastColor?: string;
    customCssEnabled?: boolean;
    customCss?: string;
    geoUnknownFallback?: 'opt_in' | 'opt_out' | 'notice';
    enableCookieBlocking?: boolean;
    gpcHandling?: 'honor' | 'ignore' | 'prompt';
    geoRegulated?: string;
    geoPermissive?: string;
    geoNonRegulated?: string;
    enableGeoAdjustedConsent?: boolean;
    globalBannerMode?: 'opt_in' | 'opt_out' | 'notice';
    consentExpirationDays?: number;
    widgetLang?: string;
    showPoweredBy?: boolean;
    [key: string]: unknown;
}

export interface WidgetInitOptions extends WidgetConfigOverride {
    projectUuid: string | number;
    mount?: string;
    cdnBase?: string;
    async?: boolean;
    onLoad?: () => void;
    onError?: (err: Error) => void;
}

export declare function widgetScriptUrl(projectUuid: string | number, cdnBase?: string): string;

export declare function findWidgetScript(
    projectUuid: string | number,
    cdnBase?: string
): HTMLScriptElement | null;

export declare function injectWidgetScript(options: {
    projectUuid: string | number;
    mount?: string;
    cdnBase?: string;
    async?: boolean;
}): { script: HTMLScriptElement; inserted: boolean };

export declare function initWidget(options: WidgetInitOptions): Promise<void>;

export declare const Widget: {
    init: typeof initWidget;
};