// story.mjs: the deal room. Every word, person, paper and figure is invented: there is no such company, no such fund and no offer. It is not legal or financial advice.
const send = p => 'https://send.sgit.ai' + p
const DECK = `# Tidewater Buoys

We make buoys that measure the water in a harbour, every ten minutes.

- The problem: harbours learn about bad water days later, from a laboratory
- What we have: 38 buoys in 6 harbours
- What we want to do next: 40 harbours in two years
`
const NUMBERS = `quarter,income,costs,harbours
Q1,£40000,£95000,2
Q2,£55000,£98000,3
Q3,£75000,£104000,4
Q4,£110000,£113000,6
Year,£280000,£410000,6
`
const PRICE = `# What we have in mind

- We look for £2,000,000
- We think of £8,000,000 for the company before that
- We would like a decision by the end of March
`
const ACCOUNTS = `month,at the bank at the end of it
January,£610000
February,£588000
March,£571000
April,£549000
May,£537000
June,£522000
`
const CONTRACTS = `# The six harbours, by name (invented)

1. Port Ellery, until 2028
2. Sandhaven, until 2027. They may leave if the company changes hands
3. Westmole, until 2028
4. Cobb Point, until 2029
5. Little Mersea Quay, until 2027
6. Harrow Sound, until 2030
`
const DRAWING = `# How the sensor stays clean (secret)

A small brush turns once before each measurement. The angle and the order of the three steps are what nobody else has. We have not asked for a patent yet.
`
const STAFF = `name,pay,note
(nine people),(nine salaries),(one of them is on sick leave)
`
const TERMS = `TERM SHEET, version 3

Tidewater Buoys and Oxbow Wren Capital

1. Oxbow Wren Capital invests £2,000,000
2. The company is worth £8,000,000 before the investment
3. So the investor holds 20% after it
4. Shares for staff: 10% of the company after the investment
5. The founders hold 70% after it
6. One seat on the board for the investor
7. Each side pays its own lawyers

This is an invented example, and binds nobody.
`
const BANK = `To: Oxbow Wren Capital
From: Lena, Tidewater Buoys

Please send the £2,000,000 to our account at the Harbour Bank.
It ends in 4471.
`
export const STORY = {
  id: 'deal-room', look: 'ink', dark: '#101A33', end: 'That was one deal, from the first card to the money. Below are all the papers in it, to try the same with SGit Send.',
  people: {
    lena: { name: 'Lena', role: 'Founder of Tidewater Buoys', colour: '#5CD6C4', hair: '#B5651D', skin: '#F0C9A8', long: true },
    otis: { name: 'Otis', role: 'Partner at Oxbow Wren Capital', colour: '#A9C4FF', hair: '#2A1A12', skin: '#7A4E33' },
    mira: { name: 'Mira', role: 'Looks at it for another fund', colour: '#F6C667', hair: '#1C1416', skin: '#C98F68', long: true },
    sam: { name: 'Sam', role: 'Lawyer of the investor', colour: '#E8A0B8', hair: '#8D979F', skin: '#E9B994' },
    priya: { name: 'Priya', role: 'Lawyer of the company', colour: '#58B87A', hair: '#15110F', skin: '#A9744F', long: true },
    tomas: { name: 'Tomás', role: 'Engineer, checks the technology for the investor', colour: '#FFB08A', hair: '#5B3A24', skin: '#E3B48F' },
    mail: { name: 'The mail service', role: 'Carries the picture', kind: 'road', short: 'Mail', sees: 'It also sees who sent it to whom, when, and how large it is. In a deal, that can be news already.' },
    friend: { name: 'A friend of a friend', role: 'Got the deck forwarded', colour: '#B8A58C', hair: '#A3552A', skin: '#F0C9A8', nokey: true, short: 'A friend' },
  },
  papers: [{ name: 'deck.md', what: 'the story of the company, for everybody', data: DECK }, { name: 'numbers.csv', what: 'one year, by quarter', data: NUMBERS }, { name: 'price.md', what: 'what the founder has in mind', data: PRICE }, { name: 'accounts.csv', what: 'the bank account', data: ACCOUNTS }, { name: 'contracts.md', what: 'the customers, by name', data: CONTRACTS }, { name: 'sensor.md', what: 'how it works', data: DRAWING }, { name: 'term-sheet.txt', what: 'version 3', data: TERMS }, { name: 'bank-details.txt', what: 'where the money goes', data: BANK }],
  scenes: [
    { name: 'Who is it?', title: 'Is this really the investor?', cast: ['lena', 'otis'], situation: 'You are Lena. You make buoys, and you look for money. Otis from Oxbow Wren Capital would like to see your papers. Two cards arrive with his name.',
      play: [{ kind: 'cards', icon: 'call', head: 'Two cards say "Otis"', text: 'You met Otis at a fair, and you have the number of his office from there. You call it, and he reads the number of his key to you.', who: 'otis', fake: 'false-otis', swap: false, where: 'On the phone, Otis reads', says: ['Came with the mail after the fair.', '"This is Otis, from my private address. My other mail does not work today."'], right: 'The same number that he read to you. From now on, what you lock for Otis is for Otis.', wrong: 'Somebody who is not Otis just opened it.', letter: 'Our customers, and what we earn.' }],
      flow: { name: 'By the name in the mail', nodes: ['otis', 'mail', 'lena'], today: [{ from: 'otis', to: 'lena', what: 'paper', says: 'A mail with the name Otis. The address is one letter different. Lena does not see it.' }, { from: 'lena', to: 'mail', what: 'paper', reads: ['mail'], says: 'The papers go out, to whoever wrote that mail.' }], ours: [{ from: 'otis', to: 'lena', what: 'key', says: 'A card with his public key. It is not secret.' }, { from: 'otis', to: 'lena', what: 'call', says: 'On a call, he reads its number. Lena compares it, once.' }, { from: 'lena', to: 'otis', what: 'picture', reads: ['otis'], says: 'From now on, only the real Otis opens what is for him.' }] },
      ways: { ask: ['Is it really him?', 'How often?'], rows: [['The name in the mail', ['b', 'a name and a logo are easy to copy'], ['b', 'at every mail']], ['An account in a data room', ['p', 'whoever has the password'], ['p', 'at every login']], ['A picture with a key, and a call', ['g', 'a false card has another number'], ['g', 'compare once, and the page remembers']]] },
      learn: 'You compared a number once, on a number that you had already. All that follows stands on it.', limit: 'it says that it is his key. It does not say that he is a good investor.', send: { links: [['your key as a picture', send('/keys/')], ['contacts, and one number to compare', send('/contacts/')]] } },
    { name: 'The deck', title: 'One picture for everybody, and the numbers for two', cast: ['lena', 'otis', 'mira', 'friend'], situation: 'A deck is made to be passed on. The numbers are not. You talk to Otis and to Mira, and only Otis has asked for the price.',
      play: [{ kind: 'pack', head: 'What is open, and what is locked?', text: 'Look at each paper, and choose.', title: 'Tidewater Buoys', by: 'Lena, Tidewater Buoys', who: 'lena', message: 'Clean harbours start with knowing. Pass this on if you like: what is private in it is locked.', everybody: true, folk: ['friend', 'mira', 'otis', 'mail'], goal: ['friend', 'mira', 'otis'],
        items: [{ name: 'deck.md', data: DECK, what: 'The story. You want everybody to read it.', want: ['*'], why: { '*': 'the story may be read by everybody. That is what a deck is for.' } }, { name: 'numbers.csv', data: NUMBERS, what: 'One year of income and costs, for the two who signed that they keep it to themselves.', want: ['otis', 'mira'], why: { '*': 'your costs would be in every inbox that the deck reaches.' } }, { name: 'price.md', data: PRICE, what: 'What you have in mind. Only Otis asked.', want: ['otis'], why: { mira: 'Mira has not asked. If she knows your price, you have told your second bidder the first number.', '*': 'nobody shows the price to the whole world before the first talk.' } }], right: 'One file. Everybody gets the story, two get the numbers, and one gets the price.', hand: 'It is forwarded, as decks are. Open it as each of them.' }],
      flow: { name: 'As a PDF', nodes: ['lena', 'otis', 'friend'], today: [{ from: 'lena', to: 'otis', what: 'paper', reads: ['otis'], says: 'The deck goes out as a PDF, with the numbers on page 9.' }, { from: 'otis', to: 'friend', what: 'paper', reads: ['otis', 'friend'], says: 'He forwards it to somebody "who knows about harbours". Page 9 goes along.' }], ours: [{ from: 'lena', to: 'otis', what: 'picture', reads: ['otis'], says: 'One picture. Otis opens the story, the numbers and the price.' }, { from: 'otis', to: 'friend', what: 'picture', says: 'He forwards it. The friend reads the story, and sees that there is more, for somebody else.' }] },
      ways: { ask: ['What if it is forwarded?', 'Different people, different pages?', 'What they need'], rows: [['A PDF by mail', ['b', 'everything goes along'], ['b', 'make one file for each'], ['g', 'nothing']], ['A link that asks for your e-mail', ['p', 'you may see that it was opened'], ['p', 'one link for each'], ['p', 'give their address, and be counted']], ['A picture with locked parts', ['g', 'the open part goes along, the rest stays shut'], ['g', 'yes, in one file'], ['p', 'a browser, and a key for the locked part']]] },
      learn: 'You did not have to choose between a deck that travels and numbers that stay. It is one file.', limit: 'Otis can still take a photo of his screen. A lock keeps strangers out, and not the person who was let in.', send: { trial: 'an open front with locked parts is an experiment of ours, not in the product.', links: [['a picture for everybody', send('/use-cases/send-something-to-read/')], ['a file for one person', send('/use-cases/file-for-one-person/')]] } },
    { name: 'The data room', title: 'Who needs what, and what stays at home', cast: ['lena', 'otis', 'sam', 'tomas'], situation: 'Otis wants to go on. Now three people look at your company: he at the money, his lawyer Sam at the contracts, and Tomás at the technology. Each asks for "everything, please".',
      play: [{ kind: 'pack', head: 'Give each paper to who needs it', text: 'Nobody needs everything. A paper that you give to nobody stays with you.', title: 'Papers for the check', by: 'Lena, Tidewater Buoys', who: 'lena', message: 'One picture for the three of you. You each open your part.', folk: ['otis', 'sam', 'tomas', 'mail'], goal: ['otis', 'sam', 'tomas'],
        items: [{ name: 'accounts.csv', data: ACCOUNTS, what: 'What is at the bank. A question about money.', want: ['otis'], why: { sam: 'Sam looks at the contracts.', tomas: 'Tomás looks at the technology.' } }, { name: 'contracts.md', data: CONTRACTS, what: 'The customers by name, and how each contract ends. A question about law.', want: ['sam'], why: { otis: 'a fund can own a competitor of yours too. The names go to the lawyer, who tells him what matters.', tomas: 'Tomás does not need the names of your customers.' } }, { name: 'sensor.md', data: DRAWING, what: 'What nobody else has. No patent yet.', want: ['tomas'], why: { otis: 'the fewer people know it, the better, as long as there is no patent.', sam: 'the fewer people know it, the better, as long as there is no patent.' } }, { name: 'staff.csv', data: STAFF, what: 'Nine people, what they earn, and who is ill.', want: [], why: { otis: 'not with names, and not now. Your team did not agree to it.', sam: 'he can check the contracts of staff without names. Who is ill is nobody\'s business.', tomas: 'this has nothing to do with sensors.' } }], right: 'Three questions, three answers. The list of your people did not leave the house.', hand: 'One file for the three of them. Open it as each.' }],
      flow: { name: 'In a shared folder', nodes: ['lena', 'otis', 'sam', 'tomas'], today: [{ from: 'lena', to: 'otis', what: 'paper', reads: ['otis', 'sam', 'tomas'], says: 'One folder, one link, "everything". All three read all of it.' }, { from: 'otis', to: 'tomas', what: 'paper', reads: ['otis', 'sam', 'tomas'], says: 'The deal may not happen. The link still works, if nobody thinks of it.' }], ours: [{ from: 'lena', to: 'otis', what: 'picture', reads: ['otis'], says: 'Otis opens the account.' }, { from: 'otis', to: 'sam', what: 'picture', reads: ['sam'], says: 'Sam opens the contracts, from the same file.' }, { from: 'sam', to: 'tomas', what: 'picture', reads: ['tomas'], says: 'Tomás opens the sensor. Nobody had to be told "please do not look at the others".' }] },
      ways: { ask: ['Each one gets only their part?', 'Do you see who opened what?', 'Can you close it later?'], rows: [['A shared folder', ['p', 'if somebody sets the rights with care'], ['p', 'sometimes'], ['g', 'yes, for the future']], ['A data room service', ['g', 'yes, that is what it is for'], ['g', 'yes, in detail'], ['g', 'yes']], ['Mails with attachments', ['p', 'if nothing is mixed up'], ['b', 'no'], ['b', 'no']], ['A picture with parts', ['g', 'yes, by their keys'], ['b', 'no'], ['b', 'no, a file that was sent is gone']]], better: 'For a large deal with hundreds of papers, a data room service is the better tool: it has a log, and it can be closed. A picture is for the first weeks, and for a few papers between a few people.' },
      learn: 'Most of the safety was in the choosing, and not in the lock. The best protected paper is the one that you did not send.', limit: 'there is no list of who opened what, and you can not take a file back.', send: { trial: 'several parts for several people are an experiment of ours, not in the product.', links: [['several files for one person', send('/use-cases/several-files/')], ['a vault, for papers that change', send('/vaults/')]] } },
    { name: 'The term sheet', title: 'Which version 3 is version 3?', cast: ['lena', 'otis', 'priya'], situation: 'Otis has sent the term sheet. By the evening there are two in your inbox. Both say "version 3", and both say that they are from him.',
      play: [{ kind: 'check', head: 'Find the difference', text: 'Read both, and check who signed. You compared the number of his key in the first scene.', who: 'otis', fake: 'false-otis', number: 'Your contact Otis: the number of his signature', name: 'term-sheet.txt', doc: TERMS, title: 'Term sheet, version 3', message: 'Tidewater Buoys and Oxbow Wren Capital', yes: 'This is from Otis', no: 'This is not what he signed', cards: [{ make: 'good', from_: 'At 16:02', says: '"Version 3, as we said on the phone."', right: 'Right. It is whole, and it is his key.', wrong: 'Check again: it is whole, and the number is his.' }, { make: 'changed', from: '4. Shares for staff: 10% of the company after the investment\n5. The founders hold 70% after it', to: '4. Shares for staff: 15% of the company after the investment\n5. The founders hold 65% after it', from_: 'At 18:40', says: '"Small correction, same version. Please sign tonight."', right: 'Right. Two numbers are not the ones that he signed.', wrong: 'Look at lines 4 and 5, and at the check.' }], right: 'The difference is 5% of your company, in two lines that look like staff planning. You did not have to find it by reading.' }],
      flow: { name: 'As a Word file', nodes: ['otis', 'mail', 'lena', 'priya'], today: [{ from: 'otis', to: 'lena', what: 'paper', reads: ['mail', 'lena'], says: 'Version 3 arrives as a document that anybody can change.' }, { from: 'lena', to: 'priya', what: 'paper', reads: ['mail', 'lena', 'priya'], says: 'Priya gets "v3 final" and "v3 final 2". Somebody compares them line by line, at night.' }], ours: [{ from: 'otis', to: 'lena', what: 'stamp', reads: ['mail', 'lena'], says: 'Otis signs the text. Everybody on this road can read this one: it is signed, and not locked.' }, { from: 'lena', to: 'priya', what: 'stamp', reads: ['mail', 'lena', 'priya'], says: 'Priya checks it in a second. A changed line shows, whoever changed it.' }] },
      ways: { ask: ['Do you see that a line was changed?', 'Do you know who sent it?'], rows: [['A document by mail', ['p', 'if you compare the two'], ['p', 'the address, if you look closely']], ['A document with tracked changes', ['p', 'the changes that somebody did not hide'], ['p', 'the name in the program, which anybody can type']], ['An e-signature service', ['g', 'yes, once it is there to be signed'], ['g', 'yes, the service keeps a record']], ['A picture that is signed', ['g', 'at once, in every line'], ['g', 'the key that you compared']]] },
      learn: 'A version number is a word. What was signed is a fact, and it can be checked in a second.', limit: 'this one was signed and not locked, so the road could read it. A real one should be both.', send: { trial: 'a signed document for several people is an experiment on our newsroom site.', links: [['a letter, signed and locked for one person', send('/learn/what-a-letter-proves/')], ['sign a document, a try', 'https://newsroom.sgit.ai/demos/sign-a-document/index.html']] } },
    { name: 'Four times yes', title: 'Everybody agrees to the same words', cast: ['otis', 'lena', 'priya', 'sam'], situation: 'It is late, and all four are ready. The lawyers go first, and then the founder. Everybody has to say yes to the same page.',
      play: [{ kind: 'chain', head: 'Collect the yeses', text: 'Otis wrote it, and has signed. Now the others.', who: 'otis', doc: { name: 'term-sheet.txt', data: TERMS }, title: 'Term sheet, version 3', message: 'Tidewater Buoys and Oxbow Wren Capital', steps: [{ who: 'sam', says: 'Read for the investor. Fine.' }, { who: 'priya', says: 'Read for the company. Point 4 is what we agreed.' }, { who: 'lena', says: 'Yes.' }], right: 'Four keys, one page.', tamper: { title: 'The next morning', says: 'Somebody has a copy where the staff shares are 15%, "with all four signatures on it".', press: 'Look at that copy', from: '10% of the company', to: '15% of the company', after: 'All four signatures are there, and they are for another page. Each side can show the true one, without asking the other.' } }],
      flow: { name: 'By mail, "agreed"', nodes: ['otis', 'sam', 'priya', 'lena'], today: [{ from: 'otis', to: 'sam', what: 'paper', reads: ['sam'], says: '"Fine for me", writes Sam, under a mail with two attachments.' }, { from: 'sam', to: 'priya', what: 'paper', reads: ['priya'], says: 'Priya answers an older mail of the same thread.' }, { from: 'priya', to: 'lena', what: 'paper', reads: ['lena'], says: 'Lena writes "agreed" from her phone. To what, exactly?' }], ours: [{ from: 'otis', to: 'sam', what: 'stamp', reads: ['sam'], says: 'Each signature is for the page, and for the signatures before it.' }, { from: 'sam', to: 'priya', what: 'stamp', reads: ['priya'], says: 'The file grows by one yes at a time.' }, { from: 'priya', to: 'lena', what: 'stamp', reads: ['lena'], says: 'At the end each of them has the same file, with the whole history in it.' }] },
      ways: { ask: ['Yes to exactly what?', 'Does it count before a court?', 'Who keeps the proof?'], rows: [['"Agreed" in a mail', ['b', 'the thread decides'], ['p', 'can be argued about'], ['p', 'everybody has another thread']], ['An e-signature service', ['g', 'yes'], ['g', 'made for it'], ['p', 'the service, and you if you save it']], ['A picture with signatures', ['g', 'to the letter'], ['b', 'we do not say so'], ['g', 'each of you, in the file']]], better: 'For the contract itself, use an e-signature service or a pen, as your lawyers say. A picture is for all the yeses before that.' },
      learn: 'Nobody has to remember what was agreed, and nobody has to be trusted to keep it.', limit: 'this is not a legal signature, and we do not claim that it is.', send: { trial: 'approvals are an experiment on our newsroom site, not in the product.', links: [['try it with your own file', 'https://newsroom.sgit.ai/demos/picture-parcel/index.html']] } },
    { name: 'The money', title: 'The bank account has changed. Has it?', cast: ['otis', 'lena', 'mail'], situation: 'Now you are Otis. £2,000,000 go out today. In the morning Lena sent the bank details. At noon a second message says that the account has changed.',
      play: [{ kind: 'check', head: 'Two messages from Lena', text: 'Read both, and check who signed.', who: 'lena', fake: 'false-lena', number: 'Your contact Lena: the number of her signature', name: 'bank-details.txt', doc: BANK, title: 'Our bank details', message: 'Tidewater Buoys', yes: 'This is from Lena', no: 'This is not from Lena', cards: [{ make: 'good', from_: 'At 09:15', says: '"Here are our bank details."', right: 'Right. Whole, and her key.', wrong: 'Check again: whole, and the number is hers.' }, { make: 'stranger', from_: 'At 12:03', says: '"Please use the new account, the old one is being checked by the bank. It is urgent."', text: BANK.replace('at the Harbour Bank.\nIt ends in 4471.', 'at the North Quay Bank.\nIt ends in 9903.\n\nThe old account is closed. Please hurry.'), right: 'Right. It is signed, and with a key that you have never seen.', wrong: 'It is whole. But compare the number of the key with the one of Lena.' }], right: 'The false one was well written, and it was signed too. Only not by her.' },
        { kind: 'choose', head: 'And now?', text: 'You know that one of them is false. What do you do?', options: [{ name: 'Pay to the account in the first message', good: 'depends', says: 'It is her key, and it is whole. For this amount, call her as well.' }, { name: 'Answer the second message, and ask', good: false, says: 'Then you ask the thief. Who writes from a false address also answers from it.' }, { name: 'Call Lena, on the number you had before', good: true, says: 'Always, before money moves. And tell her that somebody uses her name.' }], after: 'A signature tells you which message is hers. A call tells you that she still has her key.' }],
      flow: { name: 'By mail', nodes: ['lena', 'mail', 'otis'], today: [{ from: 'lena', to: 'mail', what: 'paper', reads: ['mail'], says: 'The bank details go by mail. Somebody who sits in one of the mailboxes reads along, and waits for the day.' }, { from: 'mail', to: 'otis', what: 'paper', reads: ['mail', 'otis'], says: 'A second mail, in the same thread and the same tone. The money goes to the wrong account.' }], ours: [{ from: 'lena', to: 'mail', what: 'stamp', reads: ['mail'], says: 'Lena signs the details with the key that Otis compared in the first week.' }, { from: 'mail', to: 'otis', what: 'stamp', reads: ['mail', 'otis'], says: 'The second message has no such signature. The page says it before anybody has to feel suspicious.' }] },
      ways: { ask: ['Does a false message show?', 'When it matters most'], rows: [['A mail', ['b', 'not if it is well made'], ['b', 'it is urgent, and it is Friday']], ['A call back, on a number that you had', ['g', 'yes'], ['g', 'always do this for money']], ['A picture that is signed', ['g', 'yes, by the key'], ['p', 'and call as well']]], better: 'The call is the most important of the three. A signature makes sure that you know when to be worried.' },
      learn: 'The key that you compared in week one paid for itself in week twelve.', limit: 'if somebody steals her computer, they have her key. That is why you call.', send: { links: [['a letter, signed and locked for one person', send('/learn/what-a-letter-proves/')]] } },
  ],
}
