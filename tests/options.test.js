/************************************************************************
 * This file is part of Live Dashlets for EspoCRM.
 *
 * Copyright (C) 2026 Alexis SANTIN
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 ************************************************************************/

import assert from 'node:assert/strict';
import test from 'node:test';

import {
    COLOR_VALUES,
    STYLE_VALUES,
    getDefault,
    getDefaultSettings,
    getUserOptionList,
    getValue,
    hasOwnValue,
    isEnabled,
    isUserEditable,
    toStoredValue,
} from '../src/files/client/custom/modules/live-dashlets/src/helpers/options.js';

/** Settings or preferences holding the given values. */
const store = (values = {}) => ({get: name => values[name]});

const STYLE = 'liveDashletsStyle';
const COLOR = 'liveDashletsColor';

test('Live Dashlets is on until the administrator turns it off', () => {
    assert.equal(isEnabled(store()), true);
    assert.equal(isEnabled(store({liveDashletsEnabled: false})), false);
});

test('the company look keeps the usual defaults while nothing is set', () => {
    assert.equal(getDefault(store(), STYLE), 'native');
    assert.equal(getDefault(store(), COLOR), 'primary');
    assert.deepEqual(STYLE_VALUES, ['native', 'minimal', 'outline', 'big']);
    assert.deepEqual(COLOR_VALUES, ['primary', 'info', 'success', 'warning', 'danger', 'default']);
    assert.equal(isUserEditable(store(), STYLE), true);
    assert.equal(isUserEditable(store(), COLOR), true);
});

test('an empty or unknown value follows the company', () => {
    const config = store({liveDashletsStyle: 'outline', liveDashletsColor: 'success'});

    assert.equal(getValue(config, store({liveDashletsStyle: ''}), STYLE), 'outline');
    assert.equal(getValue(config, store({liveDashletsStyle: null}), STYLE), 'outline');
    assert.equal(getValue(config, store({liveDashletsColor: 'pink'}), COLOR), 'success');
    assert.equal(getDefault(store({liveDashletsStyle: 'soft'}), STYLE), 'native');
});

test("a user's own look applies while users may change it", () => {
    const config = store({liveDashletsStyle: 'outline'});
    const preferences = store({liveDashletsStyle: 'big', liveDashletsColor: 'danger'});

    assert.equal(getValue(config, preferences, STYLE), 'big');
    assert.equal(getValue(config, preferences, COLOR), 'danger');
    assert.equal(hasOwnValue(config, preferences, STYLE), true);
    assert.equal(hasOwnValue(config, store({liveDashletsStyle: ''}), STYLE), false);
});

test("the company's value applies to everyone once users may not change it", () => {
    const config = store({liveDashletsStyle: 'outline', liveDashletsStyleUserEditable: false});
    const preferences = store({liveDashletsStyle: 'big', liveDashletsColor: 'danger'});

    assert.equal(getValue(config, preferences, STYLE), 'outline');
    assert.equal(hasOwnValue(config, preferences, STYLE), false);
    assert.equal(getValue(config, preferences, COLOR), 'danger');
});

test('Preferences show only the options users may change, none when Live Dashlets is off', () => {
    assert.deepEqual(getUserOptionList(store()), [STYLE, COLOR]);
    assert.deepEqual(getUserOptionList(store({liveDashletsColorUserEditable: false})), [STYLE]);
    assert.deepEqual(getUserOptionList(store({liveDashletsEnabled: false})), []);
});

test("choosing the company's value stores nothing", () => {
    const config = store({liveDashletsColor: 'info'});

    assert.equal(toStoredValue(config, COLOR, 'info'), null);
    assert.equal(toStoredValue(config, COLOR, 'warning'), 'warning');
    assert.equal(toStoredValue(store(), STYLE, 'native'), null);
});

test('the administration page starts from the usual look, users free to choose', () => {
    assert.deepEqual(getDefaultSettings(), {
        liveDashletsEnabled: true,
        liveDashletsStyle: 'native',
        liveDashletsStyleUserEditable: true,
        liveDashletsColor: 'primary',
        liveDashletsColorUserEditable: true,
    });
});
