import { adoptStyles, css, html, LitElement } from "lit";
import common from "@/styles/common";

const styles = css`
  :host {
    display: inline-block;
  }

  button {
    background: red;
    border-radius: 4px;
    color: white;
    padding: 0.5em 1em;
  }
`;

class Button extends LitElement {
  override connectedCallback(): void {
    super.connectedCallback();

    adoptStyles(this.renderRoot as ShadowRoot, [common, styles]);
  }

  render() {
    return html`<button><slot></slot></button>`;
  }
}

customElements.define("lit-button", Button);

export default Button;
