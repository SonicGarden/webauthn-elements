# &lt;webauthn&gt; elements

This package provides two custom HTML elements for WebAuthn registration(`webauthn-registration`) and WebAuthn login(`webauthn-login`).
WebAuthn is a web standard for authenticating users using public key credentials.
These custom elements are designed to easily integrate the WebAuthn registration and login process.

## Installation
Available on [npm](https://www.npmjs.com/) as [**@sonicgarden/webauthn-elements**](https://www.npmjs.com/package/@sonicgarden/webauthn-elements).
```
$ npm install --save @sonicgarden/webauthn-elements
```

## Usage

### Script

Import as ES modules:

```js
import '@sonicgarden/webauthn-elements'
```

These custom elements can be used within HTML forms. The registration and login process is triggered by the form's submit event.

```html
<!-- Registration -->
<form method="post">
  <webauthn-registration name="credential" options="PublicKeyCredentialCreationOptionsJSON"></webauthn-registration>
  <button type="submit">Register</button>
</form>

<!-- Login -->
<form method="post">
  <webauthn-login name="credential" options="PublicKeyCredentialRequestOptionsJSON"></webauthn-login>
  <button type="submit">Login</button>
</form>
```

### Events
- `unsupported`: Triggered during the form submit timing if the browser does not support WebAuthn, or lacks the native WebAuthn JSON APIs described in [Browser support](#browser-support).
- `error`: Triggered when the authentication dialog is cancelled, or when the `options` attribute is missing or invalid (e.g. malformed JSON or missing required fields), etc.

## Browser support

These elements rely on the native WebAuthn JSON APIs, so they require:

- Chrome / Edge 129+
- Firefox 119+
- Safari / iOS Safari 18.4+

For older browsers, load a polyfill that provides the following APIs before the form is submitted:

- [`PublicKeyCredential.parseCreationOptionsFromJSON()`](https://developer.mozilla.org/docs/Web/API/PublicKeyCredential/parseCreationOptionsFromJSON_static)
- [`PublicKeyCredential.parseRequestOptionsFromJSON()`](https://developer.mozilla.org/docs/Web/API/PublicKeyCredential/parseRequestOptionsFromJSON_static)
- [`PublicKeyCredential.prototype.toJSON()`](https://developer.mozilla.org/docs/Web/API/PublicKeyCredential/toJSON)

For example, [`webauthn-polyfills`](https://www.npmjs.com/package/webauthn-polyfills) can be used:

```js
import 'webauthn-polyfills'
```

This is only an example, not an endorsement. Choosing and vetting a polyfill is your own responsibility.

If support for Safari versions below 16.4 is needed, please also install the `element-internals-polyfill`.

### Client extension results

The submitted credential's `clientExtensionResults` is limited to `appid`, `appidExclude` and `credProps`. Other extension results (such as `prf`) are not sent.

## License

Distributed under the MIT license. See LICENSE for details.
