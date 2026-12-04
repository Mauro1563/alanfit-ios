// Notificaciones push (APNs) en la app de iPhone. Se corre después de `npx cap add ios`; se puede repetir sin duplicar.
// 1) Entitlement aps-environment=production (capacidad «Push Notifications»; la firma automática la activa en el App ID).
// 2) CODE_SIGN_ENTITLEMENTS en el target App.
// 3) AppDelegate: entrega el token de APNs al plugin @capacitor/push-notifications.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const app = "ios/App/App";
if (!existsSync(app)) { console.error("Falta ios/: corré primero `npx cap add ios`"); process.exit(1); }

writeFileSync(`${app}/App.entitlements`, `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
	<key>aps-environment</key>
	<string>production</string>
</dict>
</plist>
`);

const pbx = "ios/App/App.xcodeproj/project.pbxproj";
let p = readFileSync(pbx, "utf8");
if (!p.includes("CODE_SIGN_ENTITLEMENTS = App/App.entitlements;")) {
  // las dos configuraciones (Debug/Release) del target App son las que llevan el icono de la app
  p = p.replace(/(\n(\s*)ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon;)/g, "$1\n$2CODE_SIGN_ENTITLEMENTS = App/App.entitlements;");
  if (!p.includes("CODE_SIGN_ENTITLEMENTS = App/App.entitlements;")) { console.error("No encontré el target App en project.pbxproj"); process.exit(1); }
  writeFileSync(pbx, p);
}

const ad = `${app}/AppDelegate.swift`;
let s = readFileSync(ad, "utf8");
if (!s.includes("capacitorDidRegisterForRemoteNotifications")) {
  const hooks = `
    // Push (APNs): el token del iPhone va al plugin PushNotifications de Capacitor.
    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }
`;
  const m = s.match(/class AppDelegate[^{]*\{/);
  if (!m) { console.error("No encontré la clase AppDelegate"); process.exit(1); }
  const at = m.index + m[0].length;
  s = s.slice(0, at) + "\n" + hooks + s.slice(at);
  writeFileSync(ad, s);
}
console.log("Push listo (entitlement, firma y AppDelegate)");
