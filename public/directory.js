// Keep the reviewed offer, its conditions and the sources together.
// A missing feature means unverified. It never means that a product lacks it.
export const checked = '2026-12-30'
export const countries = { UK: 'United Kingdom', US: 'United States', CA: 'Canada' }
export const categories = {
  all: 'All systems', retail: 'Retail', restaurant: 'Restaurants',
  cafe: 'Cafés', pub: 'Pubs & bars', takeaway: 'Takeaways'
}
export const options = {
  publicPrice: 'Published pricing', offline: 'Offline trading', stock: 'Stock control',
  multi: 'Multi-site', loyalty: 'Customer loyalty', kitchen: 'Kitchen display',
  ordering: 'Online ordering'
}

export const providers = [
  {
    id: 'yessensei', name: 'YesSensei', country: 'UK', base: 'London', promoted: true,
    sectors: ['restaurant', 'cafe', 'pub', 'takeaway', 'retail'],
    features: ['stock', 'loyalty', 'multi', 'kitchen', 'ordering'],
    summary: 'Connect in-store sales, delivery orders and loyalty rewards in one cloud EPOS.',
    tags: ['AI menu import', 'Online ordering', 'Loyalty'],
    fit: 'Teams taking orders at the till, at tables and through Deliveroo and Uber Eats. YesSensei can import a menu or floor plan so you can try a service before switching.',
    price: 'Online quote',
    terms: 'Use the UK calculator for a software estimate based on your setup and turnover. VAT and card processing are separate.',
    hardware: 'iOS, Android, Windows and web. Supports Dojo payments and kitchen screens.',
    check: 'Import your busiest menu, sell out of a dish and check what customers see on Deliveroo and Uber Eats. Ask which devices you can keep.',
    sources: {
      'YesSensei': 'https://yessensei.io/',
      'Restaurant features and pricing': 'https://yessensei.io/restaurants',
      'Payments': 'https://yessensei.io/payments',
      'Companies House': 'https://find-and-update.company-information.service.gov.uk/company/16422352'
    }
  },
  {
    id: 'eposnow', name: 'Epos Now', country: 'UK', base: 'Norwich',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'stock', 'multi', 'kitchen', 'ordering', 'offline', 'loyalty'],
    summary: 'Track stock, take payments and manage staff across shops and hospitality venues.',
    tags: ['Stock control', 'Multi-site', 'Card payments'],
    fit: 'Shops and venues choosing between a fixed counter, a handheld till and an app on their own phone.',
    price: '£25/month on Mobile',
    terms: 'Mobile costs £25 a month plus £9.99 delivery for the reader. Countertop is £299 upfront and £58 a month for 12 months. VAT and card fees are extra.',
    hardware: 'Your own phone or tablet with a card reader, or dedicated handheld and counter terminals.',
    offline: 'Stay signed in with the app open to record offline sales. Reconnect and close the till within 72 hours.',
    check: 'Ask for a quote for your actual hardware and annual card turnover. Check which support services, apps and kitchen screens cost extra.',
    sources: {
      'Systems and pricing': 'https://www.eposnow.com/uk/systems/',
      'About Epos Now': 'https://www.eposnow.com/uk/about-us/',
      'Loyalty app': 'https://www.eposnow.com/uk/store/software/apps/loyalty/',
      'Offline terms, sections 15.4 and 17.4': 'https://www.eposnow.com/uk/contact-us/about/terms-website/'
    }
  },
  {
    id: 'toast', name: 'Toast', country: 'US', base: 'Boston',
    sectors: ['restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'offline', 'kitchen', 'multi'],
    summary: 'Take orders at the table, send tickets to the kitchen and split bills during service.',
    tags: ['Table service', 'Kitchen display', 'Reporting'],
    fit: 'Restaurants, pubs and cafés that want dedicated ordering devices with payments, menus and reporting in the same system.',
    price: 'From £80/month',
    terms: 'UK Starter begins at £80 a month. Hardware, implementation and card fees are extra. Handhelds and kitchen displays are optional on Starter. Confirm VAT and contract length.',
    hardware: 'Toast Flex terminals and Toast Go handhelds. Ask about kitchen screens and guest displays.',
    offline: 'Eligible offline card payments await authorisation until the connection returns. The merchant carries the risk of a decline.',
    check: 'Ask to move a party between tables and split a ticket on a handheld. Check the price of adding a second order point.',
    sources: {
      'Toast UK': 'https://pos.toasttab.com/uk',
      'UK plans': 'https://pos.toasttab.com/uk/pricing',
      'Offline card payments': 'https://support.toasttab.com/en/article/Identify-Offline-Payments-Canada-Ireland-the-U-K',
      'Boston headquarters': 'https://pos.toasttab.com/news/toast-new-headquarters-boston-seaport'
    }
  },
  {
    id: 'icrtouch', name: 'ICRTouch', country: 'UK', base: 'Sandown, Isle of Wight',
    sectors: ['restaurant', 'pub', 'cafe', 'retail', 'takeaway'],
    features: ['stock', 'multi', 'offline', 'loyalty', 'kitchen', 'ordering'],
    summary: 'Run busy tills, split bills and send orders to the kitchen, even without internet.',
    tags: ['Offline trading', 'Table plans', 'Multi-site'],
    fit: 'Operators who want a local partner to install and support their tills. TouchPoint runs the till and TouchOffice Web handles central reporting.',
    price: 'Partner quote',
    terms: 'Local partners price the software, equipment, installation and support. Ask for TouchOffice Web and any extra modules as separate items.',
    hardware: 'Partner-supplied tills with kitchen printing. Confirm compatibility with existing peripherals.',
    offline: 'TouchPoint can take sales without internet. Confirm which integrations still work during an outage.',
    check: 'Compare local support hours and response times. Ask your partner to demonstrate a table transfer and a split bill while disconnected.',
    sources: {
      'TouchPoint': 'https://icrtouch.com/products/touchpoint/',
      'Additional products': 'https://icrtouch.com/products/',
      'TouchOffice Web': 'https://icrtouch.com/products/touchoffice-web/',
      'About ICRTouch': 'https://icrtouch.com/about-us/'
    }
  },
  {
    id: 'kobas', name: 'Kobas', country: 'UK', base: 'Salford',
    sectors: ['restaurant', 'pub', 'cafe'],
    features: ['publicPrice', 'multi', 'offline', 'kitchen', 'stock', 'ordering', 'loyalty'],
    summary: 'Manage table orders, reservations and team shifts across hospitality venues.',
    tags: ['Reservations', 'Offline trading', 'Staff rotas'],
    fit: 'Restaurants and bars with several order points that want to pay by venue. The Starters plan allows unlimited devices.',
    price: 'From £99/month',
    terms: 'Starters is £99 per venue per month. Budget separately for hardware, onboarding and add-ons such as kitchen displays. Confirm VAT.',
    hardware: 'Fixed tills, iPads and phones can connect over the venue network.',
    offline: 'Local tills keep trading over the venue network and sync when internet service returns.',
    check: 'Ask which back-office tools are in your plan. Price a complete venue with kitchen screens, stock and loyalty enabled.',
    sources: {
      'Hospitality EPOS': 'https://www.kobas.co.uk/products/hospitality-epos/',
      'Subscription pricing': 'https://www.kobas.co.uk/subscription-pricing/',
      'UK office': 'https://www.kobas.co.uk/contact/'
    }
  },
  {
    id: 'square', name: 'Square', country: 'US', base: '',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'offline', 'stock', 'multi', 'ordering', 'loyalty', 'kitchen'],
    summary: 'Turn a phone or tablet into a till and manage payments, stock and online sales.',
    tags: ['Mobile POS', 'Online shop', 'Stock control'],
    fit: 'Smaller shops and cafés starting with a mobile device. Additional plans offer deeper stock control across locations.',
    price: 'Core software £0/month',
    terms: 'No monthly subscription for the core POS. Standard in-person UK cards cost 1.75% per payment. Hardware and premium tools cost extra.',
    hardware: 'iOS and Android devices, Square Reader, Register or Terminal.',
    offline: 'Eligible equipment can queue card payments. Upload within 72 hours. Offline Tap to Pay on phones is excluded.',
    check: 'Price a month using your own card mix. Ask which device and retail plan you need for stock transfers between shops.',
    sources: {
      'Square UK pricing': 'https://squareup.com/gb/en/pricing',
      'Retail plans': 'https://squareup.com/gb/en/point-of-sale/retail/pricing',
      'Offline payments': 'https://squareup.com/help/gb/en/article/7777-process-card-payments-with-offline-mode',
      'Block company filing': 'https://www.sec.gov/Archives/edgar/data/1512673/000119312526443728/d180541d8k.htm'
    }
  },
  {
    id: 'lightspeed', name: 'Lightspeed', country: 'CA', base: 'Montréal',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'stock', 'multi', 'ordering', 'kitchen', 'offline'],
    summary: 'Manage inventory across shops or run table service with a dedicated restaurant till.',
    tags: ['Ecommerce', 'Multi-site', 'Table service'],
    fit: 'Retailers that need branch-level inventory, or venues that manage menus and tables. Lightspeed sells separate retail and restaurant products.',
    price: 'Retail from £75/month',
    terms: 'Retail Basic starts at £75 per month with one register. Restaurant starts at £79 per month for the first terminal. Check billing term, VAT, equipment and payment conditions.',
    hardware: 'iPad or desktop for retail. Restaurants can use iPad tills and kitchen displays.',
    offline: 'Restaurant K-Series supports local orders during an internet outage. Card terminals need their own connection. Retail has separate offline requirements.',
    check: 'Ask for the cost of your full device count. Try a stock transfer in Retail or a tableside order in Restaurant.',
    sources: {
      'UK retail features': 'https://www.lightspeedhq.com/uk/pos/retail/features/',
      'Retail pricing': 'https://www.lightspeedhq.com/uk/pos/retail/pricing/',
      'Restaurant pricing': 'https://www.lightspeedhq.com/uk/pos/restaurant/pricing/',
      'Restaurant offline mode': 'https://k-series-support.lightspeedhq.com/hc/en-us/articles/53028167251867-Offline-POS-functionality',
      'About Lightspeed': 'https://www.lightspeedhq.com/uk/about/'
    }
  },
  {
    id: 'shoptill', name: 'ShopTill-e', country: 'UK', base: 'Bristol',
    sectors: ['retail'],
    features: ['publicPrice', 'offline', 'stock', 'loyalty', 'multi', 'ordering'],
    summary: 'Keep shop and web orders in sync with one product catalogue and stock count.',
    tags: ['Ecommerce', 'Stock control', 'Loyalty'],
    fit: 'Retailers moving from a basic counter till to purchasing, stock and customer rewards. A separate combined plan connects an online shop.',
    price: 'Pro £59/month',
    terms: 'The standard ePOS Pro price is £59 a month plus VAT. Go has no software charge for Dojo merchants but excludes stock control. Hardware and payment fees are extra.',
    hardware: 'Tablets, PCs and compatible tills. Go requires Dojo for integrated card payments.',
    offline: 'A prepared device uses its local catalogue to take sales, then uploads them when internet service returns.',
    check: 'Check your payment provider against the plan, then ask about extra outlets and synchronising online returns with the shop.',
    sources: {
      'Retail EPOS': 'https://www.shoptill-e.com/epos-till-system',
      'Plans and pricing': 'https://www.shoptill-e.com/plans-pricing?route=epos',
      'Offline till': 'https://www.shoptill-e.com/support/respond-to-offline-till-status',
      'UK office': 'https://www.shoptill-e.com/contact'
    }
  },
  {
    id: 'tevalis', name: 'Tevalis', country: 'UK', base: 'Hessle, East Yorkshire',
    sectors: ['restaurant', 'pub', 'cafe'],
    features: ['multi', 'stock', 'offline', 'kitchen', 'ordering', 'loyalty'],
    summary: 'Roll out menu changes across venues and route orders to the right prep station.',
    tags: ['Multi-site', 'Kitchen display', 'Kiosks'],
    fit: 'Restaurant groups, hotels and high-volume venues with several ways to order and central control over menus and prices.',
    price: 'On request',
    terms: 'Request a proposal for each site with setup, software modules, support and equipment itemised.',
    hardware: 'Counter terminals, mobile tills, self-service kiosks and kitchen screens.',
    offline: 'Tills can continue trading if the internet connection fails.',
    check: 'Ask to change a central menu while keeping a single venue’s local price. Include rollout and support hours in your quote.',
    sources: {
      'Tevalis EPOS': 'https://website.tevalis.com/products/epos/',
      'Partner integrations': 'https://website.tevalis.com/integrations/',
      'Product range and company details': 'https://website.tevalis.com/',
      'Request a quote': 'https://website.tevalis.com/about-us/contact/'
    }
  },
  {
    id: 'eposdirect', name: 'EPOS Direct', country: 'UK', base: 'Loughton, Essex',
    sectors: ['retail', 'restaurant', 'cafe', 'takeaway', 'pub'],
    features: ['publicPrice', 'stock', 'kitchen', 'ordering', 'offline', 'loyalty'],
    summary: 'Choose a Windows till licence or cloud software for orders and reservations.',
    tags: ['Windows', 'QR menus', 'Online ordering'],
    fit: 'Retailers looking to reuse Windows equipment or hospitality operators who want to subscribe by the number of devices.',
    price: 'Cloud from £29.99/month',
    terms: 'One cloud hospitality till starts at £29.99 a month after the introductory period. The separate Windows licence is on offer at £399 once. Both exclude VAT and equipment.',
    hardware: 'Windows for the one-off licence. The cloud product also supports iPad, Android and waiter phones.',
    offline: 'The installed Windows software supports offline sales. Check the cloud plan separately.',
    check: 'Ask which edition includes each feature you need. The one-off Windows offer and the monthly cloud product have different capabilities.',
    sources: {
      'Software and prices': 'https://software.eposdirect.co.uk/pricing',
      'Windows offline mode': 'https://software.eposdirect.co.uk/epos-software-with-offline-mode'
    }
  },
  {
    id: 'zonal', name: 'Zonal', country: 'UK', base: 'Edinburgh',
    sectors: ['restaurant', 'pub'],
    features: ['multi', 'stock', 'ordering', 'kitchen', 'loyalty'],
    summary: 'Set group pricing, menus and promotions while keeping local venue controls.',
    tags: ['Multi-site', 'Reporting', 'Handheld orders'],
    fit: 'Larger pub, hotel and restaurant groups that need head-office oversight. This profile covers Aztec, Zonal’s group product.',
    price: 'On request',
    terms: 'Zonal quotes for the size and needs of your estate. Request installation, training and ongoing support costs by venue.',
    hardware: 'Fixed EPOS and handheld ordering devices with integrated payments.',
    check: 'Have a site manager override a group promotion for one venue. Check that head office can see the change in its reports.',
    sources: {
      'Aztec EPOS': 'https://www.zonal.co.uk/products/epos/',
      'Companies House': 'https://find-and-update.company-information.service.gov.uk/company/SC069596'
    }
  },
  {
    id: 'shopmate', name: 'ShopMate', country: 'UK', base: 'Essendine, Rutland',
    sectors: ['retail'],
    features: ['publicPrice', 'stock', 'loyalty'],
    summary: 'Update wholesale prices and handle card payments in convenience stores and forecourts.',
    tags: ['Wholesalers', 'Card payments', 'Reporting'],
    fit: 'Convenience retailers who want a counter system with wholesaler links, price updates and remote sales reporting.',
    price: '£499 + £14.50/week',
    terms: 'One-lane ShopMate 360 with Pay offer. The weekly charge includes £10 service, £3.50 terminal and £1 SIM. Check VAT, card processing fees and offer availability.',
    hardware: 'One checkout lane with an integrated payment terminal. Ask about additional lanes.',
    check: 'Ask to import a price file from your wholesaler and review a margin change before it reaches the till.',
    sources: {
      'ShopMate 360': 'https://shopmate.co.uk/new-shopmate-360/',
      'Local Loyalty': 'https://shopmate.co.uk/local-loyalty/',
      'One-lane offer': 'https://shopmate.co.uk/shopmate360-with-shopmate-pay/',
      'Company details': 'https://shopmate.co.uk/'
    }
  },
  {
    id: 'posable', name: 'POSable', country: 'UK', base: 'Perranporth, Cornwall',
    sectors: ['retail'],
    features: ['publicPrice', 'stock', 'multi', 'loyalty', 'offline'],
    summary: 'Take sales at stalls and pop-ups and check stock from a cloud dashboard.',
    tags: ['Offline cash sales', 'Stock control', 'Loyalty'],
    fit: 'Small shops and seasonal sellers who bring their own equipment and need to take cash in places with patchy reception.',
    price: 'From £20/month',
    terms: 'Plan 1 starts at £20 a month or £200 a year plus VAT for up to five tills. Check device and payment costs separately.',
    hardware: 'Android or Windows devices and a supported payment provider for card sales.',
    offline: 'Cash sales work offline. Card payments need connectivity, which can come from a supported terminal’s own mobile signal.',
    check: 'Try the till on your own device with Wi-Fi off, then reconnect and reconcile sales against the cloud dashboard.',
    sources: {
      'POSable': 'https://posable.co.uk/',
      'Pricing': 'https://posable.co.uk/pricing/',
      'Offline use': 'https://posable.co.uk/posable-docs/does-posable-work-offline/',
      'About POSable': 'https://posable.co.uk/about-us/'
    }
  },
  {
    id: 'posso', name: 'Posso', country: 'UK', base: 'Leicester',
    sectors: ['restaurant', 'cafe', 'takeaway', 'pub'],
    features: ['publicPrice', 'multi', 'kitchen', 'ordering', 'offline', 'stock', 'loyalty'],
    summary: 'Bring counter, kiosk and takeaway orders together with a till and kitchen printer.',
    tags: ['Takeaway', 'Kiosks', 'Kitchen display'],
    fit: 'Takeaways and restaurants buying their first counter setup or adding self-service and delivery to a busy kitchen.',
    price: 'From £499 + £25/month',
    terms: 'The hardware bundle starts at £499 and the monthly licence at £25, both plus VAT. Delivery marketplace integration adds £45 a month. Card charges are separate.',
    hardware: 'Touchscreen till, kitchen printer, cash drawer and receipt printer. Kiosks and kitchen displays cost extra.',
    offline: 'Local orders, cash sales and receipt printing work offline. Sales sync on reconnection.',
    check: 'Price your delivery channels and extra kitchen equipment. Ask to follow one order from a kiosk through to collection.',
    sources: {
      'Posso One': 'https://www.posso.co.uk/',
      'UK pricing': 'https://www.posso.co.uk/epos-pricing-uk',
      'About Posso': 'https://www.posso.co.uk/about'
    }
  },
  {
    id: 'eurostop', name: 'Eurostop', country: 'UK', base: 'Ealing, London',
    sectors: ['retail'],
    features: ['multi', 'stock', 'loyalty'],
    summary: 'Find sizes, check stock at other branches and arrange transfers for fashion shoppers.',
    tags: ['Fashion retail', 'Multi-site', 'Loyalty'],
    fit: 'Fashion, footwear and jewellery retailers with several shops that share products and fulfil orders for each other.',
    price: 'On request',
    terms: 'Request pricing by store and till. Ask whether warehouse and online order connections carry separate fees.',
    hardware: 'Windows PCs and tablets with barcode scanners and receipt printers.',
    check: 'Try a cross-store return and a size exchange. Ask which sales can continue offline on your chosen hardware.',
    sources: {
      'Retail EPOS': 'https://www.eurostop.com/retail-software/epos-e-pos/',
      'Multi-store retail': 'https://www.eurostop.com/pos-for-multi-store-retail-chains/',
      'London office': 'https://www.eurostop.com/contact-us/london/'
    }
  }
]

