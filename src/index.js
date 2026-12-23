import { initWidget } from './init.js';
import { widgetScriptUrl, findWidgetScript, injectWidgetScript } from './loader.js';
import { DEFAULT_CDN, WIDGET_OVERRIDE_GLOBAL } from './constants.js';

export { DEFAULT_CDN, WIDGET_OVERRIDE_GLOBAL, widgetScriptUrl, findWidgetScript, injectWidgetScript, initWidget };

export const Widget = {
    init: initWidget,
};