module.exports = {
  expo: {
    name: "fleet-driver",
    slug: "fleet-driver",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/icon.png",
    scheme: "fleetdriver",
    userInterfaceStyle: "automatic",
    newArchEnabled: true,
    splash: {
      image: "./assets/images/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true,
      infoPlist: {
        UIBackgroundModes: [
          "location",
          "fetch"
        ],
        NSLocationWhenInUseUsageDescription: "Allow Fleet-Tracker to access your location while using the app for delivery tracking.",
        NSLocationAlwaysAndWhenInUseUsageDescription: "Allow Fleet-Tracker to access your location in the background for continuous trip monitoring.",
        NSLocationAlwaysUsageDescription: "Allow Fleet-Tracker to access your location continuously for dispatch optimization."
      }
    },
    android: {
      package: "com.fleettracker.driver",
      adaptiveIcon: {
        foregroundImage: "./assets/images/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
      permissions: [
        "ACCESS_COARSE_LOCATION",
        "ACCESS_FINE_LOCATION",
        "ACCESS_BACKGROUND_LOCATION",
        "FOREGROUND_SERVICE",
        "FOREGROUND_SERVICE_LOCATION"
      ],
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || ""
        }
      }
    },
    web: {
      bundler: "metro",
      output: "static",
      favicon: "./assets/images/favicon.png"
    },
    plugins: [
      "expo-router",
      "expo-secure-store",
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission: "Allow Fleet-Tracker to access your location in the background to track active trips.",
          locationAlwaysPermission: "Allow Fleet-Tracker to access your location in the background to track active trips.",
          locationWhenInUsePermission: "Allow Fleet-Tracker to access your location while using the app to track active trips.",
          isAndroidBackgroundLocationEnabled: true
        }
      ],
      "@react-native-community/datetimepicker",
      "expo-font"
    ],
    experiments: {
      typedRoutes: true
    },
    extra: {
      eas: {
        projectId: process.env.EXPO_EAS_PROJECT_ID || ""
      }
    }
  }
};
