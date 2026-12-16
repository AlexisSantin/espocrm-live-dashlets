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

import {COLOR, COLOR_VALUES, STYLE, STYLE_VALUES, getDefault, getValue, hasOwnValue} from 'live-dashlets:helpers/options';

/**
 * One look for every tile: a style and a color chosen for the whole dashboard. The company's
 * choice is a setting, a user's own choice a preference, used only while the administrator lets
 * users choose (see `options.js`); an empty preference follows the company.
 * A tile can only be highlighted, in a solid color.
 *
 * The EspoCRM style, the default, uses EspoCRM's own components: its buttons, labels and
 * checkboxes, small grey icons, figures a little larger than the text.
 */

export const LOOK_STYLES = STYLE_VALUES;

export const DEFAULT_STYLE = STYLE_VALUES[0];

export const LOOK_COLORS = COLOR_VALUES;

/** The change events that call for drawing the tiles again. */
export const LOOK_EVENTS = 'change:liveDashletsStyle change:liveDashletsColor change:liveDashletsTeam';

/** The change of the team whose work is shown. */
export const TEAM_EVENT = 'change:liveDashletsTeam';

/**
 * The user's teams, when they belong to more than one: only then is there a team to choose.
 *
 * @param {import('view').default} view
 * @return {{id: string, name: string}[]}
 */
export function getUserTeams(view) {
    const user = view.getUser();
    const ids = user.get('teamsIds') || [];
    const names = user.get('teamsNames') || {};

    return ids.length > 1 ? ids.map(id => ({id, name: names[id] || id})) : [];
}

/**
 * The team whose work the dashboard shows: records assigned to its members. Null for all of
 * the user's teams.
 *
 * @param {import('view').default} view
 * @return {{id: string, name: string}|null}
 */
export function getTeamFilter(view) {
    const id = view.getPreferences().get('liveDashletsTeam');

    return getUserTeams(view).find(team => team.id === id) || null;
}

/**
 * @param {import('models/settings').default} config
 * @return {{style: string, color: string}}
 */
export function getCompanyLook(config) {
    return {
        style: getDefault(config, STYLE),
        color: getDefault(config, COLOR),
    };
}

/**
 * The look of the user's tiles: their own style and color where the administrator lets users
 * choose, else the company's.
 *
 * @param {import('view').default} view
 * @return {{style: string, color: string, personal: boolean}}
 */
export function getLook(view) {
    const preferences = view.getPreferences();
    const config = view.getConfig();

    return {
        style: getValue(config, preferences, STYLE),
        color: getValue(config, preferences, COLOR),
        personal: hasOwnValue(config, preferences, STYLE) || hasOwnValue(config, preferences, COLOR),
    };
}

/**
 * Puts the look on the dashlet's panel, header included. Every Live dashlet has it: figures,
 * goals, next actions and what happened.
 *
 * @param {import('view').default} view
 * @param {string} [style] A style of its own: "solid" for a highlighted tile.
 */
export function applyLookToPanel(view, style) {
    const panel = view.element ? view.element.closest('.dashlet') : null;

    if (!panel) {
        return;
    }

    const look = getLook(view);

    [...panel.classList]
        .filter(name => name.startsWith('live-dashlet-style-') || name.startsWith('live-dashlet-accent-'))
        .forEach(name => panel.classList.remove(name));

    [...panel.classList]
        .filter(name => name.startsWith('live-dashlet-look-'))
        .forEach(name => panel.classList.remove(name));

    // The look stays on a highlighted tile too: the EspoCRM style keeps its components there.
    panel.classList.add(
        'live-dashlet-panel',
        'live-dashlet-style-' + (style || look.style),
        'live-dashlet-look-' + look.style,
        'live-dashlet-accent-' + look.color
    );
}

/**
 * Whether the dashlets use EspoCRM's own components.
 *
 * @param {import('view').default} view
 * @return {boolean}
 */
export function isNativeLook(view) {
    return getLook(view).style === 'native';
}

/**
 * Calls back when the user's or the company's choice changes.
 *
 * @param {import('view').default} view
 * @param {function(): void} callback
 */
export function watchLook(view, callback) {
    view.listenTo(view.getPreferences(), LOOK_EVENTS, callback);
    view.listenTo(view.getConfig(), LOOK_EVENTS, callback);
}

/**
 * Tiles made before 1.4 had their own style: a solid one stays highlighted until it is changed.
 *
 * @param {boolean|undefined|null} highlight
 * @param {string|undefined|null} formerStyle
 */
export function isHighlighted(highlight, formerStyle) {
    if (highlight === true || highlight === false) {
        return highlight;
    }

    return formerStyle === 'solid';
}
