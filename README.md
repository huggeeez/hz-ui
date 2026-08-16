# hz-ui

A simple and lightweight FiveM UI resource for **interaction text, timers and DUI**.

## Features

- Interaction text with multiple styles
- Countdown timer
- Optional timer hint
- DUI management
- DUI reuse/pooling
- No framework dependencies

## Installation

Add the resource to your FiveM server and add:

```cfg
ensure hz-ui
```

## Exports

### Interaction

```lua
exports['hz-ui']:showInteraction('Press [E] to interact', 'info')
exports['hz-ui']:hideInteraction()
```

Available styles:

`info` · `success` · `error` · `classic`

### Timer

```lua
exports['hz-ui']:showTimer('Robbery in progress', 60)
exports['hz-ui']:hideTimer()
```

Optional hint:

```lua
exports['hz-ui']:showTimer('Robbery in progress', 60, 'Stay inside the area')
```

### DUI

```lua
local dui = exports['hz-ui']:getDui('https://example.com', 512, 512)

exports['hz-ui']:changeDuiUrl(dui.id, 'https://example.com/page')
exports['hz-ui']:releaseDui(dui.id)
```

## Dependencies

None. `hz-ui` is standalone and does not require QBCore, ESX, ox_lib or any other framework.
