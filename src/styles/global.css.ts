import { globalStyle } from '@vanilla-extract/css'

import { vars } from './theme.css'

// CSS Reset
globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: 0,
  padding: 0,
})

globalStyle('html', {
  lineHeight: 1.5,
  WebkitTextSizeAdjust: '100%',
  MozTabSize: 4,
  tabSize: 4,
  fontFamily:
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
})

globalStyle('body', {
  margin: 0,
  lineHeight: 'inherit',
  backgroundColor: vars.color.background.default,
  color: vars.color.text.primary,
  fontFamily: 'inherit',
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
})

globalStyle('hr', {
  height: 0,
  color: 'inherit',
  borderTopWidth: '1px',
})

globalStyle('abbr:where([title])', {
  textDecoration: 'underline dotted',
})

globalStyle('h1, h2, h3, h4, h5, h6', {
  fontSize: 'inherit',
  fontWeight: 'inherit',
})

globalStyle('a', {
  color: 'inherit',
  textDecoration: 'inherit',
})

globalStyle('b, strong', {
  fontWeight: 'bolder',
})

globalStyle('code, kbd, samp, pre', {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  fontSize: '1em',
})

globalStyle('small', {
  fontSize: '80%',
})

globalStyle('sub, sup', {
  fontSize: '75%',
  lineHeight: 0,
  position: 'relative',
  verticalAlign: 'baseline',
})

globalStyle('sub', {
  bottom: '-0.25em',
})

globalStyle('sup', {
  top: '-0.5em',
})

globalStyle('table', {
  textIndent: 0,
  borderColor: 'inherit',
  borderCollapse: 'collapse',
})

globalStyle('button, input, optgroup, select, textarea', {
  fontFamily: 'inherit',
  fontSize: '100%',
  fontWeight: 'inherit',
  lineHeight: 'inherit',
  color: 'inherit',
  margin: 0,
  padding: 0,
})

globalStyle('button, select', {
  textTransform: 'none',
})

globalStyle('button, [type="button"], [type="reset"], [type="submit"]', {
  WebkitAppearance: 'button',
  backgroundColor: 'transparent',
  backgroundImage: 'none',
})

globalStyle(':-moz-focusring', {
  outline: 'auto',
})

globalStyle(':-moz-ui-invalid', {
  boxShadow: 'none',
})

globalStyle('progress', {
  verticalAlign: 'baseline',
})

globalStyle('::-webkit-inner-spin-button, ::-webkit-outer-spin-button', {
  height: 'auto',
})

globalStyle('[type="search"]', {
  WebkitAppearance: 'textfield',
  outlineOffset: '-2px',
})

globalStyle('::-webkit-search-decoration', {
  WebkitAppearance: 'none',
})

globalStyle('::-webkit-file-upload-button', {
  WebkitAppearance: 'button',
  font: 'inherit',
})

globalStyle('summary', {
  display: 'list-item',
})

globalStyle('blockquote, dl, dd, h1, h2, h3, h4, h5, h6, hr, figure, p, pre', {
  margin: 0,
})

globalStyle('fieldset', {
  margin: 0,
  padding: 0,
})

globalStyle('legend', {
  padding: 0,
})

globalStyle('ol, ul, menu', {
  listStyle: 'none',
  margin: 0,
  padding: 0,
})

globalStyle('textarea', {
  resize: 'vertical',
})

globalStyle('input::placeholder, textarea::placeholder', {
  opacity: 1,
  color: vars.color.text.disabled,
})

globalStyle('button, [role="button"]', {
  cursor: 'pointer',
})

globalStyle(':disabled', {
  cursor: 'default',
})

globalStyle('img, svg, video, canvas, audio, iframe, embed, object', {
  display: 'block',
  verticalAlign: 'middle',
})

globalStyle('img, video', {
  maxWidth: '100%',
  height: 'auto',
})

globalStyle('[hidden]', {
  display: 'none',
})

// Focus visible styles
globalStyle(':focus-visible', {
  outline: `2px solid ${vars.color.primary[500]}`,
  outlineOffset: '2px',
})
