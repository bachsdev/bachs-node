import { existsSync } from 'fs';
import { Config } from '@remotion/cli/config';

Config.setEntryPoint('src/index.ts');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setCrf(16);
// REMOTION_BROWSER overrides the headless shell; otherwise use the first one this machine has.
const shells = ['/opt/pw-browsers/chromium_headless_shell', '/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell'];
Config.setBrowserExecutable(process.env.REMOTION_BROWSER ?? shells.find((p) => existsSync(p)) ?? null);
