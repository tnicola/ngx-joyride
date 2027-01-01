# Changelog

## [3.0.0](https://github.com/tnicola/ngx-joyride/compare/v2.5.1...v3.0.0) (2027-01-01)


### ⚠ BREAKING CHANGES

* Requires Angular >= 18.0.0 (supports Angular 18, 19, 20, and 21+ via Ivy partial compilation).

### Features

* upgrade to Angular 18 with standalone components and provideJoyride() ([#856](https://github.com/tnicola/ngx-joyride/issues/856)) ([71be737](https://github.com/tnicola/ngx-joyride/commit/71be7370ebba5f7cdc161dab7f353a7a43d82983))

## [2.5.1](https://github.com/tnicola/ngx-joyride/compare/2.5.0...v2.5.1) (2026-12-31)


### Bug Fixes

* **lifecycle:** cancel pending steps on close, guard drawer removal, sync dynamic steps, and type outputs non-optional ([#842](https://github.com/tnicola/ngx-joyride/issues/842)) ([a91217a](https://github.com/tnicola/ngx-joyride/commit/a91217aa91920d13a0acb91498ce37d4719be6cb))
* **scroll:** use viewport coordinates for hit-testing and sync backdrop scroll offset ([#841](https://github.com/tnicola/ngx-joyride/issues/841)) ([b14438c](https://github.com/tnicola/ngx-joyride/commit/b14438c927c2db1e70dacdc6a5eb7cc8d5b12daf))
* **ui:** focus step title for a11y, keep footer buttons right-aligned without counter, and use flex-grow on bottom backdrop ([#843](https://github.com/tnicola/ngx-joyride/issues/843)) ([2eb697f](https://github.com/tnicola/ngx-joyride/commit/2eb697f9c9180aa62b56bdf95b6d5a878221f361))
