import * as migration_20261017_012511_initial_d1 from './20261017_012511_initial_d1';
import * as migration_20261130_120000_contact_intake from './20261130_120000_contact_intake';

export const migrations = [
  {
    up: migration_20261017_012511_initial_d1.up,
    down: migration_20261017_012511_initial_d1.down,
    name: '20261017_012511_initial_d1'
  },
  {
    up: migration_20261130_120000_contact_intake.up,
    down: migration_20261130_120000_contact_intake.down,
    name: '20261130_120000_contact_intake'
  },
];
