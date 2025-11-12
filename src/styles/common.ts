import { css } from "lit";

const common = css`
  :root {
    --default-font-family: "Maple Mono";
  }

  :host {
    font-family: var(--default-font-family), sans-serif;
  }

  *,
  *::after,
  *::before {
    box-sizing: border-box;
  }

  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    appearance: none;
    background: none;
    border: none;
    cursor: pointer;
    font: inherit;
    padding: 0;
  }
`;

export default common;
