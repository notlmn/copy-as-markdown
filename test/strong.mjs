import assert from 'node:assert/strict';
import TurndownService from 'turndown';
import strong from '../source/strong.mjs';

const service = new TurndownService();
service.addRule('strong', strong);

function check(html, expected) {
	assert.equal(service.turndown(html), expected);
}

check('<p><strong>Title<br></strong>Text</p>', '**Title**  \nText');
check('<b>Title<br><br></b>Text', '**Title**  \n  \nText');
check('<strong>One<br>Two</strong>', '**One  \nTwo**');
check('<strong><br></strong>Text', 'Text');
