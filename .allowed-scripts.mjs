import { configureAllowedScripts } from '@ministryofjustice/hmpps-npm-script-allowlist'

export default configureAllowedScripts({
  allowlist: {
    // Needed by esbuild for watching files during development
    'node_modules/@parcel/watcher@2.6.0': 'ALLOW',
    // Provides native integration, supporting ability to write dtrace probes for bunyan
    'node_modules/dtrace-provider@0.8.8': 'ALLOW',
    // ESBuild is written in GoLang - this is needed to download prebuilt binaries for the specific platform
    'node_modules/esbuild@0.28.2': 'ALLOW',
    // Provides native macOS file system event notifications used by file-watching dev tools
    'node_modules/fsevents@2.3.3': 'ALLOW',
    // Native solution to quickly resolve module paths, used by jest and eslint
    'node_modules/unrs-resolver@1.12.2': 'ALLOW',
    // Checks the protobufjs version range used by the parent package
    'node_modules/protobufjs@7.6.6': 'ALLOW',
    'node_modules/tar@^8.0.02': 'ALLOW',
  },
})
