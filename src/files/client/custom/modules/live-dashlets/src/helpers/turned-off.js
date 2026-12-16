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

import {isEnabled} from 'live-dashlets:helpers/options';

/**
 * A Live dashlet while an administrator has turned Live Dashlets off: the tile stays on the
 * dashboard, so that turning it on again brings everything back, and says why it is empty.
 *
 * @param {import('view').default} view A Live dashlet's body.
 * @return {boolean} Whether Live Dashlets is off (the message is then shown).
 */
export function showsTurnedOff(view) {
    if (isEnabled(view.getConfig())) {
        return false;
    }

    if (view.element) {
        const message = document.createElement('div');

        message.className = 'live-dashlets-off text-muted';
        message.textContent = view.translate('turnedOff', 'messages', 'LiveDashlets');

        view.element.replaceChildren(message);
    }

    return true;
}
