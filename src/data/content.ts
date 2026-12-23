// Copy shared by the About, report and Questions pages. It must say the same as the home page (src/home/home.html).

export const benefits = [
  { icon: 'file', title: 'Read an example first', text: 'You can read a full example report before you order, so you know exactly what you get for £29.99.' },
  { icon: 'search', title: 'Every point is labelled', text: 'Each point says if it is checked in a public record, an estimate from published averages, or a question only you or your bill can answer.' },
  { icon: 'users', title: 'No sales calls from us', text: 'We keep in touch by email. A broker or specialist only contacts you if you ask us to introduce you.' },
  { icon: 'pound', title: 'Full refund within 30 days', text: "If you don't agree that your report shows you real ways to cut your costs, tell us within 30 days and we refund you in full." },
  { icon: 'check', title: 'No obligation', text: 'You never have to act on anything in your report, or on anything a broker or specialist suggests.' },
  { icon: 'badge', title: 'Open about payment', text: "Our share comes out of the broker's commission. The broker must tell you their commission before you agree a contract." },
];

/** The five checks, in the same order and words as the home page. */
export const checks = [
  { icon: 'pound', title: 'The wrong VAT rate on energy', text: 'Business energy is charged 20% VAT. Some premises qualify for a lower rate, for example where people live, such as a care home. If yours qualifies and you pay 20%, you overpay on every bill.' },
  { icon: 'file', title: 'A default price you never agreed to', text: 'If you moved in without signing a contract, or a fixed deal ended and nothing new was agreed, you may pay a default price. Ofgem, the energy regulator, says these prices are usually higher.' },
  { icon: 'water', title: 'Water bills based on estimates', text: 'A water bill based on an estimate can be wrong for months, in either direction. The report asks if your bills use real meter readings.' },
  { icon: 'bin', title: "Waste collections that don't fit your business", text: 'If your bin sizes and collections no longer match the waste you produce, you pay for collections you do not need. The report also shows the recycling rules that apply to you.' },
  { icon: 'phone', title: 'A card machine on a closing phone line', text: 'The old phone network closes by 31 January 2027. Card machines, alarms and lift phones still on an old line may stop working. The report asks what is plugged into yours.' },
];

export const reportAlso = [
  'What the energy rating of your premises means for your bills, and the improvements it recommends.',
  'How much premises like yours usually spend in a year, with the calculation.',
  'The rules and deadlines for waste, water and phone lines that apply to your business, and what happens if you do nothing.',
  'One list of questions to ask your energy, water, waste and phone suppliers.',
];

export const extras = [
  { title: 'Contract Check', price: '£19.99', text: 'We read up to five of your energy, water, waste or phone contracts or bills. We point out terms worth questioning, such as automatic renewals, price rises you cannot leave, exit fees and new charges.' },
  { title: 'Specialist help', price: '£29.99', text: 'At least 30 minutes with a broker or industry specialist, who reads your bills before you speak. For example, they can help you claim back VAT you were overcharged, or settle a dispute with a supplier.' },
];

/** The same questions and answers as on the home page. */
export const faqs = [
  { q: "What can't the report tell me?", a: "Without your bill it can't confirm your contract, your prices or your exact saving. If you send us a bill later, we will replace the estimates with your real costs." },
  { q: 'Who is it for?', a: 'Owners and managers of UK businesses that pay their own utility bills, whether they own or rent their premises. It is most useful if nobody in your business checks the utility bills regularly. It is not for homes.' },
  { q: 'Will a broker or specialist contact me?', a: "Only if you ask for Specialist help. We never pass your details on otherwise, and we don't make sales calls ourselves." },
  { q: 'Are there any extras?', a: 'When you order you can add a Contract Check (£19.99), where we read up to five of your contracts or bills for automatic renewals, price rises you cannot leave, exit terms and new charges, and Specialist help (£29.99), which gives you at least 30 minutes with a broker or industry specialist, who reads your bills first. Both are optional.' },
  { q: 'What happens to my bills?', a: "We use them for your report and, if you chose it, the Contract Check. If a broker or adviser could help your business, we'll ask you first and only share them if you agree. We delete them 30 days after you upload them." },
  { q: 'How long does it take?', a: 'Order before noon on a working day and your report arrives at 3pm that day. Order later and it arrives at 3pm the next working day. We send reports on working days only, not at weekends or on bank holidays.' },
  { q: "What if I'm not happy with it?", a: "If you don't agree that your report shows you real ways to cut your costs, tell us within 30 days and we'll refund you in full, including any extras. No questions asked. Just reply to your report email." },
  { q: "What if you can't find my premises?", a: "We check the public records while you enter your details, before you pay. If the records don't cover your premises, we check by hand and may ask you a question. If we still can't make a useful report, we refund you in full." },
  { q: 'Is this advice?', a: "No. It's general information from public records, not financial, legal or tax advice. Before you act on a point, check it with your supplier or an adviser, or ask us to connect you with a specialist." },
  { q: "Why don't you name the brokers?", a: "Because we choose the broker for each business. We work with three brokers, each with different staff and experience. We match you by your type of business, the size of your contract, how quickly each broker has answered our clients, and what our other clients have said about them. Before we pass anything on, we tell you the broker's name. We only share your details if you agree." },
  { q: 'How do you make money?', a: "You pay £29.99 for the report. If you agree a contract through one of our brokers, the supplier pays the broker a commission. Our share comes out of the broker's commission. You do not pay a penny more because we introduced you. The broker must tell you their commission before you agree the contract." },
];
