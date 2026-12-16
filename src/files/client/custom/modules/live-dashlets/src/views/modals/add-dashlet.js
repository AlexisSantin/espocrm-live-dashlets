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

import AddDashletModalView from 'views/modals/add-dashlet';
import {isEnabled} from 'live-dashlets:helpers/options';

/**
 * EspoCRM's list of dashlets, without the Live dashlets while an administrator has turned Live
 * Dashlets off.
 */
export default class LiveDashletsAddDashletModalView extends AddDashletModalView {

    setup() {
        super.setup();

        if (!isEnabled(this.getConfig())) {
            this.dashletList = this.dashletList.filter(name => !name.startsWith('LiveDashlets'));
        }
    }
}
