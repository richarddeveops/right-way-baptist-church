export const churchProfile = {
  name: 'Right Way Baptist Church (Mercy Land)',
  denomination: 'Nigerian Baptist Convention',
  area: 'Papa Pakoyi Area, Idi-oro',
  city: 'Ogbomoso',
  state: 'Oyo State',
  country: 'Nigeria',
  founded: '2012-12-16',
  organized: '2022-12-18',
  mission: 'Mandated To Preaching And Teaching Christ, Making Disciple Of All Nations, Growing And Conforming To The Image Of The Son Of God',
  missionReferences: ['Matthew 28:19', 'Romans 8:29'],
  contact: {
    pastor: ['08162183591', '08131958177', '08070795544'],
    youthPastor: ['08168515556'],
    secretary: ['08033388217'],
    choirMistress: ['08166301946']
  }
}

export const weekly = [
  ['Sunday', [['Ibukun Owuro / Morning Blessing', '8:00am – 8:30am'], ['Sunday School / Ile Eko Ojo Isinmi', '8:30am – 9:30am'], ['Membership And Baptismal Class', '9:00am – 10:00am'], ["Disciple's Lifestyle / Igbeaye Omoleyin", '9:30am – 10:00am'], ['Morning Worship / Isin Owuro', '10:00am – 12:00noon']]],
  ['Monday', [['BSF Meeting / Egbe Akeko', '5:00pm']]],
  ['Tuesday', [['BWMU Fellowship', '5:00pm'], ['Lydia And Sunbeams Fellowship', '5:00pm'], ['G.A Fellowship', '5:00pm'], ['BMMU Fellowship / Okunrin Onihinrere', '6:00pm']]],
  ['Wednesday', [['Mid Week Service', '5:00pm – 6:30pm']]],
  ['Thursday', [['R.A Fellowship', '5:00pm'], ['Choir Practice', '6:30pm']]],
  ['Friday', [['Hour Of Mercy / Wakati Aanu', '5:00pm – 6:00pm'], ['Prayer Warrior / Afadurajagun', '6:00pm']]],
  ['Saturday', [['Sunday School Preparatory Class', '4:00pm – 5:00pm'], ['Choir Practice', '5:00pm']]]
]

export const monthly = [
  ['1st to 3rd Day', 'Hour Of Blessing', '6:00am – 7:00am'],
  ['3rd Thursday', 'Church Council Fellowship', '5:00pm'],
  ['3rd Saturday', 'Workers Leadership Clinic', '9:00am – 12:00noon'],
  ['1st Sunday', 'Holy Ghost Service', 'During service'],
  ['2nd Sunday', 'Single Fellowship', '5:00pm'],
  ['Last Sunday', 'Thanksgiving Service', 'During service'],
  ['Last Sunday', 'Evangelism', '5:00pm'],
  ['Last Friday', 'Vigil', 'Time to be announced']
]

export const yearly = [
  ['February', 'Christ Disciples Retreat', 'Last Friday to Sunday'],
  ['Monthly', 'Birthday Celebration', 'Last Sunday of the month'],
  ['Monthly', 'Choir Song Service', '1st Sunday service'],
  ['March', 'Annual Revival – Open Air', 'March'],
  ['September', "Couple's Summit", 'Last Sunday'],
  ['July', 'Youth & Student Summit', '2nd Saturday']
]

export const leaders = [
  ['Simeon A. Adenike Ajibade', 'Church Pastor', churchProfile.contact.pastor],
  ['Pastor Moses Gbemisoye', 'Youth & Children Ministry', churchProfile.contact.youthPastor],
  ['Pastor Mrs. Yemisi Adepoju', 'Widows & Prayer Ministry', []],
  ['Abiodun Aremu', 'Church Secretary', churchProfile.contact.secretary],
  ['Ayobami Ayinla', 'Choir Mistress', churchProfile.contact.choirMistress]
]

export const ministries = [
  {name: 'Youth & Students', subtitle: 'BSF / Egbe Akeko', time: 'Mondays · 5:00pm', copy: 'A place for young people to grow in faith, friendship and purpose.'},
  {name: "Women's Missionary Union", subtitle: 'BWMU · Lydia · G.A.', time: 'Tuesdays · 5:00pm', copy: 'Women gathering for prayer, fellowship, service and missions.'},
  {name: "Men's Missionary Union", subtitle: 'BMMU / Okunrin Onihinrere', time: 'Tuesdays · 6:00pm', copy: 'Men growing as disciples and serving Christ together.'},
  {name: 'Royal Ambassadors & Children', subtitle: 'R.A. · Children’s Ministry', time: 'Thursdays · 5:00pm & Sundays', copy: 'Helping children discover God’s love and build a strong foundation.'},
  {name: 'Choir & Music Ministry', subtitle: 'Worship through music', time: 'Thursdays · 6:30pm; Saturdays · 5:00pm', copy: 'Serving the church through praise, music and worship.'}
]

export const annualTheme = {
  year: 2027,
  hymn: 'YBH 618',
  english: {
    title: '2027: My Year of Personal Growth in Grace and Knowledge of God',
    scripture: 'But grow in the grace and knowledge of our Lord and Savior Jesus Christ. To Him be glory both now and forever! Amen.'
  },
  yoruba: {
    title: 'ODUN DIDAGBA MI NINU OORE-OFE ATI IMO OLORUN',
    scripture: 'Sugbon e ma dagba ninu ore-ofe ati ninu imo Oluwa ati Olugbala wa Jesu Kristi; eniti ogo wa fun nisisi yi ati titi lai. Amin.'
  },
  reference: '2 Peter 3:18'
}

export const announcements = []
export const givingDetails = {
  accountName: null,
  bankName: null,
  accountNumber: null,
  status: 'pending-confirmation',
  publicMessage: 'Official bank details will be published here after confirmation by church leadership.'
}
export const mediaLinks = [
  {id: 'crossover-2027', title: '2027 Crossover Service', kind: 'Special message', dateLabel: '2027 Crossover', description: 'A new year message to begin 2027 in grace and the knowledge of God.', url: null},
  {id: 'sunday-worship', title: 'Sunday Worship Message', kind: 'Sunday service', dateLabel: 'Recent Sunday', description: 'The weekly teaching and preaching ministry of Right Way Baptist Church.', url: null},
  {id: 'choir-ministration', title: 'Choir Ministration', kind: 'Choir & worship', dateLabel: 'Coming soon', description: 'Praise and worship from the Right Way Baptist Church choir.', url: null}
]
