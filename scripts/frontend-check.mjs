import {pathToFileURL} from 'node:url'
import {main} from '@pigeon/frontend-check'

export {analyze, changedLines} from '@pigeon/frontend-check'

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main(process.argv.slice(2))
