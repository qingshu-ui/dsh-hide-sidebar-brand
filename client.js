// Native DSH browser module: keeps the two sidebar brand slots empty, removes
// the invisible click target the shell wraps them in, and collapses the row on
// the Windows caption layout so the sidebar starts at "New Session".
window.__ModuleLoader__.load({
  id: 'dsh-hide-sidebar-brand',
  factory(require) {
    const h = require('react').createElement
    const MARK = 'sidebar.brand.mark'
    const NAME = 'sidebar.brand.name'
    // A single slot renders its lowest live priority, so a lower value wins.
    // Taken so far: the official artwork at the implicit 0, and -10 from the
    // shipped LiveShare viewer brand. -1000 is intended to sit below any
    // plausible contributor; a later registration still wins if it goes lower.
    const PRIORITY = -1000

    // The shell wraps the brand cells in a real "New Session" button and owns
    // that wrapper, so the empty cell leaves an invisible click target that
    // still steals clicks and takes a focus stop. Scope every rule to the
    // brand row (`logoRow`), matched by substring so the CSS-module hash
    // prefix may change without breaking the match.
    //
    // Collapsing the row height is safe only where the collapse toggle is not
    // rendered inside it: on the Windows caption layout the toggle is
    // `position: fixed` in the caption bar, so a zero-height row leaves it in
    // place. On other layouts the toggle rides this row, so the height stays.
    const RULES = [
      '[class*="logoRow"] [class*="brand"] {',
      '  visibility: hidden !important;',
      '  pointer-events: none !important;',
      '}',
      'html[data-windows-titlebar] [class*="logoRow"] {',
      '  height: 0 !important;',
      '  min-height: 0 !important;',
      '  padding-block: 0 !important;',
      '  margin-block: 0 !important;',
      '  overflow: visible !important;',
      '}',
    ].join('\n')

    /** Mark cell: draws nothing, and carries the row styles while mounted. */
    function HiddenMark() {
      return h('style', { 'data-hide-sidebar-brand': '' }, RULES)
    }

    /** Name cell: draws nothing. */
    function HiddenName() {
      return null
    }

    const OCCUPANTS = [
      [MARK, HiddenMark],
      [NAME, HiddenName],
    ]

    function apply(ctx) {
      const slots = ctx.slots
      if (typeof slots?.inject !== 'function' || typeof slots?.register !== 'function') {
        console.warn('[hide-sidebar-brand] slot service unavailable; brand left unchanged')
        return
      }
      // Both cells must exist before either is occupied: unloading one tears
      // down the pair, so the brand never ends up half empty.
      slots.inject(MARK, () => slots.inject(NAME, () => {
        const disposers = []
        const release = () => { for (const dispose of disposers.splice(0)) dispose() }
        try {
          for (const [name, component] of OCCUPANTS) {
            disposers.push(slots.register({ name, priority: PRIORITY }, component))
          }
        } catch (error) {
          // One cell refused (usually its priority is taken): undo the other,
          // so the brand is never left half hidden.
          release()
          console.warn('[hide-sidebar-brand] cannot occupy both brand cells; leaving the brand unchanged', error)
          return () => {}
        }
        return release
      }))
    }

    return { inject: ['slots'], apply }
  },
})
