== bsky-ios10 (¬_¬ ) ==

a modified (older) version of the official bluesky frontend
to run on ios10 safari
(and similar browsers of the time era, like chromium 59)

setup:
- fill config.json
- npm install
- node backend81.js

alternatively:
those js files will also work if you configure your webserver
to serve index.html for the following paths (NOT redirect):
- /
- /profile*
- /notifications*
- /settings*
- /search*
- /sys/*
- /support*

sources:
https://web.archive.org/web/20230315014303/https://staging.bsky.app/
https://github.com/video-dev/hls.js -- under HLS_JS_LICENSE.txt

changes to upstream:
- downgraded js syntax to function with target browsers
- added video playback (native hls for supported devices, hls.js for others)
- improved mobile support (unlocked signins, added shortcuts like mobile menu)
- fixed goodstuff (what's hot) feed and search
- fixed some edge cases preventing feeds from loading
(things like blocked posts)

caveats:
- all browsers: use app passwords if using email 2fa
(this version doesn't support it)
- older: weird issues with displays of views may require
to press twice on a tab to show it (notifications for example)

safety:
your authorization data is stored in localstorage
and requests are sent to bsky directly. an owner of the host
can't see your data (unless maliciously modified, of course)

try live:
https://u.orzeszek.website:7031/
(uptime NOT GUARANTEED)