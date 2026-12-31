import { OutputChannels } from '../../materials/OutputChannels.js';

function createEnumDefines(): string {
  const output = [];
  for (const name of Object.keys(OutputChannels).keys()) {
    output.push(`#define FRAGMENT_OUTPUT ${OutputChannels[name]}`);
  }
  return output.join('\n');
}

export default createEnumDefines();
