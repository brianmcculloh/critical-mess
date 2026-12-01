/**
 * Feature Flags Configuration
 * 
 * This file contains global flags to control feature access across the application.
 */

/**
 * PATRON_PAYWALL_ENABLED
 * 
 * Controls whether certain premium features (Hot Pocket Generator, Insights, Top 100)
 * require Patreon patron status to access.
 * 
 * - When `true`: Features are locked behind Patreon patron check (patronLevel > 0)
 * - When `false`: Features are accessible to all users (logged in or not)
 * 
 * Set to `false` for now until Patreon is ready.
 */
export const PATRON_PAYWALL_ENABLED = false;

/**
 * Public-site UI toggles (admin always shows these when the relevant components are used).
 * Set to `true` to re-enable on the home page.
 */
export const SHOW_USER_RATINGS_UI = false;
/** Host resonance picker and heat-meter bars/counts on the public home page. */
export const SHOW_HEAT_METER_UI = false;
/** Gap badge between Tomatometer and Popcornmeter on the public home page. */
export const SHOW_SCORE_GAP_BADGE = false;

