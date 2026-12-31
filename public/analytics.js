// Only production can send page views. Forks, previews and local builds stay silent.
if (location.origin === 'https://epos.reviews') {
  const id = document.querySelector('#analytics-loader').dataset.id
  const canonical = document.querySelector('link[rel="canonical"]')
  const banner = document.querySelector('#analytics-banner')
  const settings = document.querySelector('#analytics-settings')
  const key = 'epos-analytics'
  const consentVersion = 2
  const lifetime = 180 * 24 * 60 * 60
  let started = false
  let choice

  function referringSite() {
    if (!document.referrer) return ''
    try {
      const url = new URL(document.referrer)
      const host = url.hostname.replace(/\.$/, '')
      if (!['http:', 'https:'].includes(url.protocol)) return ''
      if (host === location.hostname || host.endsWith('.' + location.hostname)) return ''
      // Exclude IP addresses, local hosts, ports, credentials and the referring path.
      if (!/\.[a-z]{2,}$/i.test(host) || host.endsWith('.local')) return ''
      return url.protocol + '//' + host + '/'
    } catch { return '' }
  }

  function campaignLabels() {
    // Filters and FAQ navigation can change the address before a visitor opts in.
    const landing = performance.getEntriesByType('navigation')[0]?.name || location.href
    const params = new URL(landing).searchParams
    const labels = {}
    for (const [key, field] of Object.entries({
      utm_source:'campaign_source', utm_medium:'campaign_medium', utm_campaign:'campaign_name'
    })) {
      const values = params.getAll(key)
      if (values.length !== 1) continue
      const value = values[0]
      if (/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(value) && !/\d{7}/.test(value)) labels[field] = value
    }
    return labels.campaign_source ? labels : {}
  }

  function start() {
    if (!canonical || started) return
    started = true
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    gtag('consent', 'default', {
      analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'
    })
    // Keep searches, filters and shared shortlists out of the page address.
    const page = {page_location:canonical.href, page_referrer:referringSite(), ...campaignLabels()}
    const settings = {
      ...page, send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_expires:lifetime, cookie_update:false, cookie_flags:'SameSite=Lax;Secure'
    }
    // This web stream can initialise on the js command, before the per-ID config.
    gtag('set', settings)
    gtag('js', new Date())
    gtag('config', id, settings)
    gtag('event','page_view',page)
    const tag = document.createElement('script')
    tag.async = true
    tag.referrerPolicy = 'no-referrer'
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.append(tag)
  }

  function apply(next) {
    choice = next
    banner.hidden = !!choice
    window['ga-disable-' + id] = choice !== 'accepted'
    if (choice === 'accepted') return start()
    // Stop collection locally without sending cookieless pings on withdrawal.
    for (const name of ['_ga', '_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Max-Age=0; Path=/; Secure'
    }
  }

  function restore() {
    let saved
    try { saved = JSON.parse(localStorage.getItem(key)) } catch { /* Storage may be disabled. */ }
    // The original opt-in excluded referral data. Honour existing declines.
    const valid = saved?.expires > Date.now() && (saved.choice === 'declined' ||
      (saved.choice === 'accepted' && saved.version === consentVersion))
    apply(valid ? saved.choice : null)
  }

  function choose(next) {
    const expires = Date.now() + lifetime * 1000
    try { localStorage.setItem(key, JSON.stringify({choice:next, expires, version:consentVersion})) } catch { /* This page only. */ }
    apply(next)
    settings.focus({preventScroll:true})
  }

  settings.hidden = false
  settings.onclick = () => {
    document.querySelector('#analytics-status').textContent = choice
      ? 'Analytics cookies are ' + (choice === 'accepted' ? 'on. ' : 'off. ') : ''
    banner.hidden = false
    banner.focus()
  }
  document.querySelector('#analytics-accept').onclick = () => choose('accepted')
  document.querySelector('#analytics-decline').onclick = () => choose('declined')
  window.addEventListener('storage', event => { if (!event.key || event.key === key) restore() })
  window.addEventListener('pageshow', event => { if (event.persisted) restore() })
  restore()
}
