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

import EnumFieldView from 'views/fields/enum';
import {getValue, toStoredValue} from 'live-dashlets:helpers/options';

/**
 * A Live Dashlets option with a list of values, in Preferences: the list shows the value that
 * applies to the user, the administrator's one until they choose another. Their choice is stored
 * only when it differs from the administrator's value, so that they keep following it otherwise.
 *
 * The model of the Preferences page is its own copy, so showing the value that applies in it
 * changes nothing elsewhere.
 *
 * The field's options start with an empty one: EspoCRM accepts an empty value only when the
 * options hold one, and an empty value is how a user follows the administrator. The list does
 * not show it.
 */
export default class LiveDashletsEnumOptionFieldView extends EnumFieldView {

    setupOptions() {
        // A copy: the field's definitions stay as they are.
        this.params = {...this.params, options: (this.params.options || []).filter(value => value !== '')};
    }

    setup() {
        /** @private What was stored before the page showed the value that applies. */
        this.storedValue = this.model.get(this.name) ?? null;

        this.model.set(this.name, getValue(this.getConfig(), this.model, this.name), {silent: true});

        super.setup();
    }

    fetch() {
        const data = super.fetch();
        const value = data[this.name];

        // Not shown (no list to read): what was stored stays as it is.
        if (typeof value !== 'string' || value === '') {
            return {[this.name]: this.storedValue};
        }

        data[this.name] = toStoredValue(this.getConfig(), this.name, value);

        return data;
    }
}
