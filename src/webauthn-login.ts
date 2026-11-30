import {
  get,
  parseRequestOptionsFromJSON,
  supported,
  type CredentialRequestOptionsJSON,
} from '@github/webauthn-json/browser-ponyfill'

type PublicKeyCredentialRequestOptionsJSON = NonNullable<CredentialRequestOptionsJSON['publicKey']>

export class WebauthnLogin extends HTMLElement {
  static formAssociated = true

  private _internals: ElementInternals
  private _submitting = false
  private _form?: HTMLFormElement

  // eslint-disable-next-line custom-elements/no-constructor
  constructor() {
    super()
    this._internals = this.attachInternals()
  }

  connectedCallback(): void {
    this.hidden = true
    this.syncForm()
  }

  disconnectedCallback(): void {
    this.syncForm()
  }

  formAssociatedCallback(): void {
    this.syncForm()
  }

  private syncForm() {
    const next = this.isConnected ? (this._internals.form ?? undefined) : undefined
    if (next === this._form) return

    this._form?.removeEventListener('submit', this.handleSubmit)
    this._form = next
    next?.addEventListener('submit', this.handleSubmit)
  }

  private handleSubmit = async (event: SubmitEvent) => {
    const form = event.currentTarget
    if (!(form instanceof HTMLFormElement) || form !== this._internals.form) return

    event.preventDefault()
    if (!supported()) {
      this.dispatchEvent(new CustomEvent('unsupported'))
      return
    }
    if (this._submitting) return

    this._submitting = true
    try {
      const credentialOptions = parseRequestOptionsFromJSON({publicKey: this.options})
      const credential = await get(credentialOptions)
      if (this._internals.form !== form) return

      this._internals.setFormValue(JSON.stringify(credential))
      form.submit()
    } catch (error) {
      this.dispatchEvent(new CustomEvent('error', {detail: error}))
    } finally {
      this._internals.setFormValue(null)
      this._submitting = false
    }
  }

  set options(value: PublicKeyCredentialRequestOptionsJSON) {
    this.setAttribute('options', JSON.stringify(value))
  }

  get options(): PublicKeyCredentialRequestOptionsJSON {
    const value = this.getAttribute('options')
    if (!value) throw new Error('options attribute is missing')

    return JSON.parse(value)
  }
}

declare global {
  interface Window {
    WebauthnLogin: typeof WebauthnLogin
  }
}

if (!window.customElements.get('webauthn-login')) {
  window.WebauthnLogin = WebauthnLogin
  window.customElements.define('webauthn-login', WebauthnLogin)
}
