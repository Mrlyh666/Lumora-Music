# Lumora Music — independent iOS port

Lumora Music is a modified [Metrolist](https://github.com/MetrolistGroup/Metrolist) checkout, revision `743a0fdbab27db6d5003f37505e2625be7c4d9c2`, adapting the dark palette from [Mochy Music](https://github.com/realidkroo/Mochy-Music) by realidkroo and contributors (revision `22988d9c91ebffb2831db8164d02a35ad44acf73`). Both upstream repositories use GPL-3.0. Original notices, license and credits remain. Mochy itself acknowledges ViviMusic and Metrolist. Lumora is not an official release of or endorsed by upstream.

Changes include iOS-specific appearance defaults, a re-applicable appearance preset, an original Lumora icon, separate bundle/widget/app-group and keychain identities, Lumora link scheme and application identity, and in-app source credits. The original Discord OAuth callback is kept for compatibility; because it is registered to the original provider, its behavior is not validated in the renamed port. The port does not claim the upstream website's associated domain rights. Internal namespaces and the original app's core behavior remain unchanged.

Access only music and services you have permission to use. No new stream extraction, advertising bypass, unauthorized downloading or DRM access was added. Android-only flagship editor, iPod and turntable layouts, bedside layouts, dynamic extension modules and advanced audio effects are not ported. The build uses the existing iOS player, library, and lyric functionality.

Bundle ID: `com.mrlyh666.lumora.music`; widget: `com.mrlyh666.lumora.music.widget`; app group: `group.com.mrlyh666.lumora.music`. A device install still requires valid Apple signing. All build and test results must be verified; this is not an App Store release.
