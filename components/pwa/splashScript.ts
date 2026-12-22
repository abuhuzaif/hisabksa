// Destination: components/pwa/splashScript.ts
// Tiny script placed in <head>: turns the splash on (before the first paint) only for the installed app.
export const SEEN_KEY = 'hisaab_splash_seen';

/** Runs in <head> before the page is painted: turns the splash on only for the installed app. */
export const SPLASH_SCRIPT = `(function(){try{
var q=location.search.indexOf('splash=1')>-1;
var s=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
if((s&&!sessionStorage.getItem('${SEEN_KEY}'))||q){document.documentElement.setAttribute('data-splash','on');}
}catch(e){}})();`;

