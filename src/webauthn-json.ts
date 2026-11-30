// Allowlist of client extension results that are submitted with the form.
// The native `PublicKeyCredential#toJSON()` serializes every extension result,
// including secrets such as `prf.results`, so anything not listed here is dropped.
// These are the same three results the former @github/webauthn-json ponyfill emitted.
const ALLOWED_CLIENT_EXTENSION_RESULTS = ['appid', 'appidExclude', 'credProps'] as const

type CredentialJSON = {clientExtensionResults?: Record<string, unknown>} & Record<string, unknown>

export function supported(): boolean {
  return Boolean(
    navigator.credentials &&
      typeof navigator.credentials.create === 'function' &&
      typeof navigator.credentials.get === 'function' &&
      window.PublicKeyCredential &&
      typeof PublicKeyCredential.parseCreationOptionsFromJSON === 'function' &&
      typeof PublicKeyCredential.parseRequestOptionsFromJSON === 'function' &&
      typeof PublicKeyCredential.prototype.toJSON === 'function',
  )
}

export function credentialToJSON(credential: PublicKeyCredential): string {
  const json: CredentialJSON = credential.toJSON()
  const results = json.clientExtensionResults ?? {}
  const clientExtensionResults: Record<string, unknown> = {}
  for (const key of ALLOWED_CLIENT_EXTENSION_RESULTS) {
    if (key in results) clientExtensionResults[key] = results[key]
  }
  return JSON.stringify({...json, clientExtensionResults})
}
