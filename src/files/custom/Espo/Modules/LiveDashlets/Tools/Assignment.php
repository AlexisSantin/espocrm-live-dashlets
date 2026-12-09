<?php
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

namespace Espo\Modules\LiveDashlets\Tools;

use Espo\Core\Acl;
use Espo\Core\ORM\Entity as CoreEntity;
use Espo\Core\Utils\Metadata;
use Espo\ORM\Entity;
use Espo\ORM\EntityManager;

/**
 * Whom a record is assigned to. An administrator can give an entity several assigned users in the
 * Entity Manager: EspoCRM then assigns its records through "Assigned Users" and disables
 * "Assigned User", as its own "Only my" filter knows.
 */
class Assignment
{
    public function __construct(
        private Metadata $metadata,
        private EntityManager $entityManager,
        private Acl $acl,
    ) {}

    public function hasAssignedUsers(string $entityType): bool
    {
        return
            $this->metadata->get(['entityDefs', $entityType, 'fields', 'assignedUsers', 'type']) === 'linkMultiple' &&
            $this->metadata->get(['entityDefs', $entityType, 'links', 'assignedUsers', 'entity']) === 'User' &&
            $this->entityManager->getDefs()->getEntity($entityType)->hasRelation('assignedUsers');
    }

    public function hasAssignedUser(string $entityType): bool
    {
        return
            $this->entityManager->getDefs()->getEntity($entityType)->hasAttribute('assignedUserId') &&
            !$this->metadata->get(['entityDefs', $entityType, 'fields', 'assignedUser', 'disabled']);
    }

    /**
     * The users a record is assigned to, through a field the viewer may read; empty otherwise.
     *
     * @return array<string, ?string> Names by id.
     */
    public function assignees(Entity $entity): array
    {
        $type = $entity->getEntityType();

        if ($this->hasAssignedUsers($type)) {
            if (!$this->acl->checkField($type, 'assignedUsers') || !$entity instanceof CoreEntity) {
                return [];
            }

            if (!$entity->has('assignedUsersIds')) {
                $entity->loadLinkMultipleField('assignedUsers');
            }

            $names = [];

            foreach ($entity->getLinkMultipleIdList('assignedUsers') as $id) {
                $names[$id] = $entity->getLinkMultipleName('assignedUsers', $id);
            }

            return $names;
        }

        if (!$this->hasAssignedUser($type) || !$this->acl->checkField($type, 'assignedUser')) {
            return [];
        }

        $id = $entity->get('assignedUserId');

        return $id ? [$id => $entity->get('assignedUserName')] : [];
    }
}
