// upiApps.js
// Android package names for installed UPI apps
// Used by deepLink.js to forward payments

const UPI_APPS = [
  {
    id: 'gpay',
    name: 'Google Pay',
    packageName: 'com.google.android.apps.nbu.paisa.user',
    icon: 'gpay',
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    packageName: 'com.phonepe.app',
    icon: 'phonepe',
  },
  {
    id: 'paytm',
    name: 'Paytm',
    packageName: 'net.one97.paytm',
    icon: 'paytm',
  },
  {
    id: 'bhim',
    name: 'BHIM',
    packageName: 'in.org.npci.upiapp',
    icon: 'bhim',
  },
  {
    id: 'amazonpay',
    name: 'Amazon Pay',
    packageName: 'in.amazon.mShop.android.shopping',
    icon: 'amazonpay',
  },
];

export default UPI_APPS;
