// Keep the reviewed offer, its conditions and the sources together.
// A missing feature means unverified. It never means that a product lacks it.
export const checked = '2026-12-30'
export const countries = { UK: 'United Kingdom', US: 'United States', CA: 'Canada' }
export const categories = {
  all: 'All systems', retail: 'Retail', restaurant: 'Restaurants',
  cafe: 'Cafés', pub: 'Pubs & bars', takeaway: 'Takeaways'
}
export const options = {
  publicPrice: 'Published pricing', offline: 'Offline trading', stock: 'Inventory management',
  multi: 'Multi-site', loyalty: 'Customer loyalty', kitchen: 'Kitchen display',
  ordering: 'Online ordering', shifts: 'Staff and rota management', payments: 'Card payments',
  tables: 'Table service', qr: 'QR menus', kiosks: 'Kiosks', ecommerce: 'Ecommerce',
  ai: 'AI tools', import: 'AI menu import', mobile: 'Mobile POS', windows: 'Windows',
  voice: 'Voice AI', mcp: 'MCP support', recipes: 'Recipe management', devices: 'Cross-platform POS',
  reservations: 'Reservations', handheld: 'Handheld orders', wholesale: 'Wholesaler links'
}
export const quickFeatures = ['ordering','loyalty','shifts','stock','recipes','reservations','offline','voice','mcp','devices','multi','kitchen','tables']
const shortLabels = {loyalty:'Loyalty', shifts:'Staff & rotas', stock:'Inventory', recipes:'Recipes', mcp:'MCP'}
export const tagLabel = key => shortLabels[key] || options[key]

const aliases = {
  shifts: 'staff rotas scheduling shifts team management', reservations: 'bookings table booking',
  recipes: 'recipes ingredients recipe costing', devices: 'any device bring your own device iOS Android Windows',
  voice: 'AI phone assistant telephone calls', mcp: 'model context protocol', kitchen: 'KDS kitchen screens',
  stock: 'stock control', multi: 'multiple locations branches', ordering: 'online orders',
  ecommerce: 'online shop e-commerce', qr: 'QR code', tables: 'tableside ordering',
  payments: 'payment processing', kiosks: 'self service'
}

