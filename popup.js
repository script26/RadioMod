'use strict';

const SCRIPT_VERSION = '1.7.0';

// ----------------------------------------------------
// UI Styles
// ----------------------------------------------------
const style = document.createElement('style');
style.textContent = `
		body {
			text-align: center;
		}
        #accuradio-plus-toast {
            position: fixed;
            right: 24px;
            bottom: 24px;
            z-index: 2147483647;
            max-width: 360px;
            padding: 10px 14px;
            border-radius: 10px;
            background: rgba(18, 18, 18, 0.94);
            color: #fff;
            font: 13px/1.35 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
            opacity: 0;
            pointer-events: none;
            transition: opacity 180ms ease;
        }
        #accuradio-plus-history, #accuradio-lyrics-panel {
            /* position: fixed; */
            /* top: 24px; */
            /* z-index: 2147483647; */
            width: 400px;
            /* max-height: calc(100vh - 48px); */
            overflow: hidden;
            display: flex;
            flex-direction: column;
            border-radius: 12px;
            background: rgba(18, 18, 18, 0.96);
            backdrop-filter: blur(8px);
            color: #fff;
            font: 13px/1.45 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
            box-shadow: 0 12px 36px rgba(0, 0, 0, 0.55);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        #accuradio-plus-history { right: 24px; overflow-y: auto; padding: 16px; }
        #accuradio-lyrics-panel { left: 24px; }
        #lyrics-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px 16px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            cursor: grab;
            user-select: none;
        }
        #lyrics-header:active { cursor: grabbing; }
        #lyrics-content {
            padding: 16px;
            overflow-y: auto;
            max-height: 480px;
            font-size: 14px;
            line-height: 1.8;
            scroll-behavior: smooth;
        }
        .lrc-line {
            transition: color 150ms ease, transform 150ms ease;
            opacity: 0.5;
            margin-bottom: 4px;
        }
        .lrc-line.active {
            opacity: 1;
            font-weight: 700;
            color: #00e676;
            transform: scale(1.02);
            transform-origin: left;
        }
        #accuradio-plus-history h3 { margin: 0 0 10px; font-size: 15px; color: #00e676; }
        #accuradio-plus-history table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
        #accuradio-plus-history td { padding: 4px 6px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); vertical-align: middle; }
        #accuradio-plus-history kbd { display: inline-block; padding: 2px 6px; border-radius: 6px; background: rgba(255, 255, 255, 0.14); font-family: inherit; font-size: 12px; }
        .plus-close-btn { background: rgba(255, 255, 255, 0.14); border: none; color: #fff; padding: 3px 8px; border-radius: 6px; cursor: pointer; font-weight: bold; }
        .plus-close-btn:hover { background: rgba(255, 255, 255, 0.28); }
        .premium-upsell, .app-download-banner, [class*="upsell"], [class*="newsletter-popup"] { display: none !important; }
    `;
(document.head || document.documentElement).appendChild(style);

// ----------------------------------------------------
// History & Stats
// ----------------------------------------------------
async function getCookie() {
	const result = await browser.storage.local.get(["key"]);
	console.log("Value is ", result.key);
	if (!result.key) return [];
	return result.key;
}

async function eraseCookie() {
	await browser.storage.local.set({ key: [] });
	console.log("Value is set: ", []);
}

async function toggleHistory() {
	const result = await getCookie();
	const panel = document.getElementById('accuradio-plus-help');
	//if (panel) { panel.remove(); return; }

	const history = document.createElement('div');
	history.id = 'accuradio-plus-history';
	history.innerHTML = 
		`<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
					<h3 style="margin:0;">AccuRadio Plus History</h3>
			    </div>
			    <table>`;
	for (let i = 0; i < result.length; i++) {
		if (i % 2) {
			history.innerHTML += (`<tr><td>` + result[i].track + `</td></tr>`);
		} else {
			history.innerHTML += (`<tr><td><kbd>` + result[i].track + `</kbd></td></tr>`);
		}
	}
	history.innerHTML +=
		(`</table>
				<br><br>
				<input id="add-history" placeholder="Add history"></input>
				<div style="font-size:11px; color:#aaa; text-align:center;">AccuRadio Plus v` + SCRIPT_VERSION + `</div>
				<button id="delete-history">DELETE HISTORY</button>`);
	document.body.appendChild(history);
	history.querySelector('#delete-history').addEventListener('click', () => eraseCookie());
}

toggleHistory()
