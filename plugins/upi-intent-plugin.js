const { withAndroidManifest } = require('@expo/config-plugins');

module.exports = function withUPIIntent(config) {
  return withAndroidManifest(config, async (config) => {
    const manifest = config.modResults;
    const application = manifest.manifest.application[0];

    // Find the main activity
    const mainActivity = application.activity.find(
      (a) => a.$['android:name'] === '.MainActivity'
    );

    if (!mainActivity) return config;

    // Add UPI intent filter if not already present
    if (!mainActivity['intent-filter']) {
      mainActivity['intent-filter'] = [];
    }

    const alreadyAdded = mainActivity['intent-filter'].some(
      (f) => f.data && f.data.some((d) => d.$['android:scheme'] === 'upi')
    );

    if (!alreadyAdded) {
      mainActivity['intent-filter'].push({
        action: [{ $: { 'android:name': 'android.intent.action.VIEW' } }],
        category: [
          { $: { 'android:name': 'android.intent.category.DEFAULT' } },
          { $: { 'android:name': 'android.intent.category.BROWSABLE' } },
        ],
        data: [{ $: { 'android:scheme': 'upi' } }],
      });
    }

    return config;
  });
};