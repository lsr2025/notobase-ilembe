import { useState, useRef, useEffect, useMemo } from "react";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500;600&display=swap');`;

const SHOPS = [  {id:"SEF-IL-0001",store:"Thandabantu tuckshop",owner:"Solomon",phone:"0848918913",address:"Themmbeni Thafeni Area",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"No",coa:"Yes",years:"5 years",structure:"Stand-Alone",size:"Medium",products:"Beverages;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;EFT;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Banking",fieldworker:"Lungelo",score:7,eligible:true,gps:"-29.554718,30.722748",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the store attracts a lot of customers buying different produ"},
  {id:"SEF-IL-0002",store:"Zama Zama",owner:"David",phone:"0611762400",address:"Thembeni",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"No",coa:"No",years:"5 years",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Fresh Produce (Meat, Fruit, Ve",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"2",support:"Banking",fieldworker:"Sindiswa",score:5,eligible:false,gps:"-29.367680,31.263794",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is very clean and they need more shelves"},
  {id:"SEF-IL-0003",store:"SIZ",owner:"David",phone:"0765179384",address:"Thembeni",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Stand-Alone",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Registration",fieldworker:"Nokuthula",score:5,eligible:false,gps:"-29.087479,30.967175",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Need more lightining"},
  {id:"SEF-IL-0004",store:"Maka D Boys",owner:"Ntineng Mavundla",phone:"0722118655",address:"1267 Thembeni",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"No",coa:"No",years:"3 Years",structure:"Stand-Alone",size:"Small",products:"Groceries;Snacks;Bread;Diary;Airtime;",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"M",score:8,eligible:true,gps:"-29.512392,30.938429",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is very clean and neat everything is in order"},
  {id:"SEF-IL-0005",store:"Ingize Trading",owner:"Ningi Tracy Mbonambi",phone:"0710823479",address:"1492 Thembeni Area",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"No",coa:"Yes",years:"5 years",structure:"Container",size:"Medium",products:"Beverages;Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"3",support:"Banking",fieldworker:"Sindi Mkhwanazi",score:9,eligible:true,gps:"-29.368034,31.265463",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0006",store:"Woza Woza Supermarket",owner:"Abdullahi Hassan Mohamed",phone:"0613311581",address:"Thembeni Tollgate house number 1491 Mbonambi Area",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"Yes",coa:"Yes",years:"5 years",structure:"Stand-Alone",size:"Large",products:"Groceries;Beverages;Diary;Bread;Snacks;Airtime;Fre",payments:"Cash;Card;EFT;",pos:"Yes",turnover:"R5K-R10K",employees:"7",support:"POS",fieldworker:"D Mkhwanazi",score:9,eligible:true,gps:"-29.082895,30.974215",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0007",store:"Kwa Oledi,s Take Away",owner:"Gugu Zungu",phone:"0680853265",address:"Thembeni Area",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"No",coa:"No",years:"1 year",structure:"Temporary Structure",size:"Small",products:"Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Equipment",fieldworker:"Thandeka Sokhulu",score:6,eligible:false,gps:"-29.553665,30.732933",h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the business is not registered, the owner shows signs of bei"},
  {id:"SEF-IL-0008",store:"Kwa X Pub and Grill",owner:"Nompumelelo Qwabe",phone:"065 296 9700",address:"Thembeni Area",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"Yes",coa:"No",years:"5 years",structure:"Residential Property",size:"Small",products:"Cooked Food;",payments:"Cash;Card;",pos:"Yes",turnover:"R5K-R10K",employees:"4",support:"Equipment",fieldworker:"Nokuthula Makhathini",score:8,eligible:true,gps:"-29.390591,31.278406",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0009",store:"Gogo Supermarket",owner:"Lire Kotore",phone:"067 112 2551",address:"Thembeni Area House No 1434",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"Yes",coa:"Yes",years:"5 years",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"POS",fieldworker:"Thandeka Mchunu",score:7,eligible:true,gps:"-29.325716,30.918652",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0010",store:"Zama Zama Tuck Shop",owner:"Sanele Shezi",phone:"072 204 3474",address:"Thembeni Thafeni Area",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"No",coa:"No",years:"New",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Lungelo Ndima",score:5,eligible:false,gps:"-29.310501,30.904789",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"No",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The owner also need help with Banking and POS"},
  {id:"SEF-IL-0011",store:"Station 2 Memela",owner:"Cebolenkosi",phone:"079 652 3177",address:"Mngameni Are",municipality:"Maphumulo",ward:"11",cipc:"No",bank:"Yes",coa:"No",years:"20 years",structure:"Residential Property",size:"Medium",products:"Bread;",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Banking",fieldworker:"Nothando Nzuza",score:6,eligible:false,gps:"-29.548235,30.736683",h_clean:"No",h_handwash:"Yes",h_animals:"Yes",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The owner needs help equipment and also POS"},
  {id:"SEF-IL-0012",store:"Sizabantu Supermarket",owner:"Daniel Shugut",phone:"063 311 4030",address:"Mngameni Area",municipality:"Maphumulo",ward:"11",cipc:"No",bank:"No",coa:"No",years:"6 Months",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Luyanda Ndlovu",score:5,eligible:false,gps:"-29.090115,30.968334",h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The lightening is not clear"},
  {id:"SEF-IL-0013",store:"Sunshine Station",owner:"Cebolenkosi Ncikazi",phone:"079 652 3177",address:"Mnyameni Area",municipality:"Maphumulo",ward:"11",cipc:"No",bank:"Yes",coa:"No",years:"20 years",structure:"Residential Property",size:"Large",products:"Groceries;Beverages;Bread;Snacks;Diary;Fresh Produ",payments:"Cash;Card;EFT;Mobile/Phone Payment;",pos:"Yes",turnover:"> R10K",employees:"2",support:"Registration",fieldworker:"Thandeka Mpungose",score:5,eligible:false,gps:"-29.516945,30.943012",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"dust everywhere, the store is not clean"},
  {id:"SEF-IL-0014",store:"Nontanda Tuck Shop",owner:"Sbusisiwe Zubani",phone:"073 286 3162",address:"Mnyameni area",municipality:"Maphumulo",ward:"11",cipc:"No",bank:"No",coa:"No",years:"13 years",structure:"Residential Property",size:"Small",products:"Bread;Diary;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Equipment",fieldworker:"Bavikile Ngidi",score:6,eligible:false,gps:"-29.320501,30.925865",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"small shelves and the store is dirty"},
  {id:"SEF-IL-0015",store:"Excellent Tuck Shop",owner:"Tasnma Chfamo",phone:"067 659 3915",address:"Thembeni",municipality:"KwaDukuza",ward:"12",cipc:"Yes",bank:"No",coa:"No",years:"5 Years",structure:"Residential Property",size:"Medium",products:"Bread;Diary;Fresh Produce (Meat, Fruit, Veg.);",payments:"Cash;EFT;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"POS",fieldworker:"Nokwazi Dube",score:6,eligible:false,gps:"-29.516626,30.940378",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0016",store:"Adriear Shop",owner:"James Gabure",phone:"063 296 7876",address:"Mpungeni Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5 years",structure:"Container",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;",pos:"Yes",turnover:"> R10K",employees:"2",support:"Registration",fieldworker:"Khanyisile Dlamini",score:4,eligible:false,gps:"-29.095108,30.966169",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0017",store:"Emazimeleni Tuck Shop",owner:"Nkululeko Mzimela",phone:"071 071 5085",address:"Empungeni Area P 100 Main Road",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"Yes",years:"5 years",structure:"Stand-Alone",size:"Medium",products:"Cooked Food;Airtime;Snacks;",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Registration",fieldworker:"Sthembiso Zuma",score:7,eligible:true,gps:"-29.391529,31.275631",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0018",store:"Siphamandla Spaza",owner:"Hlengiwe Ndlela",phone:"083 391 8719",address:"Sphamandla P O Box 254 Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"Yes",coa:"No",years:"20 years",structure:"Residential Property",size:"Large",products:"Groceries;Beverages;Snacks;Bread;",payments:"Cash;Card;EFT;",pos:"No",turnover:"R5K-R10K",employees:"0",support:"Registration",fieldworker:"Gcina Mtshali",score:6,eligible:false,gps:"-29.390348,31.271578",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0019",store:"KamaDlovu",owner:"John Alex",phone:"072 926 8273",address:"Tshobho Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"Yes",coa:"No",years:"12 years",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;EFT;",pos:"Yes",turnover:"R5K-R10K",employees:"0",support:"Registration",fieldworker:"Noxolo Dladla",score:4,eligible:false,gps:"-29.388069,31.274176",h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"No",c_growth:"Yes",obs:"very good with customers, he trusts the customer and communi"},
  {id:"SEF-IL-0020",store:"Ayoba Tuck Shop",owner:"Mike Alex",phone:"072 926 8273",address:"Tshobho Area",municipality:"Maphumulo",ward:"10",cipc:"Yes",bank:"Yes",coa:"No",years:"2 years",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"Yes",turnover:"R5K-R10K",employees:"1",support:"Food Safety",fieldworker:"Maningimingi Gama",score:6,eligible:false,gps:"-29.186769,31.398876",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"foreign owned store"},
  {id:"SEF-IL-0021",store:"Nyukela Tuck Shop",owner:"Syabonga Ngcamu",phone:"078 870 6650",address:"R74 Tshobho",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"1",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Diary;Bread;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Sboniso Xulu",score:6,eligible:false,gps:"-29.387966,31.274454",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is in a good area for running a business very acce"},
  {id:"SEF-IL-0022",store:"Mr Gold Spaza",owner:"Nondumiso Nduli",phone:"078 557 7783",address:"Tshobho Area",municipality:"Maphumulo",ward:"10",cipc:"Yes",bank:"Yes",coa:"No",years:"10",structure:"Stand-Alone",size:"Large",products:"Groceries;Beverages;Airtime;Bread;Fresh Produce (M",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"2",support:"Equipment",fieldworker:"Jabulile Gcwabaza",score:7,eligible:true,gps:"-29.181435,31.482931",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Ceilings and windows are not up to standard"},
  {id:"SEF-IL-0023",store:"Gwane Tuck Shop",owner:"Lindokuhle Ndlovu",phone:"075 221 1088",address:"D15365 Tshobho Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Diary;",payments:"Cash;",pos:"Yes",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Olwethu Mthembu",score:6,eligible:false,gps:"-29.170671,31.205919",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Also need Banking and Equipment but mostly help with registr"},
  {id:"SEF-IL-0024",store:"BhekaMangwane Tuck Shop",owner:"Alex Asham",phone:"072 723 3422",address:"KwaTshopo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"2",structure:"Container",size:"Medium",products:"Bread;Snacks;Beverages;Groceries;Fresh Produce (Me",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Mhlengi Nzuza",score:6,eligible:false,gps:"-29.303829,30.902092",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is owned by a foreigner"},
  {id:"SEF-IL-0025",store:"Numbers Fast Food",owner:"Delani Bongani Zondo",phone:"073 048 9706",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Small",products:"Bread;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Nondumiso Ntuli",score:1,eligible:false,gps:"-29.386189,31.273716",h_clean:"No",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"No",c_growth:"No",obs:"Not enough stock and the store is foreign owned"},
  {id:"SEF-IL-0026",store:"Aelya Tuck Shop",owner:"Samo Sebamo",phone:"067 284 3630",address:"Mangweni Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Medium",products:"Bread;Diary;Fresh Produce (Meat, Fruit, Veg.);Airt",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"3",support:"Registration",fieldworker:"Zanele Gumede",score:5,eligible:false,gps:"-29.324646,31.260031",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0027",store:"Luyanda Spaza Shop",owner:"Nhlahla Goba",phone:"077 410 8277",address:"Ndwedwe P100 4342",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Medium",products:"Fresh Produce (Meat, Fruit, Veg.);Beverages;",payments:"Cash;EFT;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Sthembiso Zuma",score:5,eligible:false,gps:"-29.090910,31.427122",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0028",store:"Ndwedwe Tuck Shop",owner:"Solomon",phone:"064 265 5969",address:"Ndwedwe",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Container",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;Cooked Food",payments:"Cash;Mobile/Phone Payment;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Thembelihle Khumalo",score:3,eligible:false,gps:"-29.464512,30.867273",h_clean:"No",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"The store is not neat and clean"},
  {id:"SEF-IL-0029",store:"KwaNomndayi",owner:"Thembelihle Msomi",phone:"071 599 2196",address:"Edamini Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Stand-Alone",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Fresh Produce (Me",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Mhlengi Mabasa",score:7,eligible:true,gps:"-29.385990,31.275091",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The owner is very friendly with customers, he treats the wit"},
  {id:"SEF-IL-0030",store:"Mpungeni Store",owner:"Erik Sphiwe Ngcobo",phone:"073 839 6789",address:"Ndwedwe 4243",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Stand-Alone",size:"Medium",products:"Fresh Produce (Meat, Fruit, Veg.);",payments:"Cash;EFT;",pos:"Yes",turnover:"< R5K",employees:"3",support:"Food Safety",fieldworker:"Nondumiso Ntuli",score:2,eligible:false,gps:"-29.325224,31.260906",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"No",c_growth:"No",obs:""},
  {id:"SEF-IL-0031",store:"Msomi Tuck Shop",owner:"Dumisani Msomi",phone:"073 064 0082",address:"Mayekeni Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Container",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Equipment",fieldworker:"Thembelihle khumalo",score:5,eligible:false,gps:"-29.503620,31.200943",h_clean:"Yes",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Some of the things are not on good conditions"},
  {id:"SEF-IL-0032",store:"Zubane Tuck Shop",owner:"Mbingelwa Mthiya",phone:"076 107 9485",address:"Ndwedwe P100",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Bread;Snacks;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"3",support:"Equipment",fieldworker:"Sthembiso Zuma",score:6,eligible:false,gps:"-29.297012,30.913050",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The owner treats the customers with respect"},
  {id:"SEF-IL-0033",store:"Nombika Sec School",owner:"Carolane Nomakhosi Ntuli",phone:"072 322 6019",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"School",size:"Small",products:"Snacks;Diary;Cooked Food;",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"5",support:"Registration",fieldworker:"Phelokwakhe Nkosi",score:8,eligible:true,gps:"-29.457167,30.865019",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0034",store:"Ebheneza Shop",owner:"Abhush Salam",phone:"079 769 0874",address:"Mayekeni area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Container",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;EFT;",pos:"Yes",turnover:"> R10K",employees:"1",support:"Food Safety",fieldworker:"Nkosinathi Khuzwayo",score:5,eligible:false,gps:"-29.129314,31.080215",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is foreign owned"},
  {id:"SEF-IL-0035",store:"Mdungwa Tuck Shop",owner:"Ayble Amu",phone:"082 506 2396",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Small",products:"Groceries;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Equipment",fieldworker:"Zanele Gumede",score:3,eligible:false,gps:"-29.281324,31.130875",h_clean:"Yes",h_handwash:"No",h_animals:"Yes",h_floor:"Yes",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"No",obs:"The store is foreign owned"},
  {id:"SEF-IL-0036",store:"Seplazini Tuck Shop",owner:"Mboniseni Mndima",phone:"073 461 8871",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Large",products:"Cooked Food;Bread;Airtime;Groceries;",payments:"Cash;",pos:"Yes",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Sthembiso Zuma",score:6,eligible:false,gps:"-29.090910,31.427122",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the owner does not know what the value of the stock is , he "},
  {id:"SEF-IL-0037",store:"Solomon Spaza Shop",owner:"Tamrat",phone:"064 265 5969",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Stand-Alone",size:"Medium",products:"Fresh Produce (Meat, Fruit, Veg.);Bread;Snacks;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Food Safety",fieldworker:"Thembelihle Khumalo",score:1,eligible:false,gps:"-29.170671,31.205919",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"No",c_growth:"No",obs:"The store is foreign owned"},
  {id:"SEF-IL-0038",store:"Sibiziwe",owner:"Wendy Ndlovu",phone:"084 501 4085",address:"Damini Area",municipality:"Ndwedwe",ward:"15",cipc:"No",bank:"No",coa:"No",years:"19",structure:"Residential Property",size:"Large",products:"Groceries;Bread;Snacks;Diary;Fresh Produce (Meat, ",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"0",support:"Registration",fieldworker:"Nkosinathi Khuzwayo",score:3,eligible:false,gps:"-29.122248,31.084507",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"No",c_growth:"No",obs:""},
  {id:"SEF-IL-0039",store:"Okuhle Trading Store",owner:"Khethuthula Ndlovu",phone:"076 695 7897",address:"Ndwedwe Mission New Village",municipality:"Ndwedwe",ward:"18",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Stand-Alone",size:"Large",products:"Groceries;Bread;Diary;Fresh Produce (Meat, Fruit, ",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Zanele Gumede",score:7,eligible:true,gps:"-29.457167,30.865019",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the store has the potential to grow, the owner needs more in"},
  {id:"SEF-IL-0040",store:"Mkhuleko Store",owner:"Muhle Ndlela",phone:"0730697754",address:"2944 maphumulo area, ward 4",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"Yes",coa:"No",years:"8",structure:"Residential Property",size:"Small",products:"Snacks;Bread;Diary;Fresh Produce (Meat, Fruit, Veg",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"POS",fieldworker:"Done",score:7,eligible:true,gps:"-29.291508,30.915297",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is clean but fully, there are areas with spider web"},
  {id:"SEF-IL-0041",store:"Goba Tuck Shop",owner:"Tholakele Goba",phone:"073 321 7708",address:"Ndwedwe Mission",municipality:"Ndwedwe",ward:"18",cipc:"Yes",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Large",products:"Beverages;Groceries;Snacks;Bread;Airtime;Diary;Coo",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Nkosinathi Khuzwayo",score:7,eligible:true,gps:"-29.173113,31.203623",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0042",store:"Ndwedwe Discount",owner:"Sandile Goba",phone:"073 695 1191",address:"Ndwedwe Area",municipality:"Ndwedwe",ward:"15",cipc:"Yes",bank:"Yes",coa:"No",years:"5",structure:"Stand-Alone",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"> R10K",employees:"9",support:"Equipment",fieldworker:"Sthembiso Zuma",score:8,eligible:true,gps:"-29.122248,31.084507",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0043",store:"Mshukangubo Store",owner:"Bheki Nzuza",phone:"0823631070",address:"Maqumbi area, maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"No",coa:"No",years:"N/A",structure:"Residential Property",size:"Large",products:"Beverages;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;Card;",pos:"Yes",turnover:"> R10K",employees:"2",support:"Food Safety",fieldworker:"Done",score:6,eligible:false,gps:"-29.363117,31.269730",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is tidy and has a large space. It's refreshing and "},
  {id:"SEF-IL-0044",store:"Zwskala Shop",owner:"Sphelele Khuzwayo",phone:"076 620 6080",address:"Mzokhalayo Area",municipality:"Ndwedwe",ward:"15",cipc:"Yes",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Small",products:"Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Phelokwakhe Nkosi",score:6,eligible:false,gps:"-29.345985,30.906090",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0045",store:"KwaMsizi Tuckshop & Takeaway",owner:"Lindiwe Luthuli",phone:"0737706307",address:"2944 Maqumbi area, maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"No",coa:"No",years:"10",structure:"Temporary Structure",size:"Medium",products:"Groceries;Snacks;Bread;Fresh Produce (Meat, Fruit,",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Registration",fieldworker:"Done",score:6,eligible:false,gps:"-29.162989,31.082766",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is clean, food items and non-food items are stored "},
  {id:"SEF-IL-0046",store:"Enjis Tuck Shop",owner:"Thobile Phiri",phone:"082 098 8934",address:"House No 1236 Thembeni",municipality:"KwaDukuza",ward:"12",cipc:"No",bank:"Yes",coa:"No",years:"3",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Equipment",fieldworker:"Nokuthula Makhathini",score:8,eligible:true,gps:"-29.163240,31.087072",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0047",store:"Mnike Spaza  Shop",owner:"Sphiwe Hlongwane",phone:"0736308065",address:"Maqumbi area,, maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"No",coa:"No",years:"23",structure:"Residential Property",size:"Small",products:"Snacks;Diary;Bread;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Food Safety",fieldworker:"Done",score:6,eligible:false,gps:"-29.179375,31.512911",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"The shop is not clean, there car tyres and grass cutting mac"},
  {id:"SEF-IL-0048",store:"Ngema Hawkers",owner:"Ntombifikile Ngema",phone:"0663113768",address:"Maqumbi area, Maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"Yes",bank:"Yes",coa:"No",years:"29",structure:"Residential Property",size:"Medium",products:"Snacks;Bread;Diary;Fresh Produce (Meat, Fruit, Veg",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"01",support:"POS",fieldworker:"Done",score:8,eligible:true,gps:"-29.417093,30.835184",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is very clean and has everything, the structure is "},
  {id:"SEF-IL-0049",store:"Maphumulo Discount Supermarket",owner:"Jack Bekele",phone:"0749320398",address:"Maphumulo area, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"N/A",structure:"Stand-Alone",size:"Medium",products:"Groceries;Bread;Diary;Fresh Produce (Meat, Fruit, ",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"01",support:"Banking",fieldworker:"Done",score:4,eligible:false,gps:"-29.528112,30.947340",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"The shop needs an extra space, not a south african owned tuc"},
  {id:"SEF-IL-0050",store:"Maphumulo Supermarket",owner:"Mishamo",phone:"0614568268",address:"Lot 448 main road, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"N/A",structure:"Container",size:"Medium",products:"Groceries;Beverages;Bread;Snacks;Diary;",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"2",support:"Registration",fieldworker:"Done",score:5,eligible:false,gps:"-29.477478,31.108042",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"There is gas cylinder lying around the shop,The owner is not"},
  {id:"SEF-IL-0051",store:"Matiwane Legally",owner:"Nkosinomusa Zulu",phone:"0837488110",address:"maphumulo area, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"Yes",bank:"No",coa:"No",years:"47",structure:"Stand-Alone",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;",payments:"Cash;Card;",pos:"No",turnover:"> R10K",employees:"N/A",support:"Banking",fieldworker:"Done",score:9,eligible:true,gps:"-29.408770,30.844627",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is in a good condition,clean and has everything in "},
  {id:"SEF-IL-0052",store:"Mkhonto Tuckshop",owner:"Kenneth Khayelihle Dlamini",phone:"0790413156",address:"Woza Area, Maphumulo 4470",municipality:"Maphumulo",ward:"09",cipc:"No",bank:"No",coa:"No",years:"11",structure:"Residential Property",size:"Medium",products:"Groceries;Bread;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"2",support:"Registration",fieldworker:"Done",score:7,eligible:true,gps:"-29.301336,31.048964",h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is very clean, fresh vegetables. They have municip"},
  {id:"SEF-IL-0053",store:"Mamu Store",owner:"Abraham Simore",phone:"0625859108",address:"Maphumulo town, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"03",structure:"Container",size:"Small",products:"Groceries;Beverages;Bread;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Done",score:6,eligible:false,gps:"-29.469828,30.955757",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"No",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is not registereed,has few shelves and some of the"},
  {id:"SEF-IL-0054",store:"Mangema Tuck shop",owner:"Bonisiwe T Khumalo",phone:"0835597171",address:"Maphumulo Main Road, Masphumulo  4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"20",structure:"Stand-Alone",size:"Small",products:"Snacks;Fresh Produce (Meat, Fruit, Veg.);Bread;Clo",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Done",score:3,eligible:false,gps:"-29.162245,31.087847",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"No",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"There is no shelter."},
  {id:"SEF-IL-0055",store:"Masumpa Trading",owner:"Nunusa Hlongwane",phone:"0823925419",address:"Woza area, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"Yes",coa:"No",years:"03",structure:"Stand-Alone",size:"Small",products:"Groceries;Bread;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Registration",fieldworker:"Done",score:6,eligible:false,gps:"-29.152143,31.068993",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Business not registered, no shelter."},
  {id:"SEF-IL-0056",store:"Xulu Trading",owner:"Thembeka Xulu",phone:"0721795519",address:"Main Road, Maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"Yes",coa:"No",years:"50",structure:"Stand-Alone",size:"Medium",products:"Groceries;Snacks;Diary;Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Registration",fieldworker:"Done",score:7,eligible:true,gps:"-29.276638,31.057842",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"NO shelter, they also need more employees because of illness"},
  {id:"SEF-IL-0057",store:"Ndlindlu Tuckshop",owner:"Nkanyiso Ncanyana",phone:"N/A",address:"Maphumulo area, Maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"04",structure:"Stand-Alone",size:"Medium",products:"Groceries;Bread;Diary;Fresh Produce (Meat, Fruit, ",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Registration",fieldworker:"Done",score:7,eligible:true,gps:"-29.401474,31.282833",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop has a municipal permit."},
  {id:"SEF-IL-0058",store:"Emalotshweni Supermarket",owner:"Asafa Kabobo",phone:"0765371031",address:"9205 maphumulo area, maphumulo 4470",municipality:"Maphumulo",ward:"10",cipc:"Yes",bank:"No",coa:"No",years:"04",structure:"Container",size:"Large",products:"Groceries;Beverages;Snacks;Bread;Diary;Airtime;Fre",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"4",support:"Registration",fieldworker:"Done",score:5,eligible:false,gps:"-29.160769,31.089706",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The store is in good condition, not registered. the shop own"},
  {id:"SEF-IL-0059",store:"Bethlema Tuck Shop",owner:"Nhlanhla Thobani Mthembu",phone:"076 765 0660",address:"Dokodweni Area",municipality:"Mandeni",ward:"1",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"2",support:"Registration",fieldworker:"sboniso",score:6,eligible:false,gps:"-29.301336,31.048964",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"No storage for Fresh Produce, the owner is renting to the fo"},
  {id:"SEF-IL-0060",store:"Nyukela",owner:"Syabonga Ngcamu",phone:"078 670 6650",address:"R74 Bhobho",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"1",structure:"Stand-Alone",size:"Medium",products:"Fresh Produce (Meat, Fruit, Veg.);Beverages;Grocer",payments:"Cash;",pos:"Yes",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Sboniso Xulu",score:6,eligible:false,gps:"-29.343390,30.886711",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0061",store:"KwaMhlongo Spaza Shop",owner:"Nonhlahla Mhlongo",phone:"078 358 4403",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Temporary Structure",size:"Small",products:"Groceries;Fresh Produce (Meat, Fruit, Veg.);Bread;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Equipment",fieldworker:"Gcino Mtshali",score:6,eligible:false,gps:"-29.343390,30.886711",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is very small"},
  {id:"SEF-IL-0062",store:"Zukezi Fast Foods",owner:"Zanele Zuke",phone:"076 938 6063",address:"Maphumulo main Road",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"Yes",years:"3",structure:"Container",size:"Medium",products:"Beverages;Snacks;Diary;Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Minenhle",score:7,eligible:true,gps:"-29.372704,30.884005",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"need training with Food Safety"},
  {id:"SEF-IL-0063",store:"KwaNgcamu Tuck Shop",owner:"Bajimile Ngcamu",phone:"076 664 4344",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"10",structure:"Container",size:"Medium",products:"Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Bavijike Ngindi",score:8,eligible:true,gps:"-29.362196,31.257128",h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"very poor hygien"},
  {id:"SEF-IL-0064",store:"Syobekicebo Tuck Shop",owner:"Bekwaphi Cebekhulu",phone:"078 488 0148",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"3",structure:"Stand-Alone",size:"Small",products:"Bread;Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Nothando Nzuza",score:4,eligible:false,gps:"-29.372141,30.883612",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"No",obs:""},
  {id:"SEF-IL-0065",store:"Mnisi Fast FOOD",owner:"Vumile Mthembu",phone:"082 663 3951",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"1",structure:"Stand-Alone",size:"Small",products:"Fresh Produce (Meat, Fruit, Veg.);",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Food Safety",fieldworker:"Luyanda",score:6,eligible:false,gps:"-29.276638,31.057842",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0066",store:"Mpempe`s",owner:"Simphiwe Mavundla",phone:"073 024 1980",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"2",structure:"Container",size:"Small",products:"Cooked Food;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Food Safety",fieldworker:"Luyanda Ndlovu",score:6,eligible:false,gps:"-29.401474,31.282833",h_clean:"No",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0067",store:"Maphumilo Store",owner:"Mtemisha",phone:"061 456 8286",address:"Maphumulo Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"No",coa:"No",years:"2",structure:"Stand-Alone",size:"Large",products:"Beverages;Groceries;Snacks;Airtime;Bread;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Banking",fieldworker:"Ncwane Fezile",score:5,eligible:false,gps:"-29.407707,31.257961",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Foreign owned"},
  {id:"SEF-IL-0068",store:"Mfeka Tuck Shop",owner:"Bhekinkosi Mfeka",phone:"078 240 6711",address:"Shakahead Area",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"Yes",coa:"No",years:"5",structure:"Stand-Alone",size:"Small",products:"Beverages;Diary;Bread;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Mzwandile",score:7,eligible:true,gps:"-29.160769,31.089706",h_clean:"Yes",h_handwash:"Yes",h_animals:"they have a mouse",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0069",store:"Shisanyama",owner:"Mvuyisi",phone:"078 452 9422",address:"Shakashead Area",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"Yes",coa:"No",years:"5",structure:"Stand-Alone",size:"Medium",products:"Cooked Food;",payments:"Cash;EFT;",pos:"No",turnover:"R5K-R10K",employees:"3",support:"Registration",fieldworker:"Xoliswa Mcineka",score:8,eligible:true,gps:"-29.301336,31.048964",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0070",store:"KwaBusis Tuck Shop",owner:"Busisiwe Vumisa Mpanza",phone:"079 781 3605",address:"Shakashead house no 1057",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Small",products:"Groceries;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Xoliswa Mcineka",score:6,eligible:false,gps:"-29.343390,30.886711",h_clean:"No",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0071",store:"Muhlangu Market",owner:"Jeremiah Mahlangu",phone:"062 801 3548",address:"Shakashead",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Medium",products:"Groceries;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Zama Ngcobo",score:7,eligible:true,gps:"-28.917351,31.017548",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0072",store:"Zamokuhle Tuck Shop",owner:"Luleka Sbulali",phone:"063 990 4482",address:"Shakashead",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Zama Ngcobo",score:8,eligible:true,gps:"-29.274712,31.056988",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0073",store:"Martha Zungu Tuck Shop",owner:"Mfanyana Ntuli",phone:"071 944 0244",address:"Shakashead",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"Yes",coa:"No",years:"5",structure:"Container",size:"Small",products:"Cooked Food;Snacks;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"Zungu",score:8,eligible:true,gps:"-29.187853,31.514496",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0074",store:"Isiphiwe Tuck Shop",owner:"Teddy Tafassah",phone:"067 635 3365",address:"Shakashead house no 581 uMhlali 4390",municipality:"KwaDukuza",ward:"4",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Large",products:"Groceries;Beverages;Airtime;Fresh Produce (Meat, F",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"0",support:"Banking",fieldworker:"Snenhlahla",score:5,eligible:false,gps:"-29.534163,30.863337",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the Store is foreign owned"},
  {id:"SEF-IL-0075",store:"Sanibonani Tuck Shop",owner:"Mohamed Hassan Farah",phone:"078 706 1797",address:"Shakashead house No 1065",municipality:"KwaDukuza",ward:"4",cipc:"Yes",bank:"No",coa:"No",years:"5",structure:"Residential Property",size:"Large",products:"electrical appliances and furniture;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"5",support:"Registration",fieldworker:"Snenhlahla",score:5,eligible:false,gps:"-29.341299,30.888775",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"the store is foreign owned"},
  {id:"SEF-IL-0076",store:"Thobizolo",owner:"Mbongeni Nxumalo",phone:"0679804751",address:"Groutville, Market Area, Stanger, 4450",municipality:"KwaDukuza",ward:"Ward 10",cipc:"No",bank:"Yes",coa:"No",years:"20",structure:"Residential Property",size:"Medium",products:"Groceries;Snacks;Diary;Airtime;Bread;",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Registration",fieldworker:"NTOO",score:8,eligible:true,gps:"-29.531672,30.745712",h_clean:"Yes",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Shelves are small Lack of hygiene not in all parts of the st"},
  {id:"SEF-IL-0077",store:"Haleluya Spaza",owner:"Andile",phone:"0796815537",address:"Groutville area",municipality:"KwaDukuza",ward:"10",cipc:"Yes",bank:"No",coa:"No",years:"2",structure:"Residential Property",size:"Medium",products:"Groceries;Airtime;Beverages;Snacks;Bread;Diary;Fre",payments:"Cash;Card;EFT;",pos:"No",turnover:"R5K-R10K",employees:"0",support:"Equipment",fieldworker:"2N",score:6,eligible:false,gps:"-29.301336,31.048964",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0078",store:"Ngwane Tuck shop",owner:"Tiger",phone:"0729225455",address:"Groutville mission",municipality:"KwaDukuza",ward:"10",cipc:"No",bank:"No",coa:"No",years:"7 years",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"T.t",score:4,eligible:false,gps:"-29.274803,31.052588",h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"No",c_bank:"No",c_sars:"No",c_coa:"No",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"Foreign owned"},
  {id:"SEF-IL-0079",store:"Brown shop",owner:"Nduduzo Mzoneli",phone:"0679029691",address:"Nokukhanya Street Groutville Mission",municipality:"KwaDukuza",ward:"10",cipc:"Yes",bank:"Yes",coa:"No",years:"4",structure:"Container",size:"Medium",products:"Beverages;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Equipment",fieldworker:"T.C",score:9,eligible:true,gps:"-29.337606,30.891512",h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0080",store:"Bitos",owner:"Sibusiso Mkhize",phone:"0604779820",address:"2944 Maphumulo area , Maphumulo 4470",municipality:"Maphumulo",ward:"04",cipc:"No",bank:"No",coa:"No",years:"N/A",structure:"Shack",size:"Small",products:"Bread;Fresh Produce (Meat, Fruit, Veg.);",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Registration",fieldworker:"Done",score:5,eligible:false,gps:"-29.339146,31.257011",h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"No",c_coa:"No",c_fixed:"No",c_6mo:"Yes",c_hygiene:"No",c_training:"Yes",c_growth:"Yes",obs:"The shop is a shack by the road and really in  need of our s"},
  {id:"SEF-IL-0138",store:"Mamad Qwabe Tuck shop",owner:"Cecilia Lindiwe Gumede",phone:"078 817 2991",address:"Hlalanathi Area no 3916",municipality:"KwaDukuza",ward:"24",cipc:"No",bank:"No",coa:"No",years:"5",structure:"Temporary Structure",size:"Medium",products:"Beverages;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;Card;Mobile/Phone Payment;",pos:"No",turnover:"< R5K",employees:"2",support:"Registration",fieldworker:"Mpendulo Zwane",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0139",store:"First Stop Tuck shop",owner:"Lindani Thusi",phone:"078 662 0302",address:"First Stop Area Melville",municipality:"KwaDukuza",ward:"24",cipc:"No",bank:"No",coa:"No",years:"10",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;Mobile/Phone Payment;",pos:"No",turnover:"< R5K",employees:"1",support:"Banking",fieldworker:"Zandile Mkhungo",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0144",store:"Tatata  Tuckshop",owner:"Sthembise Tembe",phone:"0765523442",address:"Mshukangubo area, Maphumulo 44470",municipality:"Maphumulo",ward:"04",cipc:"Yes",bank:"No",coa:"Yes",years:"05",structure:"Residential Property",size:"Small",products:"Bread;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"No",h_handwash:"No",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is registered but no registration number given. sho"},
  {id:"SEF-IL-0150",store:"Gcugcwa",owner:"Sthembiso Chamane",phone:"071 257 2139",address:"Mhlubulweni Area",municipality:"Mandeni",ward:"09",cipc:"Yes",bank:"Yes",coa:"Yes",years:"7",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"01",support:"Food Safety",fieldworker:"Sicelo Msomi",score:9,eligible:true,gps:null,h_clean:"No",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0160",store:"KwaMthembu Store",owner:"Nelisiwe Khumalo",phone:"073 904 9784",address:"Samboza Area",municipality:"Maphumulo",ward:"10",cipc:"No",bank:"Yes",coa:"No",years:"1",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Banking",fieldworker:"Thobeka Mabuza",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0169",store:"SOSO Tuckshop",owner:"Precious Dube",phone:"0722731121",address:"P714 Somombo Area, Ndwedwe, 4342",municipality:"Ndwedwe",ward:"11",cipc:"No",bank:"No",coa:"Yes",years:"4",structure:"Container",size:"Small",products:"Groceries;Beverages;Bread;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"A.N",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Clean store"},
  {id:"SEF-IL-0170",store:"Ayobhar Tuckshop",owner:"Sanele Nhlanhla Ngcobo",phone:"0724161797",address:"P714 Sonkombo area, Ndwedwe, 4342",municipality:"Ndwedwe",ward:"11",cipc:"No",bank:"No",coa:"Yes",years:"4",structure:"Stand-Alone",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Registration",fieldworker:"A.N",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Had a wheelbarrow inside shopShop cleanFriendly shaff"},
  {id:"SEF-IL-0171",store:"Kunene Tuckshop",owner:"Blessing S Ntineza",phone:"0727916641",address:"Sonkombo area",municipality:"Ndwedwe",ward:"11",cipc:"No",bank:"No",coa:"Yes",years:"9",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Airtime;",payments:"Cash;EFT;",pos:"No",turnover:"< R5K",employees:"0",support:"Registration",fieldworker:"A.N",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"TidyStoreroom is separate and tidyIn shop and storeroom spac"},
  {id:"SEF-IL-0178",store:"Akesh truck shop",owner:"Prakash lutchman",phone:"0839605885",address:"Lot 248 caetus road Newark tugela",municipality:"Mandeni",ward:"03",cipc:"Yes",bank:"Yes",coa:"No",years:"25",structure:"Stand-Alone",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Airtime;",payments:"Card;Cash;EFT;",pos:"No",turnover:"R5K-R10K",employees:"2",support:"Equipment",fieldworker:"Nothile",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"It hasn't been divided The shop isn't divided into sections "},
  {id:"SEF-IL-0183",store:"Malaleveva",owner:"Bongi Nkwanyana",phone:"0799354905",address:"Hlomendlini area 563",municipality:"Mandeni",ward:"04",cipc:"Yes",bank:"Yes",coa:"Yes",years:"6months",structure:"Stand-Alone",size:"Small",products:"Snacks;Airtime;",payments:"Cash;Card;",pos:"Yes",turnover:"< R5K",employees:"1",support:"Equipment",fieldworker:"Nothile",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop had no shelf for stock display and a fridge is need"},
  {id:"SEF-IL-0184",store:"Sizanantu tuckshop",owner:"Ashenaf demeka",phone:"0728277146",address:"Hlomendlini area",municipality:"Mandeni",ward:"04",cipc:"No",bank:"No",coa:"Yes",years:"6months",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Fresh Produce (Meat, Fr",payments:"Cash;Card;",pos:"Yes",turnover:"R5K-R10K",employees:"1",support:"Banking",fieldworker:"Nothile",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The spaza shop not have a refuse bin for waste disposal The "},
  {id:"SEF-IL-0219",store:"Simi's tuck shop",owner:"Phindile Dube",phone:"0727145886",address:"Hlomantetethe",municipality:"Ndwedwe",ward:"19",cipc:"No",bank:"No",coa:"No",years:"3years",structure:"Residential Property",size:"Small",products:"Beverages;Fresh Produce (Meat, Fruit, Veg.);Cooked",payments:"Cash;",pos:"No",turnover:"R5K-R10K",employees:"1",support:"Equipment",fieldworker:"Thelca",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Everything is clean the floor is shinning the is a space bet"},
  {id:"SEF-IL-0237",store:"God is great t shop",owner:"Mhlongo Lucky Simphiwe",phone:"0761291766",address:"Hlomendlini area esinqawini",municipality:"Mandeni",ward:"04",cipc:"No",bank:"No",coa:"Yes",years:"3years",structure:"Residential Property",size:"Small",products:"Beverages;Snacks;Bread;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Equipment",fieldworker:"Nothile",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"Yes",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop needs fridge repairs Shelves are to small they need"},
  {id:"SEF-IL-0262",store:"KwaSibisi Tuckshop",owner:"Hlengiwe Mhlongo",phone:"0720186247",address:"kwacele mhlangwini  area, ndwedwe",municipality:"Ndwedwe",ward:"01",cipc:"Yes",bank:"No",coa:"No",years:"15 YEARS",structure:"Residential Property",size:"Large",products:"Groceries;Snacks;Bread;Diary;Airtime;",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is clean but it has a very bad smell because of the"},
  {id:"SEF-IL-0263",store:"KwaMtshali Tuckshop",owner:"Xolani Mtshali",phone:"0799691007",address:"Nhlangwini area, ndwedwe",municipality:"Ndwedwe",ward:"01",cipc:"Yes",bank:"No",coa:"No",years:"15 YEARS",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Fresh Produce (Me",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"02",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Everything is on point, they only need a bigger space the sh"},
  {id:"SEF-IL-0264",store:"Omo tuckshop",owner:"Qhamukile Ngcobo",phone:"0711780030",address:"Hlomendlini area 1711 esinqaweni",municipality:"Mandeni",ward:"04",cipc:"Yes",bank:"Yes",coa:"Yes",years:"15years",structure:"Container",size:"Small",products:"Beverages;Bread;Snacks;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"N/a",support:"Registration",fieldworker:"Nothile",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The want a big coca cola fridge and the shop owner wants a J"},
  {id:"SEF-IL-0266",store:"Emmanuel Tuckshop",owner:"Emmanuel Sipho Gumede",phone:"0766100512",address:"Kwacele Nhlangwini area, ndwedwe",municipality:"Ndwedwe",ward:"01",cipc:"Yes",bank:"Yes",coa:"Yes",years:"1 YEAR",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Cash;Card;EFT;",pos:"No",turnover:"< R5K",employees:"N/A",support:"POS",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is clean, and organised. everything looked and pack"},
  {id:"SEF-IL-0286",store:"Umkhuba yezambane",owner:"Lucky sfiso moya",phone:"0639824124",address:"Lindelani section E",municipality:"KwaDukuza",ward:"5",cipc:"Yes",bank:"No",coa:"No",years:"19years",structure:"Residential Property",size:"Medium",products:"Groceries;Cooked Food;",payments:"Cash;",pos:"Yes",turnover:"> R10K",employees:"2",support:"Banking",fieldworker:"Majola",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0290",store:"Edlozini Car wash and Fast Food",owner:"Ntokozo Sifiso Mathonsi",phone:"067 559 6410",address:"Mbambo Area Ntshawini area",municipality:"KwaDukuza",ward:"24",cipc:"No",bank:"No",coa:"No",years:"13",structure:"Residential Property",size:"Medium",products:"Cooked Food;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"4",support:"Equipment",fieldworker:"Scelo Msomi",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0293",store:"Mvelase Tuck Shop",owner:"Themba Mthembu",phone:"068 700 9978",address:"Lloyd Area L177",municipality:"KwaDukuza",ward:"14",cipc:"No",bank:"No",coa:"No",years:"19",structure:"Residential Property",size:"Medium",products:"Beverages;Groceries;Snacks;Bread;Diary;Cooked Food",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"2",support:"Banking",fieldworker:"Nokwanda Ndlovu",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0299",store:"Ayikhale Tuckshop",owner:"Sthobiso Mngoma",phone:"068 433 7160",address:"Zone 5 Area Ntshawini 223",municipality:"KwaDukuza",ward:"26",cipc:"No",bank:"No",coa:"No",years:"4",structure:"Residential Property",size:"Medium",products:"Groceries;Snacks;Beverages;Bread;Cooked Food;Airti",payments:"Cash;Mobile/Phone Payment;",pos:"No",turnover:"< R5K",employees:"2",support:"Banking",fieldworker:"Scelo Msomi",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0301",store:"Nevas Store",owner:"Nevas Hlatshwayo",phone:"072 749 966",address:"3162 nhlakanipho Ngema.Ntshawini area",municipality:"KwaDukuza",ward:"26",cipc:"Yes",bank:"No",coa:"No",years:"37",structure:"Residential Property",size:"Large",products:"Groceries;Snacks;Bread;Diary;Fresh Produce (Meat, ",payments:"Cash;Card;EFT;Mobile/Phone Payment;",pos:"Yes",turnover:"> R10K",employees:"8",support:"Registration",fieldworker:"Thulani Nxele",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0303",store:"Mahlubamahle Tuckshop",owner:"Zinhle Mbatha",phone:"078 38 17813",address:"325 Brea, ndwedwe",municipality:"Ndwedwe",ward:"01",cipc:"No",bank:"No",coa:"Yes",years:"09 years",structure:"Stand-Alone",size:"Large",products:"Groceries;Snacks;Bread;Diary;Airtime;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"01",support:"Banking",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"N/A",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The Shop is clean, stock packed correctly.but we found expir"},
  {id:"SEF-IL-0306",store:"Khuzwayo Spaza shop",owner:"Thembisile Khumalo",phone:"082 693-7031",address:"264 Glendale,ndwedwe",municipality:"Ndwedwe",ward:"01",cipc:"No",bank:"No",coa:"No",years:"5 years",structure:"Residential Property",size:"Small",products:"Groceries;Snacks;Fresh Produce (Meat, Fruit, Veg.)",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"No",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"They have expired stock and don't have enough space"},
  {id:"SEF-IL-0307",store:"KwaNqo Spaza Shop",owner:"Nqobile Mbatha",phone:"060 954-1237",address:"149 Glendale",municipality:"Ndwedwe",ward:"01",cipc:"Yes",bank:"No",coa:"Yes",years:"02 years",structure:"Residential Property",size:"Medium",products:"Beverages;Bread;",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Food Safety",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop is not entirely clean"},
  {id:"SEF-IL-0346",store:"KwaMzimela",owner:"Florence Mbambo",phone:"0731949020",address:"1974 Lloyd area kwadukuza",municipality:"KwaDukuza",ward:"14",cipc:"No",bank:"No",coa:"No",years:"05 years",structure:"Residential Property",size:"Medium",products:"Snacks;Bread;Cooked Food;",payments:"Cash;EFT;",pos:"No",turnover:"< R5K",employees:"N/A",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"Shop not registered with Cipc"},
  {id:"SEF-IL-0369",store:"Inkanyezi Tuckshop",owner:"Morkeshia Khuzwayo",phone:"0714777880",address:"Malangeni ndwedwe 4343",municipality:"Ndwedwe",ward:"16",cipc:"No",bank:"No",coa:"No",years:"5years",structure:"Residential Property",size:"Medium",products:"Groceries;Bread;Diary;Airtime;",payments:"Card;",pos:"No",turnover:"< R5K",employees:"1",support:"POS",fieldworker:"Thelca",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"Yes",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop was clean and no expire products .food was labelled"},
  {id:"SEF-IL-0389",store:"Kwa-Khathi",owner:"Zandile Gumede",phone:"076 489 3844",address:"eMhlubulweni Area",municipality:"Mandeni",ward:"2",cipc:"No",bank:"No",coa:"No",years:"1",structure:"Residential Property",size:"Medium",products:"Groceries;Beverages;Snacks;Bread;Cooked Food;Airti",payments:"Cash;Card;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Nokukhanya Makhanya",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"No",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0395",store:"Mthiyane Tuck Shop",owner:"Velenkosini Mthiyane",phone:"079 040 9801",address:"Dokodweni Area",municipality:"Mandeni",ward:"1",cipc:"No",bank:"No",coa:"No",years:"13",structure:"Residential Property",size:"Small",products:"Groceries;Beverages;Snacks;Bread;Diary;Fresh Produ",payments:"Card;EFT;Cash;",pos:"No",turnover:"< R5K",employees:"1",support:"Registration",fieldworker:"Snenhlanhla Seme",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"Yes",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:""},
  {id:"SEF-IL-0402",store:"Ndaba Tuck shop",owner:"Senzeni precious Mthembu",phone:"0739437449",address:"Waterfall area ndwedwe",municipality:"Ndwedwe",ward:"03",cipc:"No",bank:"No",coa:"No",years:"5 years",structure:"Residential Property",size:"Medium",products:"Beverages;Bread;Airtime;",payments:"Cash;",pos:"No",turnover:"< R5K",employees:"02",support:"Registration",fieldworker:"Done",score:9,eligible:true,gps:null,h_clean:"Yes",h_handwash:"Yes",h_animals:"No",h_floor:"No",h_expired:"No",c_citizen:"Yes",c_bank:"Yes",c_sars:"Yes",c_coa:"Yes",c_fixed:"Yes",c_6mo:"Yes",c_hygiene:"Yes",c_training:"Yes",c_growth:"Yes",obs:"The shop was in a good condition"},
];

const PROGRAMME_STATS = {
  total: 462,
  eligible: 244,
  withGPS: 108,
  kwadukuza: 160,
  ndwedwe: 151,
  mandeni: 98,
  maphumulo: 53,
  score9: 39,
  score8: 102,
  score7: 103,
  turnoverLow: 317,
  turnoverMid: 119,
  turnoverHigh: 26,
  totalWards: 57,
};

// ── Programme Constants ───────────────────────────────────────────────────────
const MUNIS = ["All","KwaDukuza","Ndwedwe","Mandeni","Maphumulo"];
const TURNOVER_BANDS = ["All","< R5K","R5K-R10K","> R10K"];
const SCORE_LABELS = ["Non-Compliant","Critical Gap","Critical Gap","Low","Low","Developing","Developing","Eligible","Eligible","Full Compliant"];
const SCORE_COLORS = ["#e05c5c","#e05c5c","#e05c5c","#e8973a","#e8973a","#e8973a","#d4a843","#4fa8d4","#4caf7d","#4caf7d"];

// ── Roles ────────────────────────────────────────────────────────────────────
const ROLES = {
  exec:   { label:"Executive",         color:"#9b72cf", pages:["dashboard","registry","map","analytics","compliance","nef"], canExport:true,  canEdit:true  },
  coord:  { label:"District Coord",    color:"#4fa8d4", pages:["dashboard","registry","map","analytics","compliance","nef"], canExport:true,  canEdit:true  },
  super:  { label:"Field Supervisor",  color:"#4caf7d", pages:["registry","map","profile"],                                  canExport:false, canEdit:true  },
  agent:  { label:"Field Agent",       color:"#4caf7d", pages:["registry","map","profile"],                                  canExport:false, canEdit:true,  mobileFirst:true },
  viewer: { label:"SEF / IDC Viewer",  color:"#e8973a", pages:["dashboard","registry","map","analytics"],                   canExport:true,  canEdit:false },
};

const DEMO_USERS = [
  {id:"YMS-EXCO-001", name:"Fundi Lamini",       role:"exec",   pin:"1111", avatar:"FL"},
  {id:"YMS-DC-001",   name:"Dolly YMS Coord",    role:"coord",  pin:"2222", avatar:"DC"},
  {id:"YMS-FS-001",   name:"Lungelo Supervisor", role:"super",  pin:"3333", avatar:"LS"},
  {id:"YMS-P-001",    name:"Thandeka Agent",     role:"agent",  pin:"4444", avatar:"TA"},
  {id:"SEF-VIEW-001", name:"SEF Representative", role:"viewer", pin:"5555", avatar:"SF"},
];

// ── CSS ───────────────────────────────────────────────────────────────────────
const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{background:#f0f5f0;color:#1a2e1a;font-family:'DM Sans',sans-serif;font-size:14px}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-thumb{background:#b8d4b8;border-radius:3px}
/* Layout */
.shell{display:flex;min-height:100vh}
.sb{width:220px;min-height:100vh;background:#1a2e1a;flex-shrink:0;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto;transition:transform .25s}
.main{flex:1;display:flex;flex-direction:column;min-width:0}
.topbar{height:52px;background:#fff;border-bottom:2px solid #e8f0e8;display:flex;align-items:center;padding:0 18px;gap:10px;position:sticky;top:0;z-index:100;flex-shrink:0}
.content{flex:1;padding:16px;overflow-y:auto}
/* Sidebar */
.slogo{padding:14px 14px 10px;border-bottom:1px solid #2d4a2d}
.snav{padding:4px 8px}
.shead{font-size:9px;color:#4a7a4a;text-transform:uppercase;letter-spacing:.12em;font-weight:700;padding:8px 8px 3px}
.sdiv{height:1px;background:#2d4a2d;margin:6px 10px}
.sfooter{margin-top:auto;padding:12px}
.ri{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:8px;cursor:pointer;font-size:13px;color:#7aaa7a;margin-bottom:1px;transition:all .15s}
.ri:hover{background:rgba(122,170,122,.12);color:#b8d4b8}
.ri.on{background:rgba(76,175,125,.18);color:#4caf7d;font-weight:600}
.sico{font-size:15px;width:20px;text-align:center;flex-shrink:0}
/* Panels */
.pn{background:#fff;border:1px solid #e0ebe0;border-radius:12px;overflow:hidden;margin-bottom:14px;box-shadow:0 1px 4px rgba(0,0,0,.04)}
.ph{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #e8f0e8;background:linear-gradient(135deg,#f6fbf6,#eef7ee);flex-wrap:wrap;gap:8px}
.pp{padding:14px 16px}
.pt{font-family:'Syne',sans-serif;font-weight:700;font-size:14px;color:#1a2e1a}
/* KPI */
.kg{display:grid;gap:10px;margin-bottom:14px}
.kg4{grid-template-columns:repeat(4,1fr)}
.kg5{grid-template-columns:repeat(5,1fr)}
.kc{background:#fff;border:1px solid #e0ebe0;border-radius:11px;padding:14px;box-shadow:0 1px 3px rgba(0,0,0,.04)}
.kl{font-size:10px;color:#6a8a6a;text-transform:uppercase;letter-spacing:.08em;margin-bottom:5px}
.kv{font-family:'Syne',sans-serif;font-weight:800;font-size:26px;color:#1a2e1a;line-height:1}
.ks{font-size:11px;color:#6a8a6a;margin-top:4px}
/* Progress */
.pw{height:5px;background:#e0ebe0;border-radius:3px;overflow:hidden}
.pb{height:100%;border-radius:3px;background:linear-gradient(90deg,#2e7a4f,#4caf7d);transition:width .4s}
/* Buttons */
.btn{background:rgba(46,122,79,.1);border:1px solid rgba(46,122,79,.25);color:#2e7a4f;border-radius:7px;padding:7px 14px;font-size:12px;cursor:pointer;font-weight:500;font-family:'DM Sans',sans-serif;transition:all .15s;white-space:nowrap}
.btn:hover{background:rgba(46,122,79,.18)}
.btng{background:rgba(76,175,125,.12)!important;border-color:rgba(76,175,125,.3)!important;color:#2e7a4f!important}
.btnb{background:linear-gradient(135deg,#2e7a4f,#4caf7d)!important;border:none!important;color:#fff!important}
.btnr{background:rgba(224,92,92,.08)!important;border-color:rgba(224,92,92,.2)!important;color:#e05c5c!important}
/* Badges */
.bx{display:inline-flex;align-items:center;padding:2px 8px;border-radius:10px;font-size:10px;font-weight:600;border:1px solid;white-space:nowrap}
.bx.g{background:rgba(76,175,125,.1);color:#2e7a4f;border-color:rgba(76,175,125,.3)}
.bx.o{background:rgba(232,151,58,.1);color:#c07820;border-color:rgba(232,151,58,.3)}
.bx.r{background:rgba(224,92,92,.1);color:#e05c5c;border-color:rgba(224,92,92,.25)}
.bx.b{background:rgba(46,122,79,.1);color:#2e7a4f;border-color:rgba(46,122,79,.25)}
/* Tabs */
.tabrow{display:flex;gap:3px;margin-bottom:14px;border-bottom:2px solid #e0ebe0;flex-wrap:wrap}
.tab{padding:8px 14px;border-radius:7px 7px 0 0;cursor:pointer;font-size:12px;font-weight:500;color:#6a8a6a;border:1px solid transparent;border-bottom:none;transition:all .15s}
.tab.on{color:#2e7a4f;background:#fff;border-color:#e0ebe0;border-bottom:2px solid #fff;margin-bottom:-2px;font-weight:600}
/* Grid */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px}
.g31{display:grid;grid-template-columns:2fr 1fr;gap:14px}
/* Form */
.fl{font-size:11px;color:#6a8a6a;text-transform:uppercase;letter-spacing:.07em;margin-bottom:4px}
.fi{width:100%;background:#f6fbf6;border:1px solid #d0e0d0;border-radius:7px;padding:9px 12px;color:#1a2e1a;font-size:13px;outline:none;box-sizing:border-box;font-family:'DM Sans',sans-serif}
.fi:focus{border-color:#4caf7d}
/* Score ring */
.score-ring{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1px;font-family:'Syne',sans-serif;flex-shrink:0}
/* Hamburger */
.hbg{display:none;flex-direction:column;gap:4px;background:none;border:none;cursor:pointer;padding:6px}
.hbg span{display:block;width:20px;height:2px;background:#1a2e1a;border-radius:2px}
/* Bottom nav */
.bnav{display:none;position:fixed;bottom:0;left:0;right:0;z-index:200;background:#fff;border-top:2px solid #e0ebe0;padding:4px 0 env(safe-area-inset-bottom,4px)}
.bni{display:flex;flex-direction:column;align-items:center;gap:2px;flex:1;padding:5px 4px;cursor:pointer;border:none;background:none;color:#6a8a6a;font-size:10px;font-family:'DM Sans',sans-serif}
.bni.on{color:#2e7a4f}
.bni span:first-child{font-size:18px}
/* Compliance grid */
.cgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.citem{background:#f6fbf6;border:1px solid #e0ebe0;border-radius:8px;padding:9px 11px;display:flex;align-items:center;gap:8px}
/* Hygiene grid */
.hgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px}
/* Map placeholder */
.mapbox{background:#e8f5e8;border:1px solid #c8e0c8;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;color:#4a7a4a;min-height:320px}
/* Table */
.tbl{width:100%;border-collapse:collapse}
.tbl th{background:#f0f7f0;font-size:11px;font-weight:700;color:#4a7a4a;padding:8px 12px;text-align:left;border-bottom:2px solid #e0ebe0;text-transform:uppercase;letter-spacing:.07em}
.tbl td{padding:9px 12px;border-bottom:1px solid #f0f5f0;font-size:12px;color:#1a2e1a;vertical-align:middle}
.tbl tr:hover td{background:#f6fbf6}
/* Overlay */
.overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:300;display:flex;align-items:flex-end}
.drawer{background:#fff;border-radius:20px 20px 0 0;padding:20px;width:100%;max-height:90vh;overflow-y:auto}
/* Login */
.login-wrap{min-height:100vh;background:#f0f5f0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px}
/* Responsive */
@media(max-width:768px){
  .sb{position:fixed;top:0;left:0;height:100vh;z-index:200;transform:translateX(-100%);box-shadow:4px 0 20px rgba(0,0,0,.15)}
  .sb.open{transform:translateX(0)}
  .main{padding-bottom:60px}
  .content{padding:10px}
  .hbg{display:flex}
  .bnav{display:flex}
  .kg4,.kg5{grid-template-columns:1fr 1fr}
  .g2,.g3,.g31{grid-template-columns:1fr}
  .topbar{padding:0 10px;gap:8px}
  .cgrid{grid-template-columns:1fr 1fr}
}
@media(min-width:769px){.bnav,.hbg{display:none!important}}
`;

// ── Helpers ───────────────────────────────────────────────────────────────────
const scoreColor = (s) => SCORE_COLORS[s] || "#6a8a6a";
const scoreBand = (s) => s >= 9 ? "g" : s >= 7 ? "b" : s >= 5 ? "o" : "r";
const scoreLbl = (s) => s >= 9 ? "Full Compliant" : s >= 7 ? "Eligible" : s >= 5 ? "Developing" : "Critical Gap";

function ScoreRing({score, size=56}) {
  const col = scoreColor(score);
  const pct = (score / 9) * 100;
  const r = (size/2) - 5;
  const circ = 2 * Math.PI * r;
  const dash = (pct/100) * circ;
  return (
    <div style={{width:size,height:size,position:"relative",flexShrink:0}}>
      <svg width={size} height={size} viewBox={"0 0 "+size+" "+size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e0ebe0" strokeWidth={4}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={4}
          strokeDasharray={dash+" "+(circ-dash)}
          strokeLinecap="round" transform={"rotate(-90 "+(size/2)+" "+(size/2)+")"}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",flexDirection:"column",
        alignItems:"center",justifyContent:"center"}}>
        <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:size<50?13:16,color:col,lineHeight:1}}>
          {score}/9
        </div>
      </div>
    </div>
  );
}

function CompBadge({val}) {
  const yes = val === "Yes";
  return (
    <span style={{fontSize:12, color: yes ? "#2e7a4f" : "#e05c5c", fontWeight:600}}>
      {yes ? "✓" : "✗"}
    </span>
  );
}

function MiniBar({value, max, color="#4caf7d"}) {
  return (
    <div className="pw" style={{height:6,marginTop:4}}>
      <div className="pb" style={{width:max?((value/max)*100)+"%":"0%",background:color}}/>
    </div>
  );
}

// ── Login Screen ──────────────────────────────────────────────────────────────
function LoginScreen({onLogin}) {
  const [sel, setSel] = useState(null);
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");

  const tryPin = (k) => {
    if (k === "X") { setPin(p => p.slice(0,-1)); setErr(""); return; }
    if (pin.length >= 4) return;
    const next = pin + k;
    setPin(next);
    if (next.length === 4) {
      if (next === sel.pin) { onLogin(sel); }
      else { setTimeout(() => { setPin(""); setErr("Incorrect PIN"); }, 300); }
    }
  };

  return (
    <div className="login-wrap">
      <style>{FONT}{CSS}</style>
      <div style={{marginBottom:28,textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:10,background:"#1a2e1a",
          borderRadius:12,padding:"10px 20px",marginBottom:10}}>
          <span style={{fontSize:22}}>🛒</span>
          <div>
            <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18,color:"#b8d4b8"}}>NotoBase</div>
            <div style={{fontSize:10,color:"#4a7a4a",letterSpacing:".1em"}}>ENTERPRISE ILEMBE · YMS x SEF</div>
          </div>
        </div>
        <div style={{fontSize:12,color:"#4a7a4a"}}>iLembe District · 462 Assessed Spaza Shops</div>
      </div>

      {!sel ? (
        <div style={{width:"100%",maxWidth:400}}>
          <div style={{fontSize:11,color:"#4a7a4a",textAlign:"center",marginBottom:10,
            textTransform:"uppercase",letterSpacing:".1em",fontWeight:700}}>Select account</div>
          {DEMO_USERS.map(u => {
            const col = ROLES[u.role].color;
            return (
              <div key={u.id} onClick={()=>{setSel(u);setPin("");setErr("");}}
                style={{display:"flex",alignItems:"center",gap:12,padding:"13px 16px",
                  background:"#fff",border:"1px solid #e0ebe0",borderRadius:12,
                  cursor:"pointer",marginBottom:8,boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
                <div style={{width:40,height:40,borderRadius:10,flexShrink:0,
                  background:col+"20",border:"2px solid "+col+"40",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:12,color:col}}>
                  {u.avatar}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600,fontSize:14,color:"#1a2e1a"}}>{u.name}</div>
                  <div style={{fontSize:11,color:"#6a8a6a"}}>{u.id} · {ROLES[u.role].label}</div>
                </div>
                <span className={"bx "+(u.role==="exec"?"b":u.role==="viewer"?"o":"g")} style={{fontSize:9}}>
                  {u.role.toUpperCase()}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{width:"100%",maxWidth:300,display:"flex",flexDirection:"column",alignItems:"center"}}>
          <button onClick={()=>{setSel(null);setPin("");setErr("");}}
            style={{alignSelf:"flex-start",background:"rgba(46,122,79,.1)",border:"1px solid rgba(46,122,79,.25)",
              color:"#2e7a4f",borderRadius:7,padding:"6px 12px",fontSize:12,cursor:"pointer",marginBottom:16}}>
            Back
          </button>
          <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:16,color:"#1a2e1a",marginBottom:3}}>
            {sel.name}
          </div>
          <div style={{fontSize:11,color:ROLES[sel.role].color,marginBottom:20}}>{ROLES[sel.role].label}</div>
          <div style={{display:"flex",gap:12,marginBottom:6}}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{width:16,height:16,borderRadius:"50%",
                background: i<pin.length ? "#4caf7d" : "transparent",
                border:"2px solid "+(i<pin.length?"#4caf7d":"#c8e0c8"),transition:"all .15s"}}/>
            ))}
          </div>
          {err && <div style={{fontSize:11,color:"#e05c5c",marginBottom:8}}>{err}</div>}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,width:"100%",marginTop:12}}>
            {["1","2","3","4","5","6","7","8","9","","0","X"].map((k,i) => (
              <button key={i} onClick={()=>k&&tryPin(k)} style={{
                height:54,borderRadius:10,fontSize:k==="X"?13:18,
                fontFamily:k==="X"?"DM Sans,sans-serif":"Syne,sans-serif",fontWeight:700,
                cursor:k?"pointer":"default",border:k?"1px solid #d0e0d0":"none",
                background:!k?"transparent":k==="X"?"rgba(224,92,92,.08)":"#fff",
                color:!k?"transparent":k==="X"?"#e05c5c":"#1a2e1a",
                boxShadow:k&&k!=="X"?"0 1px 4px rgba(0,0,0,.06)":"none",
              }}>
                {k==="X"?"DEL":k}
              </button>
            ))}
          </div>
          <div style={{marginTop:14,fontSize:10,color:"#aac8aa",textAlign:"center"}}>
            Demo PINs: Exec 1111 · Coord 2222 · Super 3333 · Agent 4444 · SEF 5555
          </div>
        </div>
      )}
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard({user}) {
  const role = ROLES[user.role];
  const total = PROGRAMME_STATS.total;
  const eligible = PROGRAMME_STATS.eligible;
  const withGPS = PROGRAMME_STATS.withGPS;
  const muniData = [
    {label:"KwaDukuza", v:PROGRAMME_STATS.kwadukuza, color:"#4caf7d"},
    {label:"Ndwedwe",   v:PROGRAMME_STATS.ndwedwe,   color:"#4fa8d4"},
    {label:"Mandeni",   v:PROGRAMME_STATS.mandeni,   color:"#d4a843"},
    {label:"Maphumulo", v:PROGRAMME_STATS.maphumulo,  color:"#9b72cf"},
  ];
  const scoreData = [
    {label:"Full Compliant (9)", v:PROGRAMME_STATS.score9, color:"#4caf7d"},
    {label:"Eligible (7-8)",     v:PROGRAMME_STATS.score8+PROGRAMME_STATS.score7, color:"#4fa8d4"},
    {label:"Developing (5-6)",   v:(PROGRAMME_STATS.total - PROGRAMME_STATS.eligible - PROGRAMME_STATS.score9 - 218 + PROGRAMME_STATS.score9), color:"#d4a843"},
  ];

  return (
    <div>
      {/* Welcome banner */}
      <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:12,
        padding:"18px 22px",marginBottom:16,display:"flex",alignItems:"center",
        justifyContent:"space-between",flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:20,color:"#b8d4b8",marginBottom:4}}>
            Enterprise iLembe · NotoBase
          </div>
          <div style={{fontSize:13,color:"#7aaa7a"}}>
            YMS x SEF Programme · iLembe District Municipality
          </div>
          <div style={{fontSize:11,color:"#4a7a4a",marginTop:3}}>
            Workstream A · 462 Spaza Shops Assessed · {PROGRAMME_STATS.totalWards} Wards
          </div>
        </div>
        <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
          <span className="bx g">SEF Active</span>
          <span className="bx b">{PROGRAMME_STATS.totalWards} Wards</span>
          <span style={{fontSize:11,color:"#7aaa7a"}}>Logged in as {user.name}</span>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="kg kg5" style={{marginBottom:16}}>
        {[
          {l:"Total Assessed",    v:total,    sub:"iLembe district", c:"#1a2e1a"},
          {l:"NEF Eligible",      v:eligible, sub:`${Math.round(eligible/total*100)}% of total`, c:"#4caf7d"},
          {l:"GPS Mapped",        v:withGPS,  sub:`${Math.round(withGPS/total*100)}% mapped`, c:"#4fa8d4"},
          {l:"Full Compliant",    v:PROGRAMME_STATS.score9, sub:"Score 9/9", c:"#2e7a4f"},
          {l:"Wards Covered",     v:PROGRAMME_STATS.totalWards, sub:"4 municipalities", c:"#d4a843"},
        ].map(k => (
          <div key={k.l} className="kc">
            <div className="kl">{k.l}</div>
            <div className="kv" style={{color:k.c,fontSize:28}}>{k.v}</div>
            <div className="ks">{k.sub}</div>
            <MiniBar value={k.v} max={total} color={k.c}/>
          </div>
        ))}
      </div>

      <div className="g2">
        {/* Municipality breakdown */}
        <div className="pn">
          <div className="ph"><div className="pt">By Municipality</div></div>
          <div className="pp">
            {muniData.map(m => (
              <div key={m.label} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,fontWeight:500,color:"#1a2e1a"}}>{m.label}</span>
                  <span style={{fontSize:12,color:"#6a8a6a"}}>{m.v} shops · {Math.round(m.v/total*100)}%</span>
                </div>
                <div className="pw" style={{height:8}}>
                  <div className="pb" style={{width:(m.v/total*100)+"%",background:m.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance pipeline */}
        <div className="pn">
          <div className="ph"><div className="pt">Compliance Pipeline</div></div>
          <div className="pp">
            {[
              {l:"Full Compliant (9/9)",   v:PROGRAMME_STATS.score9,  c:"#4caf7d"},
              {l:"Eligible (7-8/9)",       v:PROGRAMME_STATS.score8+PROGRAMME_STATS.score7, c:"#4fa8d4"},
              {l:"Developing (5-6/9)",     v:182,  c:"#d4a843"},
              {l:"Critical Gap (1-4/9)",   v:36,   c:"#e05c5c"},
            ].map(s => (
              <div key={s.l} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,fontWeight:500,color:"#1a2e1a"}}>{s.l}</span>
                  <span style={{fontSize:12,color:"#6a8a6a"}}>{s.v}</span>
                </div>
                <div className="pw" style={{height:8}}>
                  <div className="pb" style={{width:(s.v/total*100)+"%",background:s.c}}/>
                </div>
              </div>
            ))}
            <div style={{marginTop:14,paddingTop:12,borderTop:"1px solid #e8f0e8",
              display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <span style={{fontSize:12,color:"#4a7a4a",fontWeight:600}}>NEF-ready pipeline</span>
              <span style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:20,color:"#4caf7d"}}>
                {eligible}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Turnover distribution */}
      <div className="pn">
        <div className="ph"><div className="pt">Turnover Distribution</div></div>
        <div className="pp">
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
            {[
              {band:"< R5K",     v:PROGRAMME_STATS.turnoverLow,  c:"#e8973a", sub:"Micro / subsistence"},
              {band:"R5K-R10K",  v:PROGRAMME_STATS.turnoverMid,  c:"#4fa8d4", sub:"Growth potential"},
              {band:"> R10K",    v:PROGRAMME_STATS.turnoverHigh,  c:"#4caf7d", sub:"Established"},
            ].map(t => (
              <div key={t.band} style={{background:t.c+"10",border:"1px solid "+t.c+"30",
                borderRadius:9,padding:"12px 14px",textAlign:"center"}}>
                <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:26,color:t.c}}>{t.v}</div>
                <div style={{fontWeight:700,fontSize:13,color:"#1a2e1a",marginTop:2}}>{t.band}</div>
                <div style={{fontSize:11,color:"#6a8a6a",marginTop:2}}>{t.sub}</div>
                <div style={{fontSize:10,color:t.c,marginTop:4}}>{Math.round(t.v/total*100)}% of total</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent assessments from sample data */}
      <div className="pn">
        <div className="ph">
          <div className="pt">Recent Assessments</div>
          <span className="bx b">Live sample · {SHOPS.length} shown</span>
        </div>
        <div className="pp" style={{padding:0}}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Store</th><th>Municipality</th><th>Ward</th>
                <th>Turnover</th><th>Score</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {SHOPS.slice(0,12).map(s => (
                <tr key={s.id}>
                  <td>
                    <div style={{fontWeight:600,fontSize:12}}>{s.store}</div>
                    <div style={{fontSize:10,color:"#6a8a6a"}}>{s.owner}</div>
                  </td>
                  <td style={{fontSize:12}}>{s.municipality}</td>
                  <td style={{fontSize:12}}>Ward {s.ward}</td>
                  <td style={{fontSize:12}}>{s.turnover}</td>
                  <td>
                    <span className={"bx "+scoreBand(s.score)} style={{fontSize:10}}>
                      {s.score}/9
                    </span>
                  </td>
                  <td>
                    <span className={"bx "+(s.eligible?"g":"o")} style={{fontSize:10}}>
                      {s.eligible?"Eligible":"Developing"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Shop Registry ─────────────────────────────────────────────────────────────
function Registry({user, onSelectShop}) {
  const [search, setSearch] = useState("");
  const [muni, setMuni] = useState("All");
  const [turnover, setTurnover] = useState("All");
  const [eligible, setEligible] = useState("All");
  const [sort, setSort] = useState("score");

  const filtered = useMemo(() => {
    let list = SHOPS.filter(s => {
      if (muni !== "All" && s.municipality !== muni) return false;
      if (turnover !== "All" && s.turnover !== turnover) return false;
      if (eligible === "Eligible" && !s.eligible) return false;
      if (eligible === "Developing" && s.eligible) return false;
      if (search) {
        const q = search.toLowerCase();
        return s.store.toLowerCase().includes(q) || s.owner.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) || s.ward.includes(q) || s.address.toLowerCase().includes(q);
      }
      return true;
    });
    if (sort === "score") list = [...list].sort((a,b) => b.score - a.score);
    else if (sort === "name") list = [...list].sort((a,b) => a.store.localeCompare(b.store));
    else if (sort === "ward") list = [...list].sort((a,b) => (parseInt(a.ward)||0) - (parseInt(b.ward)||0));
    return list;
  }, [search, muni, turnover, eligible, sort]);

  return (
    <div>
      {/* Filters */}
      <div className="pn" style={{marginBottom:14}}>
        <div className="pp" style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)}
            placeholder="Search store, owner, ID, ward..."
            style={{...{background:"#f6fbf6",border:"1px solid #d0e0d0",borderRadius:7,
              padding:"8px 12px",fontSize:12,flex:1,minWidth:200,outline:"none",
              fontFamily:"DM Sans,sans-serif",color:"#1a2e1a"}}}/>
          {[
            {label:"Municipality",  val:muni,     set:setMuni,     opts:MUNIS},
            {label:"Turnover",      val:turnover, set:setTurnover, opts:TURNOVER_BANDS},
            {label:"Status",        val:eligible, set:setEligible, opts:["All","Eligible","Developing"]},
            {label:"Sort",          val:sort,     set:setSort,     opts:["score","name","ward"]},
          ].map(f => (
            <select key={f.label} value={f.val} onChange={e=>f.set(e.target.value)}
              style={{background:"#f6fbf6",border:"1px solid #d0e0d0",borderRadius:7,
                padding:"8px 12px",fontSize:12,cursor:"pointer",outline:"none",color:"#1a2e1a"}}>
              {f.opts.map(o => <option key={o}>{o}</option>)}
            </select>
          ))}
          <span style={{fontSize:11,color:"#6a8a6a",whiteSpace:"nowrap"}}>{filtered.length} shown (of 462 total)</span>
        </div>
      </div>

      {/* Shop cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:10}}>
        {filtered.map(s => (
          <div key={s.id} onClick={()=>onSelectShop(s)}
            style={{background:"#fff",border:"1px solid #e0ebe0",borderRadius:11,
              padding:14,cursor:"pointer",transition:"all .15s",
              boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:10}}>
              <ScoreRing score={s.score} size={52}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:13,
                  color:"#1a2e1a",marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                  {s.store}
                </div>
                <div style={{fontSize:11,color:"#6a8a6a"}}>{s.owner}</div>
                <div style={{fontSize:10,color:"#4a7a4a",marginTop:2}}>{s.id}</div>
              </div>
              <span className={"bx "+(s.eligible?"g":"o")} style={{fontSize:9,flexShrink:0}}>
                {s.eligible?"Eligible":"Developing"}
              </span>
            </div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
              <span className="bx b" style={{fontSize:9}}>{s.municipality}</span>
              <span className="bx b" style={{fontSize:9}}>Ward {s.ward}</span>
              <span className="bx b" style={{fontSize:9}}>{s.turnover}</span>
              {s.gps && <span className="bx g" style={{fontSize:9}}>GPS</span>}
            </div>
            <div style={{fontSize:11,color:"#6a8a6a",display:"flex",gap:12,flexWrap:"wrap"}}>
              <span>{s.structure} · {s.size}</span>
              <span>{s.employees} emp</span>
              {s.support && <span>Needs: {s.support}</span>}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{textAlign:"center",padding:40,color:"#6a8a6a",fontSize:14}}>
          No shops match your filters.
        </div>
      )}
    </div>
  );
}

// ── Shop Profile ──────────────────────────────────────────────────────────────
function ShopProfile({shop, onBack}) {
  const [tab, setTab] = useState("overview");
  const col = scoreColor(shop.score);

  const compItems = [
    {k:"c_citizen", l:"SA Citizen + Valid ID"},
    {k:"c_bank",    l:"Bank Account"},
    {k:"c_sars",    l:"SARS Tax Number"},
    {k:"c_coa",     l:"Municipal COA"},
    {k:"c_fixed",   l:"Fixed Structure"},
    {k:"c_6mo",     l:"6+ Months Operating"},
    {k:"c_hygiene", l:"Hygiene Standards"},
    {k:"c_training",l:"Willing to Train"},
    {k:"c_growth",  l:"Growth Potential"},
  ];

  const hygieneItems = [
    {k:"h_clean",    l:"Overall Cleanliness"},
    {k:"h_handwash", l:"Hand Washing"},
    {k:"h_animals",  l:"No Animals on Premises", invert:true},
    {k:"h_floor",    l:"No Food on Floor", invert:true},
    {k:"h_expired",  l:"No Expired Products", invert:true},
  ];

  return (
    <div>
      {/* Header */}
      <div style={{background:"#fff",border:"1px solid #e0ebe0",borderRadius:12,
        padding:"16px 20px",marginBottom:14,boxShadow:"0 1px 4px rgba(0,0,0,.04)"}}>
        <div style={{display:"flex",alignItems:"flex-start",gap:14,flexWrap:"wrap"}}>
          <button onClick={onBack} className="btn" style={{flexShrink:0}}>Back</button>
          <ScoreRing score={shop.score} size={64}/>
          <div style={{flex:1,minWidth:200}}>
            <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:4}}>
              <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:20,color:"#1a2e1a"}}>
                {shop.store}
              </div>
              <span className={"bx "+(shop.eligible?"g":"o")}>{shop.eligible?"NEF Eligible":"Developing"}</span>
              <span style={{fontSize:11,color:"#6a8a6a",fontFamily:"monospace"}}>{shop.id}</span>
            </div>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",fontSize:12,color:"#4a7a4a"}}>
              <span>Owner: <strong>{shop.owner}</strong></span>
              <span>{shop.phone}</span>
              <span>{shop.address}</span>
            </div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:6}}>
              <span className="bx b">{shop.municipality}</span>
              <span className="bx b">Ward {shop.ward}</span>
              <span className="bx b">{shop.structure} · {shop.size}</span>
              <span className="bx b">{shop.years}</span>
              {shop.gps && <span className="bx g">GPS: {shop.gps}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="tabrow">
        {[{k:"overview",l:"Overview"},{k:"compliance",l:"Compliance"},{k:"hygiene",l:"Hygiene"},
          {k:"business",l:"Business"},{k:"report",l:"Report"}].map(t => (
          <div key={t.k} className={"tab"+(tab===t.k?" on":"")} onClick={()=>setTab(t.k)}>{t.l}</div>
        ))}
      </div>

      {tab==="overview" && (
        <div>
          <div className="g2">
            <div className="pn">
              <div className="ph"><div className="pt">Business Details</div></div>
              <div className="pp">
                {[
                  ["Store",         shop.store],
                  ["Owner",         shop.owner],
                  ["Phone",         shop.phone],
                  ["Address",       shop.address],
                  ["Municipality",  shop.municipality],
                  ["Ward",          shop.ward],
                  ["Structure",     shop.structure],
                  ["Size",          shop.size],
                  ["Years Trading", shop.years],
                  ["Employees",     shop.employees],
                  ["Turnover",      shop.turnover],
                  ["Fieldworker",   shop.fieldworker],
                ].map(([l,v]) => (
                  <div key={l} style={{display:"flex",justifyContent:"space-between",
                    padding:"6px 0",borderBottom:"1px solid #f0f5f0"}}>
                    <span style={{fontSize:11,color:"#6a8a6a",textTransform:"uppercase",letterSpacing:".06em"}}>{l}</span>
                    <span style={{fontSize:12,color:"#1a2e1a",fontWeight:500,textAlign:"right",maxWidth:"60%"}}>{v||"-"}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              {/* Score summary */}
              <div className="pn" style={{marginBottom:14}}>
                <div className="ph"><div className="pt">Compliance Score</div></div>
                <div className="pp" style={{textAlign:"center"}}>
                  <ScoreRing score={shop.score} size={80}/>
                  <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18,
                    color:col,marginTop:8}}>{scoreLbl(shop.score)}</div>
                  <div style={{fontSize:11,color:"#6a8a6a",marginTop:4}}>
                    {shop.score} of 9 criteria met
                  </div>
                  <div style={{marginTop:12}}>
                    <div className="pw" style={{height:8}}>
                      <div className="pb" style={{width:(shop.score/9*100)+"%",background:col}}/>
                    </div>
                  </div>
                </div>
              </div>
              {/* Quick compliance */}
              <div className="pn">
                <div className="ph"><div className="pt">Quick Compliance</div></div>
                <div className="pp">
                  <div className="cgrid">
                    {compItems.map(ci => (
                      <div key={ci.k} className="citem">
                        <CompBadge val={shop[ci.k]}/>
                        <span style={{fontSize:11,color:"#1a2e1a",lineHeight:1.3}}>{ci.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {shop.obs && (
            <div className="pn">
              <div className="ph"><div className="pt">YMS Observations</div></div>
              <div className="pp">
                <div style={{fontSize:13,color:"#2a4a2a",lineHeight:1.7,fontStyle:"italic"}}>
                  "{shop.obs}"
                </div>
                <div style={{fontSize:11,color:"#6a8a6a",marginTop:8}}>Fieldworker: {shop.fieldworker}</div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab==="compliance" && (
        <div className="pn">
          <div className="ph">
            <div className="pt">NEF Compliance Checklist</div>
            <span className={"bx "+(shop.eligible?"g":"o")}>{shop.score}/9 criteria</span>
          </div>
          <div className="pp">
            <div style={{background:shop.eligible?"rgba(76,175,125,.07)":"rgba(232,151,58,.07)",
              border:"1px solid "+(shop.eligible?"rgba(76,175,125,.2)":"rgba(232,151,58,.2)"),
              borderRadius:8,padding:"10px 14px",marginBottom:16,fontSize:13,
              color:shop.eligible?"#2e7a4f":"#c07820",fontWeight:600}}>
              {shop.eligible
                ? "This shop meets the minimum 7/9 NEF eligibility criteria."
                : "This shop does not yet meet the 7/9 minimum. Intervention needed."}
            </div>
            {compItems.map(ci => {
              const yes = shop[ci.k] === "Yes";
              return (
                <div key={ci.k} style={{display:"flex",alignItems:"center",gap:12,
                  padding:"11px 14px",borderRadius:8,marginBottom:6,
                  background:yes?"rgba(76,175,125,.05)":"rgba(224,92,92,.04)",
                  border:"1px solid "+(yes?"rgba(76,175,125,.15)":"rgba(224,92,92,.12)")}}>
                  <div style={{width:28,height:28,borderRadius:"50%",flexShrink:0,
                    background:yes?"rgba(76,175,125,.15)":"rgba(224,92,92,.1)",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:14,fontWeight:700,color:yes?"#2e7a4f":"#e05c5c"}}>
                    {yes?"✓":"✗"}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500,color:"#1a2e1a"}}>{ci.l}</div>
                    <div style={{fontSize:11,color:yes?"#4a7a4a":"#c05050",marginTop:2}}>
                      {yes?"Criterion met":"Criterion not met - requires intervention"}
                    </div>
                  </div>
                  <span className={"bx "+(yes?"g":"r")} style={{fontSize:10}}>{yes?"Pass":"Fail"}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab==="hygiene" && (
        <div className="pn">
          <div className="ph"><div className="pt">Hygiene Assessment</div></div>
          <div className="pp">
            {hygieneItems.map(hi => {
              const raw = shop[hi.k];
              const pass = hi.invert ? raw === "No" : raw === "Yes";
              return (
                <div key={hi.k} style={{display:"flex",alignItems:"center",gap:12,
                  padding:"11px 14px",borderRadius:8,marginBottom:6,
                  background:pass?"rgba(76,175,125,.05)":"rgba(224,92,92,.04)",
                  border:"1px solid "+(pass?"rgba(76,175,125,.15)":"rgba(224,92,92,.12)")}}>
                  <div style={{width:28,height:28,borderRadius:"50%",flexShrink:0,
                    background:pass?"rgba(76,175,125,.15)":"rgba(224,92,92,.1)",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:14,color:pass?"#2e7a4f":"#e05c5c",fontWeight:700}}>
                    {pass?"✓":"✗"}
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:500,color:"#1a2e1a"}}>{hi.l}</div>
                    <div style={{fontSize:11,color:"#6a8a6a",marginTop:1}}>
                      Recorded: <strong>{raw}</strong>
                    </div>
                  </div>
                  <span className={"bx "+(pass?"g":"r")} style={{fontSize:10}}>{pass?"Pass":"Fail"}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab==="business" && (
        <div>
          <div className="g2">
            <div className="pn">
              <div className="ph"><div className="pt">Products & Storage</div></div>
              <div className="pp">
                {shop.products.split(";").filter(Boolean).map(p => (
                  <div key={p} style={{display:"flex",alignItems:"center",gap:8,
                    padding:"6px 0",borderBottom:"1px solid #f0f5f0"}}>
                    <span style={{color:"#4caf7d",fontWeight:700}}>+</span>
                    <span style={{fontSize:12,color:"#1a2e1a"}}>{p.trim()}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="pn">
              <div className="ph"><div className="pt">Operations</div></div>
              <div className="pp">
                {[
                  ["Payments",      shop.payments],
                  ["POS System",    shop.pos],
                  ["Orders From",   shop.orderFrom],
                  ["Deliveries",    shop.deliveries],
                  ["CIPC Reg",      shop.cipc],
                  ["Bank Account",  shop.bank],
                  ["COA Food",      shop.coa],
                  ["Support Needed",shop.support],
                ].map(([l,v]) => (
                  <div key={l} style={{display:"flex",justifyContent:"space-between",
                    padding:"6px 0",borderBottom:"1px solid #f0f5f0"}}>
                    <span style={{fontSize:11,color:"#6a8a6a",textTransform:"uppercase",letterSpacing:".06em"}}>{l}</span>
                    <span style={{fontSize:12,color:"#1a2e1a",fontWeight:500}}>{v||"-"}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab==="report" && (
        <div className="pn">
          <div className="ph">
            <div className="pt">Assessment Report - {shop.store}</div>
            <button className="btn">Export PDF</button>
          </div>
          <div className="pp">
            <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",
              borderRadius:8,padding:"14px 18px",marginBottom:16}}>
              <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:15,color:"#b8d4b8",marginBottom:3}}>
                NotoBase - SEF Enterprise iLembe
              </div>
              <div style={{fontSize:11,color:"#7aaa7a"}}>
                Shop Assessment Report - YMS x SEF Programme
              </div>
            </div>
            {[
              {title:"1. Shop Identity", rows:[
                ["ID", shop.id], ["Store Name", shop.store], ["Owner", shop.owner],
                ["Phone", shop.phone], ["Address", shop.address],
                ["Municipality", shop.municipality], ["Ward", "Ward "+shop.ward],
                ["GPS", shop.gps||"Not captured"],
              ]},
              {title:"2. Business Profile", rows:[
                ["Structure", shop.structure], ["Size", shop.size],
                ["Years Operating", shop.years], ["Employees", shop.employees],
                ["Monthly Turnover", shop.turnover], ["CIPC Registered", shop.cipc],
                ["Bank Account", shop.bank], ["Municipal COA", shop.coa],
              ]},
              {title:"3. Compliance Score", rows:[
                ["Total Score", shop.score+"/9"], ["Status", scoreLbl(shop.score)],
                ["NEF Eligible", shop.eligible?"Yes":"No"],
              ]},
              {title:"4. Support Required", rows:[
                ["Support Needed", shop.support],
                ["YMS Observations", shop.obs||"None"],
                ["Assessed By", shop.fieldworker],
              ]},
            ].map(sec => (
              <div key={sec.title} style={{marginBottom:16}}>
                <div style={{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:12,
                  color:"#2e7a4f",marginBottom:8,paddingBottom:5,
                  borderBottom:"1px solid #e0ebe0"}}>{sec.title}</div>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <tbody>
                    {sec.rows.map(([l,v]) => (
                      <tr key={l}>
                        <td style={{padding:"5px 10px",fontSize:11,color:"#6a8a6a",
                          background:"#f6fbf6",width:"35%",borderBottom:"1px solid #eef4ee"}}>{l}</td>
                        <td style={{padding:"5px 10px",fontSize:12,color:"#1a2e1a",
                          borderBottom:"1px solid #eef4ee"}}>{v||"-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── GIS Map ───────────────────────────────────────────────────────────────────
function GISMap({onSelectShop}) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [filter, setFilter] = useState("All");
  const [tileMode, setTileMode] = useState("street");

  const tiles = {
    street:    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    satellite: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  };

  useEffect(() => {
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css"; link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
      document.head.appendChild(link);
    }
    const init = () => {
      if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; }
      const map = window.L.map(mapRef.current, {center:[-29.3, 31.0], zoom:10});
      mapInstance.current = map;
      window.L.tileLayer(tiles[tileMode]).addTo(map);
      const shops = filter === "All" ? SHOPS.filter(s=>s.gps) :
        filter === "Eligible" ? SHOPS.filter(s=>s.gps&&s.eligible) :
        SHOPS.filter(s=>s.gps&&!s.eligible);
      shops.forEach(s => {
        const [lat,lng] = s.gps.split(",").map(Number);
        const col = s.eligible ? "#4caf7d" : s.score >= 5 ? "#d4a843" : "#e05c5c";
        const icon = window.L.divIcon({
          className:"",
          html:`<div style="width:13px;height:13px;border-radius:50%;background:${col};border:2.5px solid #fff;box-shadow:0 0 6px ${col}88;cursor:pointer;"></div>`,
          iconSize:[13,13], iconAnchor:[6,6]
        });
        const marker = window.L.marker([lat,lng],{icon});
        marker.bindPopup(`<div style="font-family:'DM Sans',sans-serif;min-width:160px;font-size:12px">
          <b style="font-size:13px">${s.store}</b><br>
          ${s.owner} · Ward ${s.ward}<br>
          ${s.municipality} · ${s.turnover}<br>
          <b style="color:${col}">Score: ${s.score}/9 - ${scoreLbl(s.score)}</b>
        </div>`, {maxWidth:220});
        marker.addTo(map);
      });
    };
    if (window.L) { init(); }
    else {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
      script.onload = init;
      document.head.appendChild(script);
    }
    return () => { if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; } };
  }, [filter, tileMode]);

  const gpsShops = SHOPS.filter(s=>s.gps);
  return (
    <div>
      <div className="pn" style={{marginBottom:12}}>
        <div className="pp" style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:"#1a2e1a"}}>
            {gpsShops.length} shops mapped of 462 total
          </span>
          {["All","Eligible","Developing"].map(f => (
            <button key={f} onClick={()=>setFilter(f)}
              className={"btn"+(filter===f?" btnb":"")}>
              {f}
            </button>
          ))}
          {["street","satellite"].map(t => (
            <button key={t} onClick={()=>setTileMode(t)}
              className={"btn"+(tileMode===t?" btng":"")}>
              {t==="street"?"Street":"Satellite"}
            </button>
          ))}
          <div style={{display:"flex",gap:10,marginLeft:"auto",alignItems:"center"}}>
            <span style={{width:10,height:10,borderRadius:"50%",background:"#4caf7d",display:"inline-block"}}/>
            <span style={{fontSize:11,color:"#6a8a6a"}}>Eligible</span>
            <span style={{width:10,height:10,borderRadius:"50%",background:"#d4a843",display:"inline-block"}}/>
            <span style={{fontSize:11,color:"#6a8a6a"}}>Developing</span>
            <span style={{width:10,height:10,borderRadius:"50%",background:"#e05c5c",display:"inline-block"}}/>
            <span style={{fontSize:11,color:"#6a8a6a"}}>Critical</span>
          </div>
        </div>
      </div>
      <div ref={mapRef} style={{height:520,borderRadius:12,border:"1px solid #e0ebe0",overflow:"hidden"}}/>
    </div>
  );
}

// ── Analytics ─────────────────────────────────────────────────────────────────
function Analytics() {
  const [muni, setMuni] = useState("All");
  const filtered = muni === "All" ? SHOPS : SHOPS.filter(s=>s.municipality===muni);

  const byScore = Array.from({length:10},(_,i)=>({
    s:i, v:filtered.filter(s=>s.score===i).length
  }));
  const byMuni = MUNIS.slice(1).map(m=>({
    l:m, v:SHOPS.filter(s=>s.municipality===m).length,
    eligible:SHOPS.filter(s=>s.municipality===m&&s.eligible).length
  }));
  const byTurnover = TURNOVER_BANDS.slice(1).map(t=>({
    l:t, v:filtered.filter(s=>s.turnover===t).length
  }));
  const maxScore = Math.max(...byScore.map(b=>b.v),1);
  const maxMuni = Math.max(...byMuni.map(b=>b.v),1);

  return (
    <div>
      <div className="pn" style={{marginBottom:14}}>
        <div className="pp" style={{display:"flex",gap:8,alignItems:"center"}}>
          <span style={{fontSize:12,fontWeight:600,color:"#1a2e1a"}}>Filter by Municipality:</span>
          {MUNIS.map(m => (
            <button key={m} onClick={()=>setMuni(m)} className={"btn"+(muni===m?" btnb":"")}>
              {m}
            </button>
          ))}
          <span style={{fontSize:11,color:"#6a8a6a",marginLeft:"auto"}}>{filtered.length} shops</span>
        </div>
      </div>

      <div className="g2">
        {/* Score distribution */}
        <div className="pn">
          <div className="ph"><div className="pt">Compliance Score Distribution</div></div>
          <div className="pp">
            {byScore.map(b => (
              <div key={b.s} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                <span style={{fontSize:11,color:"#6a8a6a",width:24,textAlign:"right"}}>{b.s}/9</span>
                <div style={{flex:1,height:20,background:"#f0f5f0",borderRadius:4,overflow:"hidden"}}>
                  <div style={{height:"100%",width:(b.v/maxScore*100)+"%",
                    background:scoreColor(b.s),borderRadius:4,
                    display:"flex",alignItems:"center",paddingLeft:6,
                    fontSize:10,color:"#fff",fontWeight:700,minWidth:b.v>0?24:0}}>
                    {b.v>0?b.v:""}
                  </div>
                </div>
                <span style={{fontSize:11,color:"#6a8a6a",width:24}}>{b.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* By municipality */}
        <div className="pn">
          <div className="ph"><div className="pt">Eligible vs Total by Municipality</div></div>
          <div className="pp">
            {byMuni.map(m => (
              <div key={m.l} style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,fontWeight:600,color:"#1a2e1a"}}>{m.l}</span>
                  <span style={{fontSize:11,color:"#6a8a6a"}}>
                    {m.eligible} eligible / {m.v} total
                  </span>
                </div>
                <div style={{height:10,background:"#f0f5f0",borderRadius:5,overflow:"hidden",position:"relative"}}>
                  <div style={{position:"absolute",height:"100%",
                    width:(m.v/maxMuni*100)+"%",background:"#d0e8d0",borderRadius:5}}/>
                  <div style={{position:"absolute",height:"100%",
                    width:(m.eligible/maxMuni*100)+"%",background:"#4caf7d",borderRadius:5}}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Turnover */}
        <div className="pn">
          <div className="ph"><div className="pt">Turnover Bands</div></div>
          <div className="pp">
            {byTurnover.map((t,i) => (
              <div key={t.l} style={{display:"flex",alignItems:"center",gap:12,
                padding:"11px 14px",background:["rgba(232,151,58,.07)","rgba(79,168,212,.07)","rgba(76,175,125,.07)"][i],
                border:`1px solid ${["rgba(232,151,58,.2)","rgba(79,168,212,.2)","rgba(76,175,125,.2)"][i]}`,
                borderRadius:9,marginBottom:8}}>
                <div>
                  <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:24,
                    color:["#c07820","#1a6a9a","#2e7a4f"][i]}}>{t.v}</div>
                  <div style={{fontSize:11,color:"#6a8a6a"}}>{t.l}</div>
                </div>
                <div style={{flex:1}}>
                  <div className="pw" style={{height:8}}>
                    <div className="pb" style={{
                      width:(t.v/filtered.length*100)+"%",
                      background:["#e8973a","#4fa8d4","#4caf7d"][i]}}/>
                  </div>
                  <div style={{fontSize:10,color:"#6a8a6a",marginTop:3}}>
                    {Math.round(t.v/filtered.length*100)}% of filtered
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support needs */}
        <div className="pn">
          <div className="ph"><div className="pt">Support Needed</div></div>
          <div className="pp">
            {Object.entries(
              filtered.reduce((acc,s) => {
                const sup = s.support || "Not specified";
                acc[sup] = (acc[sup]||0)+1;
                return acc;
              }, {})
            ).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([sup,count]) => (
              <div key={sup} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"7px 0",borderBottom:"1px solid #f0f5f0"}}>
                <span style={{fontSize:12,color:"#1a2e1a"}}>{sup}</span>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:80,height:6,background:"#f0f5f0",borderRadius:3,overflow:"hidden"}}>
                    <div style={{height:"100%",width:(count/filtered.length*100)+"%",
                      background:"#4caf7d",borderRadius:3}}/>
                  </div>
                  <span style={{fontSize:11,color:"#6a8a6a",width:24,textAlign:"right"}}>{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── NEF Pipeline ─────────────────────────────────────────────────────────────
function NEFPipeline() {
  const eligible = SHOPS.filter(s=>s.eligible);
  const full = SHOPS.filter(s=>s.score===9);
  const [muni, setMuni] = useState("All");
  const filtered = muni==="All" ? eligible : eligible.filter(s=>s.municipality===muni);

  return (
    <div>
      <div style={{background:"linear-gradient(135deg,#1a2e1a,#2d4a2d)",borderRadius:12,
        padding:"16px 20px",marginBottom:16}}>
        <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:18,color:"#b8d4b8",marginBottom:4}}>
          NEF Eligibility Pipeline
        </div>
        <div style={{fontSize:12,color:"#7aaa7a"}}>
          Enterprise iLembe · Shops meeting minimum 7/9 compliance criteria
        </div>
      </div>
      <div className="kg kg4" style={{marginBottom:14}}>
        {[
          {l:"Total Eligible",     v:PROGRAMME_STATS.eligible, c:"#4caf7d"},
          {l:"Full Compliant 9/9", v:PROGRAMME_STATS.score9,   c:"#2e7a4f"},
          {l:"Eligible With GPS",  v:SHOPS.filter(s=>s.eligible&&s.gps).length, c:"#4fa8d4"},
          {l:"% of Assessed",      v:Math.round(PROGRAMME_STATS.eligible/PROGRAMME_STATS.total*100)+"%", c:"#d4a843"},
        ].map(k => (
          <div key={k.l} className="kc">
            <div className="kl">{k.l}</div>
            <div className="kv" style={{color:k.c}}>{k.v}</div>
          </div>
        ))}
      </div>
      <div className="pn">
        <div className="ph">
          <div className="pt">Eligible Shops ({filtered.length})</div>
          <div style={{display:"flex",gap:6}}>
            {MUNIS.map(m=>(
              <button key={m} onClick={()=>setMuni(m)} className={"btn"+(muni===m?" btnb":"")}>
                {m==="All"?"All":m.slice(0,4)}
              </button>
            ))}
          </div>
        </div>
        <div className="pp" style={{padding:0}}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Store</th><th>Owner</th><th>Municipality</th>
                <th>Ward</th><th>Score</th><th>Turnover</th><th>GPS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td><div style={{fontWeight:600,fontSize:12}}>{s.store}</div>
                      <div style={{fontSize:10,color:"#6a8a6a"}}>{s.id}</div></td>
                  <td style={{fontSize:12}}>{s.owner}</td>
                  <td style={{fontSize:12}}>{s.municipality}</td>
                  <td style={{fontSize:12}}>Ward {s.ward}</td>
                  <td><span className="bx g" style={{fontSize:10}}>{s.score}/9</span></td>
                  <td style={{fontSize:12}}>{s.turnover}</td>
                  <td>{s.gps
                    ? <span className="bx g" style={{fontSize:9}}>Mapped</span>
                    : <span className="bx o" style={{fontSize:9}}>No GPS</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── Loading Screen ────────────────────────────────────────────────────────────
const LOAD_STEPS = [
  {label:"Connecting to NotoBase",     icon:"🔗", dur:400},
  {label:"Loading Shop Registry",      icon:"🏪", dur:600},
  {label:"Processing Compliance Data", icon:"✅", dur:500},
  {label:"Mapping GIS Coordinates",    icon:"📍", dur:450},
  {label:"Building Analytics Engine",  icon:"📊", dur:400},
  {label:"Preparing NEF Pipeline",     icon:"📈", dur:350},
  {label:"Finalizing Console",         icon:"🛒", dur:300},
];

function LoadingScreen({user, onReady}) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const role = ROLES[user.role];

  useEffect(() => {
    let current = 0;
    const advance = () => {
      if (current >= LOAD_STEPS.length) {
        setProgress(100);
        setTimeout(() => setFadeOut(true), 300);
        setTimeout(() => onReady(), 700);
        return;
      }
      setStep(current);
      setProgress(Math.round(((current + 0.5) / LOAD_STEPS.length) * 100));
      current++;
      setTimeout(advance, LOAD_STEPS[current - 1].dur);
    };
    const t = setTimeout(advance, 200);
    return () => clearTimeout(t);
  }, []);

  const s = LOAD_STEPS[Math.min(step, LOAD_STEPS.length - 1)];

  return (
    <div style={{
      position:"fixed", inset:0, background:"#0d1f0d", zIndex:9999,
      display:"flex", alignItems:"center", justifyContent:"center",
      flexDirection:"column", transition:"opacity .4s",
      opacity: fadeOut ? 0 : 1,
    }}>
      <style>{FONT}{`
        @keyframes loadPulse { 0%,100%{opacity:.6} 50%{opacity:1} }
        @keyframes loadSpin { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
        @keyframes loadFadeUp { 0%{opacity:0;transform:translateY(8px)} 100%{opacity:1;transform:translateY(0)} }
        .load-step{animation:loadFadeUp .3s ease-out}
      `}</style>

      {/* Logo */}
      <div style={{marginBottom:36, textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:12,
          background:"rgba(184,212,184,.08)",border:"1px solid rgba(184,212,184,.15)",
          borderRadius:16,padding:"14px 24px",marginBottom:12}}>
          <span style={{fontSize:32}}>🛒</span>
          <div>
            <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:22,color:"#b8d4b8"}}>NotoBase</div>
            <div style={{fontSize:10,color:"#4a7a4a",letterSpacing:".12em"}}>ENTERPRISE ILEMBE · YMS x SEF</div>
          </div>
        </div>
      </div>

      {/* Spinner */}
      <div style={{width:56,height:56,marginBottom:24,position:"relative"}}>
        <div style={{
          width:56,height:56,borderRadius:"50%",
          border:"3px solid rgba(76,175,125,.15)",
          borderTopColor:"#4caf7d",
          animation:"loadSpin .8s linear infinite",
        }}/>
        <div style={{
          position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:20,
        }}>
          {s.icon}
        </div>
      </div>

      {/* Status */}
      <div className="load-step" key={step} style={{
        fontFamily:"'DM Sans',sans-serif",fontSize:14,color:"#b8d4b8",
        marginBottom:8,fontWeight:500,textAlign:"center",
      }}>
        {s.label}...
      </div>

      {/* Progress bar */}
      <div style={{width:280,marginBottom:16}}>
        <div style={{height:4,background:"rgba(184,212,184,.12)",borderRadius:3,overflow:"hidden"}}>
          <div style={{
            height:"100%",borderRadius:3,
            background:"linear-gradient(90deg,#2e7a4f,#4caf7d)",
            width:progress+"%",
            transition:"width .4s ease-out",
          }}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:6}}>
          <span style={{fontSize:10,color:"#4a7a4a"}}>{step + 1} of {LOAD_STEPS.length}</span>
          <span style={{fontSize:10,color:"#4a7a4a",fontFamily:"Syne,sans-serif",fontWeight:700}}>{progress}%</span>
        </div>
      </div>

      {/* Loaded items checklist */}
      <div style={{width:280}}>
        {LOAD_STEPS.slice(0, step).map((ls, i) => (
          <div key={i} style={{
            display:"flex",alignItems:"center",gap:8,padding:"3px 0",
            opacity:0.7,fontSize:11,color:"#7aaa7a",
          }}>
            <span style={{color:"#4caf7d",fontWeight:700,fontSize:12}}>✓</span>
            <span>{ls.label}</span>
          </div>
        ))}
      </div>

      {/* User info */}
      <div style={{position:"absolute",bottom:40,textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:8,
          background:role.color+"15",border:"1px solid "+role.color+"25",
          borderRadius:8,padding:"6px 14px"}}>
          <div style={{width:22,height:22,borderRadius:5,background:role.color+"30",
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:9,fontWeight:800,color:role.color,fontFamily:"Syne,sans-serif"}}>
            {user.avatar}
          </div>
          <span style={{fontSize:11,color:role.color,fontWeight:600}}>{user.name}</span>
          <span style={{fontSize:9,color:"#4a7a4a"}}>· {role.label}</span>
        </div>
        <div style={{fontSize:10,color:"#2d4a2d",marginTop:8}}>iLembe District · 462 Assessed Spaza Shops</div>
      </div>
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────
const NAV = [
  {section:"Programme",items:[
    {key:"dashboard", label:"Dashboard",    icon:"📊"},
    {key:"registry",  label:"Shop Registry",icon:"🏪"},
    {key:"map",       label:"GIS Map",       icon:"📍"},
  ]},
  {section:"Analysis",items:[
    {key:"analytics", label:"Analytics",    icon:"📈"},
    {key:"nef",       label:"NEF Pipeline", icon:"✅"},
  ]},
];

const TITLES = {
  dashboard:"Dashboard Overview", registry:"Shop Registry",
  map:"GIS Command Centre", analytics:"Analytics",
  nef:"NEF Eligibility Pipeline", profile:"Shop Profile",
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [selectedShop, setSelectedShop] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogin = (u) => {
    setUser(u);
    setLoading(true);
    if (ROLES[u.role].mobileFirst) setPage("registry");
  };

  if (!user) return <LoginScreen onLogin={handleLogin}/>;
  if (loading) return <LoadingScreen user={user} onReady={() => setLoading(false)}/>;

  const role = ROLES[user.role];
  const rc = role.color;
  const nav = NAV.map(sec=>({...sec,items:sec.items.filter(i=>role.pages.includes(i.key))})).filter(s=>s.items.length);

  const goPage = (p) => {
    if (role.pages.includes(p)) { setPage(p); setSelectedShop(null); setSidebarOpen(false); }
  };

  const selectShop = (shop) => { setSelectedShop(shop); setPage("profile"); setSidebarOpen(false); };

  const isAgent = user.role === "agent";

  return (
    <>
      <style>{FONT}{CSS}</style>

      {sidebarOpen && (
        <div onClick={()=>setSidebarOpen(false)}
          style={{position:"fixed",inset:0,background:"rgba(0,0,0,.45)",zIndex:199}}/>
      )}

      <div className="shell">
        {/* Sidebar */}
        <div className={"sb"+(sidebarOpen?" open":"")}>
          <div className="slogo">
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
              <span style={{fontSize:24}}>🛒</span>
              <div>
                <div style={{fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:15,color:"#b8d4b8"}}>NotoBase</div>
                <div style={{fontSize:9,color:"#4a7a4a",letterSpacing:".08em"}}>ENTERPRISE ILEMBE</div>
              </div>
            </div>
            <div style={{fontSize:10,color:"#4a7a4a"}}>YMS x SEF · iLembe District</div>
          </div>

          {/* User chip */}
          <div style={{padding:"8px 12px",borderBottom:"1px solid #2d4a2d"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,
              background:rc+"18",border:"1px solid "+rc+"30",borderRadius:8,padding:"7px 10px"}}>
              <div style={{width:28,height:28,borderRadius:7,background:rc+"30",
                border:"1.5px solid "+rc+"50",display:"flex",alignItems:"center",
                justifyContent:"center",fontFamily:"Syne,sans-serif",fontWeight:800,fontSize:10,color:rc}}>
                {user.avatar}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:600,color:"#b8d4b8",
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name.split(" ")[0]}</div>
                <div style={{fontSize:10,color:rc}}>{role.label}</div>
              </div>
            </div>
          </div>

          {nav.map(sec => (
            <div className="snav" key={sec.section}>
              <div className="shead">{sec.section}</div>
              {sec.items.map(item => (
                <div key={item.key} className={"ri"+((page===item.key||selectedShop&&item.key==="registry")?" on":"")}
                  onClick={()=>goPage(item.key)}>
                  <span className="sico">{item.icon}</span>
                  <span style={{flex:1}}>{item.label}</span>
                </div>
              ))}
              <div className="sdiv"/>
            </div>
          ))}

          <div className="sfooter">
            <div style={{fontSize:10,color:"#4a7a4a",marginBottom:8,textAlign:"center"}}>
              {SHOPS.length} of 462 shops loaded
            </div>
            <button onClick={()=>setUser(null)} style={{
              width:"100%",background:"rgba(224,92,92,.1)",border:"1px solid rgba(224,92,92,.2)",
              color:"#e05c5c",borderRadius:8,padding:"8px",fontSize:12,cursor:"pointer",
              fontFamily:"DM Sans,sans-serif"}}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Main */}
        <div className="main">
          <div className="topbar">
            <button className="hbg" onClick={()=>setSidebarOpen(!sidebarOpen)}>
              <span/><span/><span/>
            </button>
            <div style={{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:14,color:"#1a2e1a",flex:1}}>
              {selectedShop ? selectedShop.store : (TITLES[page]||page)}
            </div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <span className="bx b" style={{fontSize:10}}>iLembe · SEF</span>
              <div style={{display:"flex",alignItems:"center",gap:6,
                background:rc+"15",border:"1px solid "+rc+"25",borderRadius:8,
                padding:"4px 10px 4px 6px",cursor:"pointer"}}
                onClick={()=>setUser(null)} title="Sign out">
                <div style={{width:22,height:22,borderRadius:5,background:rc+"40",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:9,fontWeight:800,color:rc,fontFamily:"Syne,sans-serif"}}>
                  {user.avatar}
                </div>
                <span style={{fontSize:11,color:rc,fontWeight:600}}>{user.name.split(" ")[0]}</span>
              </div>
            </div>
          </div>

          <div className="content">
            {page==="dashboard" && role.pages.includes("dashboard") && <Dashboard user={user}/>}
            {page==="registry" && !selectedShop && role.pages.includes("registry") &&
              <Registry user={user} onSelectShop={selectShop}/>}
            {page==="map" && role.pages.includes("map") && <GISMap onSelectShop={selectShop}/>}
            {page==="analytics" && role.pages.includes("analytics") && <Analytics/>}
            {page==="nef" && role.pages.includes("nef") && <NEFPipeline/>}
            {selectedShop && <ShopProfile shop={selectedShop} onBack={()=>{setSelectedShop(null);setPage("registry");}}/>}
          </div>
        </div>
      </div>

      {/* Bottom nav - mobile */}
      {isAgent && (
        <nav className="bnav">
          {[{key:"registry",icon:"🏪",l:"Shops"},{key:"map",icon:"📍",l:"Map"}].map(item=>(
            <button key={item.key} className={"bni"+(page===item.key?" on":"")}
              onClick={()=>goPage(item.key)}>
              <span>{item.icon}</span><span>{item.l}</span>
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
