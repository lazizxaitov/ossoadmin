/** Public address used by the mobile app to reach this admin server. */
export function publicOrigin(): string {
  return (process.env.PUBLIC_APP_URL || "https://admin.ossocrm.uz").replace(/\/$/, "");
}