export const providers = [
  {
    id: 'yessensei', name: 'YesSensei', country: 'UK', base: 'London', promoted: true,
    sectors: ['restaurant', 'cafe', 'pub', 'takeaway', 'retail'],
    features: ['stock', 'loyalty', 'multi', 'kitchen', 'ordering', 'import', 'shifts', 'payments', 'tables', 'windows', 'kiosks', 'publicPrice', 'ai', 'qr', 'handheld', 'voice', 'mcp', 'offline', 'reservations', 'recipes', 'devices', 'mobile'],
    summary: 'An all-in-one platform for orders, payments, loyalty, inventory and staff rotas on your own devices.',
    tags: ['voice', 'shifts', 'loyalty', 'reservations', 'recipes', 'mcp'],
    fit: 'An all-in-one platform for restaurants, cafés and shops. Voice AI can answer calls, take orders and book tables. Each dish sold updates ingredient stock, and managers can check recipe costs, plan rotas and review timesheets. With Model Context Protocol (MCP), an authorised assistant such as Claude or Codex can work with menus, stock, sales and staff data.',
    keywords: 'Deliveroo Uber Eats Dojo kitchen screens Claude Codex',
    price: 'Free under £5k/month',
    terms: 'Software is free below £5,000 in monthly card turnover. From £5,000, the fee is 0.2% of card turnover rounded up to the next £10,000. That’s £20 plus VAT per full or partial £10,000. Card processing is separate.',
    hardware: 'Run the till on your own iPhone, iPad, Android phone or tablet, Windows PC or web browser. Check printer and card reader compatibility for each device.',
    offline: 'Retail tills can record sales offline and sync when the connection returns. For restaurants, the supplier’s comparison says a connection is required. Test offline orders and card payments on your own setup.',
    check: 'Ask Voice AI to book a table. Ring up a dish, redeem a loyalty reward and check the ingredient count. Then test a sale with the internet disconnected.',
    sources: {
      'YesSensei': 'https://yessensei.io/',
      'Restaurant features and handheld ordering': 'https://yessensei.io/restaurants',
      'QR menus and online ordering': 'https://yessensei.io/online-ordering',
      'Payments': 'https://yessensei.io/payments',
      'Staff shifts and scheduling': 'https://yessensei.io/shifts',
      'Retail offline sales': 'https://yessensei.io/retail',
      'Companies House': 'https://find-and-update.company-information.service.gov.uk/company/16422352',
      'Self-service kiosks': 'https://yessensei.io/kiosk',
      'UK software pricing': 'https://yessensei.io/pricing',
      'AI features': 'https://yessensei.io/ai',
      'Voice AI phone assistant': 'https://yessensei.io/voice-ai',
      'Table reservations': 'https://yessensei.io/reservations',
      'Customer loyalty': 'https://yessensei.io/loyalty',
      'Inventory management': 'https://yessensei.io/inventory',
      'Recipe costing': 'https://yessensei.io/recipes',
      'Supported devices': 'https://yessensei.io/epos',
      'Restaurant connectivity guidance': 'https://yessensei.io/compare/yessensei-vs-toast'
    }
  },
  {
    id: 'eposnow', name: 'Epos Now', country: 'UK', base: 'Norwich',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'stock', 'multi', 'kitchen', 'ordering', 'offline', 'loyalty', 'payments', 'shifts', 'mobile', 'ai', 'ecommerce', 'kiosks', 'qr', 'reservations', 'recipes', 'devices', 'windows'],
    summary: 'Track stock, take payments and manage staff across shops and hospitality venues.',
    tags: ['stock', 'multi', 'payments'],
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
      'Offline terms, sections 15.4 and 17.4': 'https://www.eposnow.com/uk/contact-us/about/terms-website/',
      'Rotas via Workforce.com': 'https://www.eposnow.com/uk/resources/workforce-com-epos-now/',
      'Self-service kiosk': 'https://www.eposnow.com/uk/kiosk/',
      'QR orders': 'https://www.eposnow.com/uk/store/software/apps/epos-now-online-ordering/',
      'Online catalogue AI': 'https://www.eposnow.com/uk/store/software/apps/website-builder/',
      'Bookings': 'https://www.eposnow.com/uk/booking/',
      'Recipe costing via Apicbase': 'https://www.eposnow.com/uk/store/software/apps/apicbase/',
      'Android, iOS and Windows': 'https://www.eposnow.com/uk/resources/epos-now-vs-lightspeed/'
    }
  },
  {
    id: 'toast', name: 'Toast', country: 'US', base: 'Boston',
    sectors: ['restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'offline', 'kitchen', 'multi', 'tables', 'handheld', 'payments', 'shifts', 'ordering', 'loyalty', 'stock', 'kiosks', 'qr', 'ai', 'reservations', 'recipes'],
    summary: 'Take orders at the table, send tickets to the kitchen and split bills during service.',
    tags: ['tables', 'kitchen', 'handheld'],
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
      'Boston headquarters': 'https://pos.toasttab.com/news/toast-new-headquarters-boston-seaport',
      'Rotas with Sling': 'https://pos.toasttab.com/uk/products/restaurant-employee-scheduling-software',
      'Online ordering': 'https://pos.toasttab.com/uk/products/online-ordering',
      'QR ordering': 'https://pos.toasttab.com/uk/products/mobile-order-and-pay',
      'Loyalty': 'https://pos.toasttab.com/uk/products/loyalty',
      'Stock and recipes via MarketMan': 'https://pos.toasttab.com/uk/partners/directory/marketman',
      'Self-service kiosk': 'https://pos.toasttab.com/uk/hardware/restaurant-kiosk',
      'Toast IQ': 'https://pos.toasttab.com/uk/products/toast-iq',
      'Toast Tables reservations': 'https://pos.toasttab.com/uk/products/reservations-and-waitlist'
    }
  },
  {
    id: 'icrtouch', name: 'ICRTouch', country: 'UK', base: 'Sandown, Isle of Wight',
    sectors: ['restaurant', 'pub', 'cafe', 'retail', 'takeaway'],
    features: ['stock', 'multi', 'offline', 'loyalty', 'kitchen', 'ordering', 'tables', 'payments', 'handheld', 'kiosks', 'shifts', 'mobile', 'qr', 'reservations', 'recipes', 'devices', 'windows'],
    summary: 'Run busy tills, split bills and send orders to the kitchen, even without internet.',
    tags: ['offline', 'tables', 'multi'],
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
      'About ICRTouch': 'https://icrtouch.com/about-us/',
      'Integrated payments': 'https://icrtouch.com/payments/',
      'ByTable QR ordering and mobile tills': 'https://icrtouch.com/sectors/hospitality/nightclubs/',
      'PocketTouch': 'https://icrtouch.com/products/pockettouch/',
      'Self-service kiosks': 'https://icrtouch.com/products/selfservice/',
      'Shift scheduling via Rotaready': 'https://icrtouch.com/integration/staff-management/',
      'TouchReservation': 'https://icrtouch.com/products/touchreservation/',
      'Recipes via Apicbase': 'https://get.apicbase.com/integrations/icrtouch/',
      'TouchPoint lite on iOS and Android': 'https://icrtouch.com/products/touchpoint-lite/',
      'Windows tablet installation': 'https://icrtouch.com/articles/case-study/moguls-alpine-bar-and-pop-up-ice-skate-decked-with-touchpoint-rentals-by-county-epos/'
    }
  },
  {
    id: 'kobas', name: 'Kobas', country: 'UK', base: 'Salford',
    sectors: ['restaurant', 'pub', 'cafe'],
    features: ['publicPrice', 'multi', 'offline', 'kitchen', 'stock', 'ordering', 'loyalty', 'reservations', 'shifts', 'payments', 'tables', 'mobile', 'qr', 'ai', 'kiosks', 'recipes'],
    summary: 'Manage table orders, reservations and team shifts across hospitality venues.',
    tags: ['reservations', 'offline', 'shifts'],
    fit: 'Restaurants and bars with several order points that want to pay by venue. The Starters plan allows unlimited devices.',
    price: 'From £99/month',
    terms: 'Starters is £99 per venue per month. Budget separately for hardware, onboarding and add-ons such as kitchen displays. Confirm VAT.',
    hardware: 'Fixed tills, iPads and phones can connect over the venue network. Deliverect offers a separate kiosk integration.',
    offline: 'Local tills keep trading over the venue network and sync when internet service returns.',
    check: 'Ask which back-office tools are in your plan. Price a complete venue with kitchen screens, stock and loyalty enabled.',
    sources: {
      'Hospitality EPOS': 'https://www.kobas.co.uk/products/hospitality-epos/',
      'Subscription pricing': 'https://www.kobas.co.uk/subscription-pricing/',
      'UK office': 'https://www.kobas.co.uk/contact/',
      'Integrated payments': 'https://help.kobas.co.uk/payments',
      'QR orders': 'https://www.kobas.co.uk/products/order-and-pay/',
      'Self-service kiosks via Deliverect': 'https://www.kobas.co.uk/integrations/deliverect/',
      'Stock ordering AI': 'https://www.kobas.co.uk/stock-management/',
      'Recipe costing': 'https://www.kobas.co.uk/products/recipe-engineering/'
    }
  },
  {
    id: 'square', name: 'Square', country: 'US', base: '',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'offline', 'stock', 'multi', 'ordering', 'loyalty', 'kitchen', 'mobile', 'ecommerce', 'payments', 'shifts', 'qr', 'kiosks', 'tables', 'ai', 'reservations', 'mcp', 'recipes'],
    summary: 'Turn a phone or tablet into a till and manage payments, stock and online sales.',
    tags: ['mobile', 'ecommerce', 'stock'],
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
      'Block company filing': 'https://www.sec.gov/Archives/edgar/data/1512673/000119312526443728/d180541d8k.htm',
      'Square Shifts': 'https://squareup.com/help/gb/en/article/7155-scheduling-with-team-management',
      'Table management': 'https://squareup.com/gb/en/point-of-sale/restaurants/features/table-management-system',
      'QR ordering': 'https://squareup.com/help/gb/en/article/7142-set-up-self-serve-ordering-and-qr-codes-with-square-online',
      'Square Kiosk': 'https://squareup.com/gb/en/point-of-sale/restaurants/kiosk-software',
      'Square AI': 'https://squareup.com/help/gb/en/article/8516-use-ask-ai-to-get-insights-about-your-business',
      'Restaurant reservations via OpenTable': 'https://squareup.com/gb/en/point-of-sale/restaurants/features/restaurant-booking-system',
      'Square MCP for developers': 'https://developer.squareup.com/docs/mcp',
      'Square Recipes on eligible plans': 'https://squareup.com/help/gb/en/article/8629-beta-track-ingredient-costs-with-square-recipes'
    }
  },
  {
    id: 'lightspeed', name: 'Lightspeed', country: 'CA', base: 'Montréal',
    sectors: ['retail', 'restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'stock', 'multi', 'ordering', 'kitchen', 'offline', 'ecommerce', 'tables', 'payments', 'ai', 'import', 'qr', 'handheld', 'loyalty', 'shifts', 'kiosks', 'reservations', 'recipes'],
    summary: 'Manage inventory across shops or run table service with a dedicated restaurant till.',
    tags: ['ecommerce', 'multi', 'tables'],
    fit: 'Retailers that need branch-level inventory, or venues that manage menus and tables. Lightspeed sells separate retail and restaurant products.',
    price: 'Retail from £75/month',
    terms: 'Retail Basic starts at £75 per month with one register. Restaurant starts at £79 per month for the first terminal. Check billing term, VAT, equipment and payment conditions.',
    hardware: 'iPad or desktop for retail. Restaurants can use iPad tills, handheld devices and kitchen displays. Check which edition supports kiosks, QR orders and integrations such as Como for loyalty and Rotaready for shifts.',
    offline: 'Restaurant K-Series supports local orders during an internet outage. Card terminals need their own connection. Retail has separate offline requirements.',
    check: 'Ask for the cost of your full device count. Try a stock transfer in Retail or a tableside order in Restaurant.',
    sources: {
      'UK retail features': 'https://www.lightspeedhq.com/uk/pos/retail/features/',
      'Retail pricing': 'https://www.lightspeedhq.com/uk/pos/retail/pricing/',
      'Restaurant pricing': 'https://www.lightspeedhq.com/uk/pos/restaurant/pricing/',
      'Restaurant offline mode': 'https://k-series-support.lightspeedhq.com/hc/en-us/articles/53028167251867-Offline-POS-functionality',
      'About Lightspeed': 'https://www.lightspeedhq.com/uk/about/',
      'Restaurant QR orders': 'https://www.lightspeedhq.com/uk/pos/restaurant/order-anywhere/',
      'Tableside handhelds': 'https://www.lightspeedhq.com/uk/pos/restaurant/tableside/',
      'Restaurant loyalty via Como': 'https://www.lightspeedhq.com/uk/integrations/como/',
      'Staff rota integration': 'https://www.lightspeedhq.com/uk/integrations/rotaready/',
      'Self-order kiosks': 'https://www.lightspeedhq.com/uk/pos/restaurant/self-order-menu/',
      'Restaurant menu AI': 'https://www.lightspeedhq.com/uk/pos/restaurant/ai/',
      'Restaurant reservations': 'https://www.lightspeedhq.com/uk/pos/restaurant/reservations/',
      'Recipe costing via Inventory': 'https://www.lightspeedhq.com/uk/pos/restaurant/inventory/'
    }
  },
  {
    id: 'shoptill', name: 'ShopTill-e', country: 'UK', base: 'Bristol',
    sectors: ['retail'],
    features: ['publicPrice', 'offline', 'stock', 'loyalty', 'multi', 'ordering', 'ecommerce', 'payments', 'ai', 'devices', 'windows'],
    summary: 'Keep shop and web orders in sync with one product catalogue and stock count.',
    tags: ['ecommerce', 'stock', 'loyalty'],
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
      'UK office': 'https://www.shoptill-e.com/contact',
      'Product descriptions for ecommerce': 'https://www.shoptill-e.com/AI-Content-Creator',
      'Supported devices': 'https://www.shoptill-e.com/epos-hardware-equipment-options'
    }
  },
  {
    id: 'tevalis', name: 'Tevalis', country: 'UK', base: 'Hessle, East Yorkshire',
    sectors: ['restaurant', 'pub', 'cafe'],
    features: ['multi', 'stock', 'offline', 'kitchen', 'ordering', 'loyalty', 'kiosks', 'payments', 'mobile', 'tables', 'handheld', 'qr', 'shifts', 'reservations', 'recipes', 'devices', 'windows'],
    summary: 'Roll out menu changes across venues and route orders to the right prep station.',
    tags: ['multi', 'kitchen', 'kiosks'],
    fit: 'Restaurant groups, hotels and high-volume venues with several ways to order and central control over menus and prices.',
    price: 'On request',
    terms: 'Request a proposal for each site with setup, software modules, support and equipment itemised.',
    hardware: 'Counter terminals, mobile tills, self-service kiosks and kitchen screens.',
    offline: 'Tills can continue trading if the internet connection fails.',
    check: 'Ask to change a central menu while keeping a single venue’s local price. Include rollout and support hours in your quote.',
    sources: {
      'Tevalis EPOS': 'https://website.tevalis.com/products/epos/',
      'Reservations via Collins and other integrations': 'https://website.tevalis.com/integrations/',
      'Product range and company details': 'https://website.tevalis.com/',
      'Request a quote': 'https://website.tevalis.com/about-us/contact/',
      'Table service': 'https://website.tevalis.com/products/mpos/',
      'QR ordering': 'https://website.tevalis.com/sectors/competitive-socialising/',
      'Rotas via Workforce.com': 'https://website.tevalis.com/news/ask-the-expert-tevalis-and-workforce-com/',
      'Kiosks and handheld ordering': 'https://website.tevalis.com/sectors/quick-service-restaurants/',
      'Recipe costing': 'https://website.tevalis.com/products/stock-management/'
    }
  },
  {
    id: 'eposdirect', name: 'EPOS Direct', country: 'UK', base: 'Loughton, Essex',
    sectors: ['retail', 'restaurant', 'cafe', 'takeaway', 'pub'],
    features: ['publicPrice', 'stock', 'kitchen', 'ordering', 'offline', 'loyalty', 'windows', 'qr', 'reservations', 'handheld', 'payments', 'ai', 'recipes', 'devices'],
    summary: 'Choose a Windows till licence or cloud software for orders and reservations.',
    tags: ['windows', 'qr', 'ordering'],
    fit: 'Retailers looking to reuse Windows equipment or hospitality operators who want to subscribe by the number of devices.',
    price: 'Cloud from £29.99/month',
    terms: 'One cloud hospitality till starts at £29.99 a month after the introductory period. The separate Windows licence is on offer at £399 once. Both exclude VAT and equipment.',
    hardware: 'Windows for the one-off licence. The cloud product also supports iPad, Android and waiter phones.',
    offline: 'The installed Windows software supports offline sales. Check the cloud plan separately.',
    check: 'Ask which edition includes each feature you need. The one-off Windows offer and the monthly cloud product have different capabilities.',
    sources: {
      'Software and prices': 'https://software.eposdirect.co.uk/pricing',
      'Windows offline mode': 'https://software.eposdirect.co.uk/epos-software-with-offline-mode',
      'Integrated payments': 'https://www.eposdirect.co.uk/epos-system-with-integrated-card-payments-uk',
      'Cloud Pro AI assistant': 'https://www.eposdirect.co.uk/ipad-android-cloud-pos',
      'Recipe costing and stock': 'https://www.eposdirect.co.uk/epos-system-with-stock-management-uk',
      'Apple, Android and Windows': 'https://www.eposdirect.co.uk/catalog/product/view/id/176/s/all-in-one-cloud-based-pos-software/'
    }
  },
  {
    id: 'zonal', name: 'Zonal', country: 'UK', base: 'Edinburgh',
    sectors: ['restaurant', 'pub'],
    features: ['multi', 'stock', 'ordering', 'kitchen', 'loyalty', 'payments', 'handheld', 'tables', 'qr', 'shifts', 'kiosks', 'mobile', 'reservations', 'voice', 'recipes'],
    summary: 'Set group pricing, menus and promotions while keeping local venue controls.',
    tags: ['multi', 'payments', 'handheld'],
    fit: 'Larger pub, hotel and restaurant groups that need head-office oversight. This profile covers Aztec, Zonal’s group product.',
    price: 'On request',
    terms: 'Zonal quotes for the size and needs of your estate. Request installation, training and ongoing support costs by venue.',
    hardware: 'Fixed tills and handhelds with integrated payments. iServe Plus can queue orders until it reconnects. Confirm whether sales can be completed offline. Kiosks use partner hardware.',
    check: 'Have a site manager override a group promotion for one venue. Check that head office can see the change in its reports.',
    sources: {
      'Aztec EPOS': 'https://www.zonal.co.uk/products/epos/',
      'Companies House': 'https://find-and-update.company-information.service.gov.uk/company/SC069596',
      'Handheld ordering': 'https://www.zonal.co.uk/products/epos/handheld-ordering/',
      'Kiosks': 'https://www.zonal.co.uk/products/online-ordering-systems/kiosks/',
      'QR ordering': 'https://www.zonal.co.uk/products/online-ordering-systems/order-and-pay/',
      'Reservations': 'https://www.zonal.co.uk/products/bookings/',
      'Voice AI via AddSalt': 'https://www.zonal.co.uk/integrations/',
      'Menu Manager recipe costing (PDF)': 'https://insights.zonal.co.uk/hubfs/2025%20Fact%20Sheets/Zonal%20-%20Menu%20Manager%20Fact%20Sheet.pdf'
    }
  },
  {
    id: 'shopmate', name: 'ShopMate', country: 'UK', base: 'Essendine, Rutland',
    sectors: ['retail'],
    features: ['publicPrice', 'stock', 'loyalty', 'wholesale', 'payments', 'multi', 'ordering', 'ecommerce', 'kiosks'],
    summary: 'Update wholesale prices and handle card payments in convenience stores and forecourts.',
    tags: ['wholesale', 'payments', 'stock'],
    fit: 'Convenience retailers who want a counter system with wholesaler links, price updates and remote sales reporting.',
    price: '£499 + £14.50/week',
    terms: 'One-lane ShopMate 360 with Pay offer. The weekly charge includes £10 service, £3.50 terminal and £1 SIM. Check VAT, card processing fees and offer availability.',
    hardware: 'One checkout lane with an integrated payment terminal. Ask about the cost of additional lanes, self-checkout and Snappy Shopper online orders.',
    check: 'Ask to import a price file from your wholesaler and review a margin change before it reaches the till.',
    sources: {
      'Multi-site management': 'https://shopmate.co.uk/our-services/back-office/',
      'Online orders via Snappy Shopper': 'https://shopmate.co.uk/our-services/snappy-shopper/',
      'Self-checkout': 'https://shopmate.co.uk/our-services/self-checkout/',
      'ShopMate 360': 'https://shopmate.co.uk/new-shopmate-360/',
      'Local Loyalty': 'https://shopmate.co.uk/local-loyalty/',
      'One-lane offer': 'https://shopmate.co.uk/shopmate360-with-shopmate-pay/',
      'Company details': 'https://shopmate.co.uk/'
    }
  },
  {
    id: 'posable', name: 'POSable', country: 'UK', base: 'Perranporth, Cornwall',
    sectors: ['retail'],
    features: ['publicPrice', 'stock', 'multi', 'loyalty', 'offline', 'windows', 'payments', 'ai', 'recipes'],
    summary: 'Take sales at stalls and pop-ups and check stock from a cloud dashboard.',
    tags: ['offline', 'stock', 'loyalty'],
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
      'About POSable': 'https://posable.co.uk/about-us/',
      'Shop Floor AI stock orders': 'https://posable.co.uk/posable-docs/how-to-use-the-posable-shop-floor-app-for-stock-and-health-safety-checks/',
      'Recipe ingredients and stock': 'https://posable.co.uk/posable-docs/can-i-manage-inventory-and-taxes-with-posable/'
    }
  },
  {
    id: 'posso', name: 'Posso', country: 'UK', base: 'Leicester',
    sectors: ['restaurant', 'cafe', 'takeaway', 'pub'],
    features: ['publicPrice', 'multi', 'kitchen', 'ordering', 'offline', 'stock', 'loyalty', 'kiosks', 'payments', 'ai', 'reservations', 'voice', 'recipes'],
    summary: 'Bring counter, kiosk and takeaway orders together with a till and kitchen printer.',
    tags: ['voice', 'kiosks', 'kitchen'],
    fit: 'Takeaways and restaurants buying their first counter setup or adding self-service and delivery to a busy kitchen.',
    price: 'From £499 + £25/month',
    terms: 'The hardware bundle starts at £499 and the monthly licence at £25, both plus VAT. Delivery marketplace integration adds £45 a month. Card charges are separate.',
    hardware: 'Touchscreen till, kitchen printer, cash drawer and receipt printer. Kiosks and kitchen displays cost extra.',
    offline: 'Local orders, cash sales and receipt printing work offline. Sales sync on reconnection.',
    check: 'Price your delivery channels and extra kitchen equipment. Ask to follow one order from a kiosk through to collection.',
    sources: {
      'Posso One': 'https://www.posso.co.uk/',
      'UK pricing': 'https://www.posso.co.uk/epos-pricing-uk',
      'About Posso': 'https://www.posso.co.uk/about',
      'Posso Pay': 'https://www.posso.co.uk/pos',
      'Phone orders via Dial4.food': 'https://www.posso.co.uk/dial4-food',
      'Bookings': 'https://www.posso.co.uk/epos-booking-system',
      'Recipe costing and stock': 'https://www.posso.co.uk/posso-contract-data-warranty'
    }
  },
  {
    id: 'blinq', name: 'Blinq POS', country: 'UK', base: 'London',
    sectors: ['restaurant', 'cafe', 'pub', 'takeaway'],
    features: ['publicPrice', 'stock', 'kitchen', 'ordering', 'payments', 'tables', 'qr', 'handheld', 'reservations', 'recipes'],
    summary: 'Run table service, takeaway and delivery from an iPad, with separate prices for each.',
    tags: ['tables', 'qr', 'kitchen'],
    fit: 'Restaurants, cafés and bars that serve customers at tables and over the counter. Staff can move items between tables and split bills. Diners can also scan a QR code to order and pay.',
    price: 'From £39/month',
    terms: 'One Device costs £39 a month. Unlimited Devices costs £69 a month. Check VAT, hardware, card fees, kitchen screens and extra sites in the quote. Blinq says prepaid subscriptions are non-refundable.',
    hardware: 'The till app requires an iPad running iPadOS 15.6 or later. Blinq also offers a mobile waiter app and a kitchen display system.',
    check: 'Sell the last special at the counter, then check whether a waiter and a diner using the QR menu can still order it. Ask what happens if the internet drops.',
    sources: {
      'Blinq POS': 'https://blinqme.com/blinq-pos/',
      'UK pricing': 'https://blinqme.com/pricing/',
      'Subscription terms': 'https://blinqme.com/terms-of-use/',
      'UK App Store': 'https://apps.apple.com/gb/app/blinq-pos/id1518041705',
      'Kitchen display': 'https://blinqme.com/blinq-kds/',
      'QR ordering and payment': 'https://blinqme.com/blinq-customer/',
      'Companies House': 'https://find-and-update.company-information.service.gov.uk/company/11788426',
      'Restaurant bookings in use': 'https://reservations.blinqme.com/reservation/the-white-hart-fdwm25fd',
      'MarketMan integration': 'https://www.marketman.com/partner/blinq',
      'Recipe costing via MarketMan': 'https://www.marketman.com/page/recipe-management-software'
    }
  },
  {
    id: 'eurostop', name: 'Eurostop', country: 'UK', base: 'Ealing, London',
    sectors: ['retail'],
    features: ['multi', 'stock', 'loyalty', 'windows', 'payments', 'mobile', 'ecommerce', 'offline'],
    summary: 'Find sizes, check stock at other branches and arrange transfers for fashion shoppers.',
    tags: ['windows', 'multi', 'loyalty'],
    fit: 'Fashion, footwear and jewellery retailers with several shops that share products and fulfil orders for each other.',
    price: 'On request',
    terms: 'Request pricing by store and till. Ask whether warehouse and online order connections carry separate fees.',
    hardware: 'Windows PCs and tablets with barcode scanners and receipt printers.',
    offline: 'Eurostop documents a schoolwear retailer taking sales offline at pop-up shops and uploading them later. Confirm this works with your setup.',
    check: 'Try a cross-store return and a size exchange. Ask which sales can continue offline on your chosen hardware.',
    sources: {
      'Retail EPOS': 'https://www.eurostop.com/retail-software/epos-e-pos/',
      'Multi-store retail': 'https://www.eurostop.com/pos-for-multi-store-retail-chains/',
      'London office': 'https://www.eurostop.com/contact-us/london/',
      'Mobile checkout': 'https://www.eurostop.com/retail-software/mobile-pos-system-mpos/',
      'Offline sales at Simmonds': 'https://www.eurostop.com/case-studies/flexible-eurostop-systems-help-simmonds-meet-busy-back-to-school-sales-with-pop-up-schoolwear-shops-2/',
      'Payments and ecommerce integrations': 'https://www.eurostop.com/third-party-integrations/'
    }
  }
]

export const byId = new Map(providers.map(p => [p.id, p]))
const normalise = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
const index = new Map(providers.map(p => [p.id, normalise([
  p.name, p.base, p.country, countries[p.country], p.summary, p.fit, p.hardware, p.keywords,
  ...p.features.flatMap(f => [options[f],aliases[f]]), ...p.sectors.map(s => categories[s]),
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
      if (['offline','qr','mcp','voice'].includes(term)) return p.features.includes(term)
      if (['us', 'uk', 'usa'].includes(term)) return p.country.toLowerCase() === term.slice(0,2)
      if (term === 'ai') return p.features.includes('ai') || (terms.includes('voice') && p.features.includes('voice'))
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
