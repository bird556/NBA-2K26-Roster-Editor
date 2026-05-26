'use strict';

/**
 * Dev launcher — strips ELECTRON_RUN_AS_NODE from the environment before
 * spawning Electron so that running `npm run dev` from inside VSCode (which
 * sets ELECTRON_RUN_AS_NODE=1 in its own terminal) still opens the real
 * Electron GUI instead of falling back to plain Node.js behaviour.
 */

const { spawn } = require('child_process');
const electron  = require('electron');

const env = Object.assign({}, process.env);
delete env.ELECTRON_RUN_AS_NODE;

const child = spawn(electron, ['.'], { stdio: 'inherit', windowsHide: false, env });

child.on('close', (code, signal) => {
  if (code === null) {
    console.error('Electron exited with signal', signal);
    process.exit(1);
  }
  process.exit(code);
});
