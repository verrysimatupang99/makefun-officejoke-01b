/**
 * Follow-Up CLI
 *
 * Prints a small office joke, with an optional uppercase delivery.
 */
const LINE = 'The meeting about reducing meetings ran long, so we scheduled a follow-up.';
const KNOWN_FLAGS = new Set(['--help', '--shout']);

function renderLine(shout) {
  if (shout) {
    return LINE.toUpperCase();
  }

  return LINE;
}

function parseArgs(argv) {
  const flags = new Set();
  const errors = [];
  let parseOptions = true;

  for (const arg of argv) {
    if (parseOptions && arg === '--') {
      parseOptions = false;
      continue;
    }

    if (parseOptions && arg.startsWith('--')) {
      if (KNOWN_FLAGS.has(arg)) {
        flags.add(arg);
      } else {
        errors.push(`Unknown option: ${arg}`);
      }
      continue;
    }

    errors.push(`Unexpected argument: ${arg}`);
  }

  return { flags, errors };
}

const parsedArgs = parseArgs(process.argv.slice(2));

function hasFlag(flag) {
  return parsedArgs.flags.has(flag);
}

function printUsage() {
  console.error('Usage: node main.ts [--shout] [--help]');
  console.error('');
  console.error('Options:');
  console.error('  --shout  Print the line in uppercase.');
  console.error('  --help   Show this help message.');
}

function main() {
  if (parsedArgs.errors.length > 0) {
    for (const error of parsedArgs.errors) {
      console.error(error);
    }
    printUsage();
    process.exit(1);
  }

  if (hasFlag('--help')) {
    printUsage();
    process.exit(0);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
