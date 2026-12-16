export function initWorkbench(demo: HTMLElement) {
  const en = demo.dataset.language === 'en'
  const t = (a: string, b: string) => en ? a : b
  const get = <T extends HTMLElement = HTMLElement>(key: string) => demo.querySelector<T>(`[data-${key}]`)!
  const tabs = [...demo.querySelectorAll<HTMLButtonElement>('[role=tab]')]
  const panels = [...demo.querySelectorAll<HTMLElement>('[role=tabpanel]')]
  const resetStatus = get('reset-status')
  function open(index: number) {
    tabs.forEach((tab, position) => {
      tab.setAttribute('aria-selected', String(position === index))
      tab.tabIndex = position === index ? 0 : -1
      panels[position].hidden = position !== index
    })
    resetStatus.textContent = ''
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => open(index))
    tab.addEventListener('keydown', event => {
      const destinations: Record<string, number> = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      }
      const next = destinations[event.key]
      if (next === undefined) return
      event.preventDefault()
      open(next)
      tabs[next].focus()
    })
  })

  const groupButtons = [...demo.querySelectorAll<HTMLInputElement>('[name=group-by]')]
  function group(value: string) {
    demo.querySelectorAll<HTMLElement>('[data-dimension]').forEach(node => {
      node.hidden = node.dataset.dimension !== value
    })
  }
  groupButtons.forEach(button => button.addEventListener('change', () => group(button.value)))

  const linkRow = get<HTMLButtonElement>('link-row')
  const holdRow = get<HTMLButtonElement>('hold-row')
  const rowStatus = get('row-status')
  const initialRowStatus = rowStatus.textContent
  const countedRows = [get('duplicate-total'), get('pending-total')]
  function reviewRow(decision: 'link' | 'hold' | 'reset') {
    const linked = decision === 'link'
    linkRow.setAttribute('aria-pressed', String(linked))
    holdRow.setAttribute('aria-pressed', String(decision === 'hold'))
    countedRows.forEach(row => { row.textContent = row.dataset[linked ? 'linked' : 'initial'] ?? '' })
    get('manual-row').textContent = linked
      ? t('Manual import · linked duplicate', 'Importación manual · duplicado vinculado')
      : t('Manual import · pending', 'Importación manual · pendiente')
    const messages = {
      link: t('Linked to #109. The manual row now counts as a duplicate. The paid total stays at €840 because WooCommerce had already recorded the payment.', 'Vinculada al #109. La fila manual pasa a duplicados. El total sigue en 840 € porque WooCommerce ya registró ese pago.'),
      hold: t('Left under review. The paid total stays at €840 while the manual row is excluded.', 'Queda en revisión. El total sigue en 840 € mientras se excluye la fila manual.'),
      reset: initialRowStatus,
    }
    rowStatus.textContent = messages[decision]
  }
  linkRow.addEventListener('click', () => reviewRow('link'))
  holdRow.addEventListener('click', () => reviewRow('hold'))

  const picker = get<HTMLSelectElement>('brief-picker')
  const briefs = [...demo.querySelectorAll<HTMLFormElement>('[data-brief]')]
  picker.addEventListener('change', () => {
    briefs.forEach(form => { form.hidden = form.dataset.brief !== picker.value })
  })
  const resetBriefs = briefs.map(form => {
    const resetPieces = [...form.querySelectorAll<HTMLDetailsElement>('[data-piece]')].map(piece => {
      const reviewed = piece.querySelector<HTMLInputElement>('[data-reviewed]')!
      const schedule = piece.querySelector<HTMLButtonElement>('[data-schedule]')!
      const calendar = piece.querySelector<HTMLElement>('[data-calendar]')!
      const state = piece.querySelector<HTMLElement>('[data-piece-state]')!
      const status = piece.querySelector<HTMLElement>('[data-piece-status]')!
      const draft = piece.querySelector('textarea')!
      function update() {
        reviewed.disabled = !draft.value.trim() || !calendar.hidden
        schedule.disabled = reviewed.disabled || !reviewed.checked
        state.textContent = !calendar.hidden
          ? t('Scheduled', 'Programada')
          : reviewed.checked ? t('Ready to schedule', 'Lista para programar') : t('Needs review', 'Pendiente de revisar')
      }
      draft.addEventListener('input', () => {
        status.textContent = reviewed.checked
          ? t('The draft changed. Review it again before scheduling.', 'El borrador ha cambiado. Revísalo antes de volver a programarlo.')
          : ''
        reviewed.checked = false
        calendar.hidden = true
        update()
      })
      reviewed.addEventListener('change', update)
      schedule.addEventListener('click', () => {
        if (schedule.disabled) return
        calendar.hidden = false
        status.textContent = t('Calendar entry saved.', 'Entrada guardada en el calendario.')
        update()
      })
      return () => {
        calendar.hidden = true
        status.textContent = ''
        piece.open = false
        update()
      }
    })
    return () => {
      form.reset()
      resetPieces.forEach(reset => reset())
    }
  })

  const product = get<HTMLButtonElement>('approve-product')
  const web = get<HTMLButtonElement>('approve-web')
  const reject = get<HTMLButtonElement>('reject')
  const reopen = get<HTMLButtonElement>('reopen')
  const rejection = get<HTMLFormElement>('rejection')
  const reason = rejection.querySelector('textarea')!
  const log = get<HTMLOListElement>('log')
  const webStatus = get('web-status')
  const initialWebStatus = webStatus.textContent
  const proposal = get('proposed-cta')
  const versionLabel = get('web-version')
  let version = 1
  let rejected = false
  let stage: 'product' | 'web' | 'closed' = 'product'
  function renderProposal() {
    proposal.textContent = proposal.dataset[version === 1 ? 'initial' : 'revised'] ?? ''
    versionLabel.textContent = ' · v' + version
  }
  function renderReview() {
    product.disabled = stage !== 'product' || !rejection.hidden
    web.disabled = stage !== 'web' || !rejection.hidden
    reject.disabled = stage === 'closed'
    reopen.hidden = stage !== 'closed'
    reject.setAttribute('aria-expanded', String(!rejection.hidden))
  }
  function record(message: string, status = message) {
    const entry = document.createElement('li')
    entry.textContent = message
    log.append(entry)
    webStatus.textContent = status
  }
  product.addEventListener('click', () => {
    stage = 'web'
    renderReview()
    record(t('Product approved version ', 'Producto aprobó la versión ') + version + '.', t('1 of 2 approvals · awaiting website review', '1 de 2 aprobaciones · pendiente de revisión web'))
    web.focus()
  })
  web.addEventListener('click', () => {
    stage = 'closed'
    renderReview()
    record(t('Website review approved version ', 'Revisión web aprobó la versión ') + version + '.', t('2 of 2 approvals recorded in the simulation', '2 de 2 aprobaciones registradas en la simulación'))
    reopen.focus()
  })
  function toggleRejection(open: boolean) {
    rejection.hidden = !open
    if (!open) {
      rejection.reset()
      reason.setCustomValidity('')
    }
    renderReview()
    if (open) reason.focus()
    else if (!reject.disabled) reject.focus()
  }
  reject.addEventListener('click', () => toggleRejection(rejection.hasAttribute("hidden")))
  get('cancel-rejection').addEventListener('click', () => toggleRejection(false))
  reason.addEventListener('input', () => reason.setCustomValidity(''))
  rejection.addEventListener('submit', event => {
    event.preventDefault()
    const comment = reason.value.trim()
    if (!comment) {
      reason.setCustomValidity(t('Enter a reason for rejection.', 'Escribe un motivo de rechazo.'))
      reason.reportValidity()
      return
    }
    stage = 'closed'
    rejected = true
    toggleRejection(false)
    record(t('Version rejected: ', 'Versión rechazada: ') + 'v' + version + ' · ' + comment, t('Proposal rejected', 'Propuesta rechazada'))
    reopen.focus()
  })
  reopen.addEventListener('click', () => {
    stage = 'product'
    const changed = rejected && version === 1
    if (changed) {
      version = 2
      renderProposal()
    }
    rejected = false
    renderReview()
    record(changed
      ? t('Version 2 proposed: the button now names the waiting list.', 'Versión 2 propuesta: el botón ahora menciona la lista de espera.')
      : t('Review reopened. Both approvals are required.', 'Revisión reabierta. Se requieren las dos aprobaciones.'), initialWebStatus ?? '')
    product.focus()
  })

  get('reset').addEventListener('click', () => {
    open(0)
    groupButtons[0].checked = true
    group('source')
    reviewRow('reset')
    picker.selectedIndex = 0
    briefs.forEach((form, index) => { form.hidden = index !== 0 })
    resetBriefs.forEach(reset => reset())
    stage = 'product'
    version = 1
    rejected = false
    renderProposal()
    rejection.hidden = true
    rejection.reset()
    reason.setCustomValidity('')
    renderReview()
    while (log.children.length > 1) log.lastElementChild?.remove()
    webStatus.textContent = initialWebStatus
    demo.querySelectorAll('details').forEach(details => { details.open = false })
    tabs[0].focus()
    resetStatus.textContent = t('Demo reset.', 'Demo reiniciada.')
  })
  resetBriefs.forEach(reset => reset())
}



