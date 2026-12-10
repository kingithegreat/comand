// Cross-platform Gradle runner so the npm android:* scripts work in
// Windows PowerShell/cmd (gradlew.bat) and bash (./gradlew) alike.
import { spawnSync } from 'child_process';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const androidDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'android');
const win = process.platform === 'win32';
const cmd = win ? 'gradlew.bat' : './gradlew';
const r = spawnSync(cmd, process.argv.slice(2), { cwd: androidDir, stdio: 'inherit', shell: win });
process.exit(r.status ?? 1);