export const byId = new Map(providers.map(p => [p.id, p]))
const normalise = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const index = new Map(providers.map(p => [p.id, normalise([
  p.name, p.base, p.country, countries[p.country], p.summary, p.fit, p.hardware, ...p.tags,
  ...p.features.map(f => options[f]), ...p.sectors.map(s => categories[s]),
  p.sectors.some(s => s !== 'retail') ? 'hospitality' : '',
  p.sectors.includes('retail') ? 'shops' : ''
].join(' '))]))

export function findSystems({query = '', category = 'all', country = '', filters = [], sort = 'featured'} = {}) {
  const terms = normalise(query).split(' ')
  const results = providers.filter(p =>
    (!country || country === p.country) &&
    (category === 'all' || p.sectors.includes(category)) &&
    filters.every(feature => p.features.includes(feature)) &&
    terms.every(term => {
      if (['us', 'uk', 'usa'].includes(term)) return p.country.toLowerCase() === term.slice(0,2)
      return index.get(p.id).includes(term)
    }))
  if (sort === 'name') results.sort((a,b) => a.name.localeCompare(b.name, 'en-GB'))
  if (sort === 'priced') results.sort((a,b) => Number(b.features.includes('publicPrice')) - Number(a.features.includes('publicPrice')))
  return results
}

export const limit = 3
export function parseSelection(value) {
  return [...new Set((value || '').split(',').filter(id => byId.has(id)))].slice(0, limit)
}
