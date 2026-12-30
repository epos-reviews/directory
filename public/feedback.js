// Pros and cons are editorial judgements based on the profile sources.
// Public accounts are separate, dated where possible and individually attributed.
const trustpilot = (label, review) => [label, 'https://uk.trustpilot.com/reviews/' + review]
export const feedback = {
  yessensei: {
    pro: 'Table, counter, Deliveroo and Uber Eats orders can go to the same kitchen screen without staff retyping them.',
    con: 'The calculator rounds up to the next £10,000 of card sales. At £12,000 a month, software costs £40 plus VAT.',
    report: 'A café owner valued the help setting up the till and printers. A retailer liked the automation for a catalogue of over 2,000 items. Both reports were positive, but two reviews are too few to establish a pattern.',
    sources: [trustpilot('Café owner · Oct 2026','6ac98307b0feec50b0e83a3b'), trustpilot('Retailer · Oct 2026','6adcd0010e9ce708bc526000')]
  },
  eposnow: {
    pro: 'Choose between using your own mobile device and a counter bundle with dedicated equipment.',
    con: 'The countertop deal requires both an upfront payment and a 12-month subscription. Processing fees add to the total.',
    report: 'One UK buyer credited patient guidance with a timely setup. Another struggled to get delivery updates and found the first training session disappointing, but praised a later session.',
    sources: [trustpilot('Setup · Dec 2026','6b33aead68d4893b1113a384'),trustpilot('Delivery and training · Dec 2026','6b33b0b32d58ce3165e502bd')]
  },
  toast: {
    pro: 'Essentials brings handheld ordering and kitchen displays together for table service.',
    con: 'Starter charges extra for those tools. Hardware and implementation also add to the headline monthly price.',
    report: 'One UK reviewer praised the help with hardware and software during setup. A café reported switching back after a VAT feature was delayed in 2025. Toast said it escalated the case. Check the current VAT workflow in a demo.',
    sources: [trustpilot('Setup · Mar 2026','69b00e0c46dabac0eaab8214'), trustpilot('Café · Nov 2026','6b04e7f41ffddd8c532e8372')]
  },
  icrtouch: {
    pro: 'TouchPoint can keep taking orders without internet, with local partners available for installation.',
    con: 'Costs and service hours depend on the dealer. Central reporting and integrations need a separate quote.',
    report: 'A UK operator valued trading through internet outages. Another praised the local dealer’s response but found the back-office and accounting connections expensive. These are older reports about individual setups.',
    sources: [trustpilot('Offline sales · Jan 2023','63bd80384d0773066a339762'), trustpilot('Dealer and fees · Jun 2022','62ac9c79266eedb3c15c3b3a')]
  },
  kobas: {
    pro: 'Per-venue pricing with unlimited order points suits busy sites with lots of handhelds.',
    con: 'Kitchen displays and other modules can add to the entry price. Hardware and onboarding are separate.',
    report: 'One UK customer appreciated support working directly with their card provider. An employee found multi-day leave requests difficult to correct. That concern relates to scheduling, a separate part of the product.',
    sources: [trustpilot('Payments · May 2026','6a0343aa856bfd9afd4fae8c'), trustpilot('Staff scheduling · Feb 2024','65c7ae67c595db08970891d7')]
  },
  square: {
    pro: 'Start with your own compatible phone and no monthly charge for the core till software.',
    con: 'Card fees scale with turnover. Phone-based Tap to Pay cannot take offline payments.',
    report: 'An outdoor event seller found setup and checkout straightforward. Another seller said some cards failed on their iPhone but worked on a separate reader. Square offered troubleshooting steps. The cause remains unclear.',
    sources: [trustpilot('Event seller · Jun 2026','6a346e9da5cb07d3d23aafc6'), trustpilot('Phone payments · Aug 2026','6a78abe1d1cf3aaa6e94f364')]
  },
  lightspeed: {
    pro: 'Retail supports multi-store inventory and online sales. Restaurant offers separate tools for table service.',
    con: 'The two products use different plans and offline workflows. Check the exact edition and terminal count.',
    report: 'Alma Cafe valued the back-office reports across five cafés. A sports club reported waiting for help with membership discounts. Neither account identifies the precise software edition.',
    sources: [trustpilot('Alma Cafe · Aug 2026','6a8fefa4551f685b46956e65'),trustpilot('Sports club · Sep 2026','6aaa9139828faffdbd5ab5a5')]
  },
  shoptill: {
    pro: 'A combined plan can keep web orders and in-store sales on the same stock count.',
    con: 'The free Go plan requires Dojo and omits stock management. Budget for a paid plan if you track inventory.',
    report: 'A shop owner found stock updates across the shop and website useful and staff training straightforward. The same reviewer wanted more detailed sell-through reports, seasonal comparisons and export options.',
    sources: [['Capterra · Zoe F. · Dec 2025','https://www.capterra.com/p/231685/ShopTill-e/reviews/']]
  },
  tevalis: {
    pro: 'Central menu updates and several order channels suit groups running busy venues.',
    con: 'A custom rollout makes the cost of hardware, support and integrations hard to compare before a quote.',
    report: 'A UK reviewer praised integrations as their business grew. A customer with five systems felt support declined after onboarding. Tevalis offered to escalate that issue.',
    sources: [trustpilot('Integrations · Mar 2025','67c713223ed14d96ea74d652'),trustpilot('Support · Jul 2024','66a8ecf8bc3445c206369496')]
  },
  eposdirect: {
    pro: 'The Windows edition offers a one-off software purchase for shops with suitable existing equipment.',
    con: 'Cloud hospitality features come under a different subscription. A Windows licence does not cover both products.',
    report: 'A restaurant owner praised a quick support fix before reopening. Another buyer criticised till quality and service. These older comments concern the supplier and do not identify a current software edition.',
    sources: [['Yell · London branch · 2020–21','https://www.yell.com/biz/epos-direct-london-8241507/']]
  },
  zonal: {
    pro: 'Aztec lets head office set promotions centrally while individual venues retain local controls.',
    con: 'Group pricing requires a tailored proposal. Check the setup and training included for each integration.',
    report: 'One UK customer liked the initial installation and on-site training but wanted more help connecting Aztec and found loyalty sign-up awkward. Both observations come from the same review.',
    sources: [trustpilot('Installation and loyalty · Jul 2026','6a6097416cfadd56c26c85cc')]
  },
  shopmate: {
    pro: 'Wholesaler price updates and integrated payments suit convenience shops with frequent product changes.',
    con: 'The advertised package covers one lane. Weekly service, terminal and SIM charges continue after purchase.',
    report: 'A ShopMate 360 user found hotkeys and promotions easy to set up. An earlier customer wanted more training. The 2020 comment predates the current 360 offer.',
    sources: [trustpilot('ShopMate 360 · Sep 2026','6abad05644a3f74485235e87'),trustpilot('Training · Jun 2020','5ee38d0d7dd7530828bf353e')]
  },
  posable: {
    pro: 'The entry plan covers up to five tills and can record cash sales when reception drops.',
    con: 'Cash sales work offline. Some card setups need the till online, while a myPOS terminal can use its own mobile signal.',
    report: 'One owner described continuing to trade during an internet interruption. This is a single account and does not establish which payment methods work offline.',
    sources: [['Slashdot · Simon W. · Apr 2026','https://slashdot.org/software/p/POSable/']]
  },
  posso: {
    pro: 'A clearly priced hardware bundle includes the till, kitchen printer, receipt printer and cash drawer.',
    con: 'The software fee continues after purchase. Marketplace orders and kiosk equipment cost extra.',
    report: 'A Milksha franchisee reported shorter queues and fewer order errors after introducing kiosks alongside the till. Posso selected this testimonial. We found too little independent feedback to judge how typical that result is.',
    supplier: true,
    sources: [['Posso · Milksha testimonial · undated','https://www.posso.co.uk/']]
  },
  blinq: {
    pro: 'A café can charge different prices for the same dish at a table, at the counter and for delivery.',
    con: 'A second order-taking device moves the monthly plan from £39 to £69, even if you only need it at weekends.',
    report: 'Café Gandolfi praised the sales reports and help with installation. Another restaurant reported minor problems on its first day using Blinq and said the support team resolved them that evening.',
    sources: [trustpilot('Café Gandolfi · Oct 2025','6900d545086061366086745f'), trustpilot('Restaurant setup · Oct 2025','68dd82891b05bd05a4d57d3f')]
  },
  eurostop: {
    pro: 'Staff can locate a size in another branch and arrange fulfilment from a store with stock.',
    con: 'There is no public package price. Confirm the cost of warehouse connections and offline support for your setup.',
    report: 'Sandersons’ ecommerce manager described quicker online order handling and helpful support. Eurostop published this case study. It covers one retailer’s wider fulfilment setup, including other Eurostop tools.',
    supplier: true,
    sources: [['Eurostop · Sandersons case study · Nov 2024','https://www.eurostop.com/case-studies/eurostop-drives-efficiency-and-growth-for-sandersons-department-store/']]
  }
}
