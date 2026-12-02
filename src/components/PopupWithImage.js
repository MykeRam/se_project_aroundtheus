import Popup from "./Popup.js";

export default class PopupWithImage extends Popup {
  constructor(popupSelector) {
    super(popupSelector);
    this._image = this._popup.querySelector(".card__image_preview");
    this._caption = this._popup.querySelector(".modal__caption");
    this._closeButton = this._popup.querySelector(".modal__close");
    this._popup.addEventListener("keydown", (evt) => this._handleTabKey(evt));
  }

  open({ name, link, trigger }) {
    this._image.src = link;
    this._image.alt = name;
    this._caption.textContent = name;
    this._trigger = trigger;
    super.open();
    this._closeButton.focus();
  }

  close() {
    super.close();
    this._trigger?.focus();
  }

  _handleTabKey(evt) {
    if (evt.key !== "Tab") return;

    const focusableElements = Array.from(
      this._popup.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || focusableElements.length === 1) {
      evt.preventDefault();
    } else if (evt.shiftKey && document.activeElement === firstElement) {
      evt.preventDefault();
      lastElement.focus();
    } else if (!evt.shiftKey && document.activeElement === lastElement) {
      evt.preventDefault();
      firstElement.focus();
    }
  }
}
