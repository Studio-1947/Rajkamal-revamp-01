import type { FormEvent } from "react";
import { I } from "./icons";
import { firstName } from "./sections";
import type { Address } from "./store";

/* The two popups of My Account (shown in a portal on <body>, as account.js appended them there). Elements with
   data-x close them: the scrim, the × and "Stay signed in". */

export function LogoutModal({ name, close, confirm }: { name?: string; close: () => void; confirm: () => void }) {
  return (
    <div className="acc-modal">
      <div className="acc-modal__scrim" data-x="" onClick={close}></div>
      <div className="acc-modal__box acc-modal__box--confirm" role="dialog" aria-modal="true" aria-label="Confirm Logout">
        <button type="button" className="acc-modal__x" data-x="" aria-label="Close" onClick={close}>{I.close}</button>
        <div className="acc-logout-modal__content">
          <span className="acc-logout-modal__ic">{I.out}</span>
          <h2>Log out of your account?</h2>
          <p>See you soon, {firstName(name)}. Your cart, wishlist, and saved addresses will remain saved on this device.</p>
          <div className="acc-logout-actions">
            <button type="button" className="acc-btn acc-btn--primary" data-act="confirm-logout-now" onClick={confirm}>Log out</button>
            <button type="button" className="acc-btn acc-btn--ghost" data-x="" onClick={close}>Stay signed in</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const v = (a: Address | null, k: keyof Address) => (a && a[k] != null ? String(a[k]) : "");

/** Add / edit an address. Several fields are there twice, as in account.js (the first of each is the one saved). */
export function AddressModal({ a, close, save }: { a: Address | null; close: () => void; save: (e: FormEvent<HTMLFormElement>) => void }) {
  const isNew = !a;
  return (
    <div className="acc-modal">
      <div className="acc-modal__scrim" data-x="" onClick={close}></div>
      <div className="acc-modal__box" role="dialog" aria-modal="true" aria-label="Address">
        <div className="acc-modal__head">
          <h2>{isNew ? "Add new address" : "Edit address"}</h2>
          <button type="button" className="acc-modal__x" data-x="" aria-label="Close" onClick={close}>{I.close}</button>
        </div>
        <form id="accAddrForm" noValidate onSubmit={save}>
          <div className="acc-fields">
            <div className="acc-span2 acc-field">
              Save as
              <div className="acc-types">
                {["home", "office", "other"].map((t) => (
                  <label key={t}>
                    <input type="radio" name="type" value={t} defaultChecked={!!a && a.type === t} />
                    <span>{t.charAt(0).toUpperCase() + t.slice(1)}</span>
                  </label>
                ))}
              </div>
            </div>
            <label>Full name<input name="name" defaultValue={v(a, "name")} required autoComplete="name" /></label>
            <label>Phone<input name="phone" defaultValue={v(a, "phone")} inputMode="tel" required autoComplete="tel" /></label>
            <label>Full name<input name="name" defaultValue={v(a, "name")} required autoComplete="name" data-rule="name" placeholder="Enter full name" /></label>
            <label>Phone<input name="phone" defaultValue={v(a, "phone")} inputMode="tel" required autoComplete="tel" data-rule="phone" placeholder="10-digit mobile number" /></label>
            <label className="acc-span2">Address<input name="line1" defaultValue={v(a, "line1")} required autoComplete="address-line1" placeholder="House no., street, area" /></label>
            <label className="acc-span2">Landmark (optional)<input name="line2" defaultValue={v(a, "line2")} autoComplete="address-line2" /></label>
            <label>City<input name="city" defaultValue={v(a, "city")} required autoComplete="address-level2" /></label>
            <label>State<input name="state" defaultValue={v(a, "state")} required autoComplete="address-level1" /></label>
            <label>Pincode<input name="pin" defaultValue={v(a, "pin")} required inputMode="numeric" pattern="[0-9]{6}" autoComplete="postal-code" placeholder="6-digit PIN" /></label>
            <label className="acc-span2">Landmark (optional)<input name="line2" defaultValue={v(a, "line2")} autoComplete="address-line2" placeholder="Nearby landmark" /></label>
            <label>City<input name="city" defaultValue={v(a, "city")} required autoComplete="address-level2" data-rule="name" placeholder="City" /></label>
            <label>State<input name="state" defaultValue={v(a, "state")} required autoComplete="address-level1" data-rule="name" placeholder="State" /></label>
            <label>Pincode<input name="pin" defaultValue={v(a, "pin")} required inputMode="numeric" pattern="[0-9]{6}" autoComplete="postal-code" data-rule="digits" placeholder="6-digit PIN" /></label>
            <label className="acc-span2 acc-check">
              <input type="checkbox" name="def" defaultChecked={!!a && !!a.default} />
              <span>Set as default address</span>
            </label>
          </div>
          <div className="acc-form-foot"><button type="submit" className="acc-btn acc-btn--primary">{isNew ? "Save address" : "Update address"}</button></div>
        </form>
      </div>
    </div>
  );
}
