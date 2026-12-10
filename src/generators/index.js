import { singleEvent } from './singleEvent.js';
import { complementQ } from './complement.js';
import { sampleSpace } from './sampleSpace.js';
import { treeIndependent } from './treeIndependent.js';
import { orRule } from './orRule.js';
import { twoWayTable } from './twoWayTable.js';
import { venn } from './venn.js';
import { relativeFrequency } from './relativeFrequency.js';
import { expectedFrequency } from './expectedFrequency.js';
import { withoutReplacement } from './withoutReplacement.js';

export const GENERATORS = {
  single_event: singleEvent,
  complement: complementQ,
  sample_space: sampleSpace,
  tree_independent: treeIndependent,
  or_rule: orRule,
  two_way_table: twoWayTable,
  venn: venn,
  relative_frequency: relativeFrequency,
  expected_frequency: expectedFrequency,
  without_replacement: withoutReplacement,
};

