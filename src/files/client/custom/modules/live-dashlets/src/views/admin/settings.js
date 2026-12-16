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

import SettingsEditRecordView from 'views/settings/record/edit';
import {
    ENABLED,
    OPTION_LIST,
    getDefaultSettings,
    userEditableParam,
} from 'live-dashlets:helpers/options';

const VISIBLE_WHEN_ENABLED = {
    visible: {
        conditionGroup: [
            {
                attribute: ENABLED,
                type: 'isTrue',
            },
        ],
    },
};

/**
 * Administration → Live Dashlets: the switch, the company's style and color, and whether users
 * may choose their own. The options show while Live Dashlets is on.
 */
export default class LiveDashletsSettingsView extends SettingsEditRecordView {

    layoutName = 'liveDashlets'

    setup() {
        // Settings never saved yet show the values that apply.
        for (const [name, value] of Object.entries(getDefaultSettings())) {
            if (typeof this.model.get(name) !== typeof value || this.model.get(name) === '') {
                this.model.set(name, value);
            }
        }

        this.dynamicLogicDefs = {
            ...this.dynamicLogicDefs,
            fields: {...(this.dynamicLogicDefs?.fields || {})},
            panels: {liveDashletsOptions: VISIBLE_WHEN_ENABLED},
        };

        for (const name of OPTION_LIST) {
            this.dynamicLogicDefs.fields[name] = VISIBLE_WHEN_ENABLED;
            this.dynamicLogicDefs.fields[userEditableParam(name)] = VISIBLE_WHEN_ENABLED;
        }

        super.setup();
    }
}
