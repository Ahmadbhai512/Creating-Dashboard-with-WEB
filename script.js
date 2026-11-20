
// ==========================================
// GLOBAL MART INTERNATIONAL
// SALES ANALYTICS DASHBOARD
// ==========================================

// MONTHS

const months = [
 'Jan','Feb','Mar','Apr','May','Jun',
 'Jul','Aug','Sep','Oct','Nov','Dec'
];

// ==========================================
// COUNTRY DATA
// ==========================================

const countries = [

{
 name:'United States',
 code:'US',
 region:'North America',
 sales:1285000,
 profit:244150,
 orders:4280,
 customers:3120,
 city:['New York','Los Angeles','Chicago','Houston']
},

{
 name:'United Kingdom',
 code:'UK',
 region:'Europe',
 sales:965000,
 profit:202650,
 orders:3210,
 customers:2380,
 city:['London','Manchester','Birmingham']
},

{
 name:'Germany',
 code:'DE',
 region:'Europe',
 sales:842000,
 profit:160000,
 orders:2890,
 customers:2110,
 city:['Berlin','Munich','Hamburg']
},

{
 name:'United Arab Emirates',
 code:'AE',
 region:'Middle East',
 sales:735000,
 profit:161700,
 orders:2140,
 customers:1620,
 city:['Dubai','Abu Dhabi','Sharjah']
},

{
 name:'Pakistan',
 code:'PK',
 region:'South Asia',
 sales:625000,
 profit:106250,
 orders:3920,
 customers:2940,
 city:['Karachi','Lahore','Islamabad']
},

{
 name:'Canada',
 code:'CA',
 region:'North America',
 sales:585000,
 profit:111150,
 orders:1760,
 customers:1320,
 city:['Toronto','Vancouver','Montreal']
},

{
 name:'Australia',
 code:'AU',
 region:'Asia Pacific',
 sales:520000,
 profit:109200,
 orders:1540,
 customers:1180,
 city:['Sydney','Melbourne','Brisbane']
},

{
 name:'Saudi Arabia',
 code:'SA',
 region:'Middle East',
 sales:468000,
 profit:98280,
 orders:1630,
 customers:1210,
 city:['Riyadh','Jeddah','Dammam']
},

{
 name:'France',
 code:'FR',
 region:'Europe',
 sales:415000,
 profit:78850,
 orders:1430,
 customers:1080,
 city:['Paris','Lyon','Marseille']
},

{
 name:'Malaysia',
 code:'MY',
 region:'Asia Pacific',
 sales:360000,
 profit:68400,
 orders:1870,
 customers:1390,
 city:['Kuala Lumpur','Penang','Johor Bahru']
}

];

// ==========================================
// CITY DATA
// ==========================================

const cityRows = countries.flatMap(c =>

 c.city.map((name,i) => ({

  name,
  country:c.name,
  region:c.region,

  sales:Math.round(
   c.sales * [.46,.32,.22][i]
  ),

  orders:Math.round(
   c.orders * [.46,.32,.22][i]
  )

 }))

);

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [

{
 name:'Electronics',
 sales:2140000,
 profit:342400,
 units:8420,
 share:29.6
},

{
 name:'Clothing',
 sales:1680000,
 profit:302400,
 units:18600,
 share:23.2
},

{
 name:'Home & Furniture',
 sales:1420000,
 profit:255600,
 units:5240,
 share:19.6
},

{
 name:'Food & Grocery',
 sales:1160000,
 profit:127600,
 units:24100,
 share:16.0
},

{
 name:'Beauty & Personal Care',
 sales:840000,
 profit:168000,
 units:9700,
 share:11.6
}

];

// ==========================================
// MONTHLY SALES DATA
// ==========================================

const monthlySales = [
 510000,535000,568000,552000,
 610000,635000,660000,675000,
 648000,710000,755000,788000
];

const monthlyProfit = [
 92000,96000,103000,99000,
 112000,118000,124000,129000,
 121000,137000,148000,156000
];

// ==========================================
// TOTAL CALCULATIONS
// ==========================================

const totalSales = countries.reduce(
 (a,c) => a+c.sales,0
);

const totalProfit = countries.reduce(
 (a,c) => a+c.profit,0
);

const totalOrders = countries.reduce(
 (a,c) => a+c.orders,0
);

const totalCustomers = countries.reduce(
 (a,c) => a+c.customers,0
);

// ==========================================
// HELPER FUNCTIONS
// ==========================================

const money = n =>
 '$'+Math.round(n).toLocaleString('en-US');

const num = n =>
 Math.round(n).toLocaleString('en-US');

const pct = n =>
 n.toFixed(1)+'%';

let page = 'overview';

let charts = [];

const titles = {

 overview:'Executive Overview',
 sales:'Sales Analysis',
 countries:'Country Analysis',
 cities:'City Analysis',
 products:'Product Analysis',
 customers:'Customer Analysis',
 profit:'Profit & Loss',
 regions:'Regional Performance',
 orders:'Order Analysis',
 report:'Business Report'

};

// ==========================================
// CHART MANAGEMENT
// ==========================================

function destroyCharts(){

 charts.forEach(c => c.destroy());

 charts = [];

}

function chart(id,type,labels,datasets,extra={}){

 const ctx = document.getElementById(id);

 if(!ctx) return;

 const themeStyles = getComputedStyle(document.body);
 const chartMuted = themeStyles.getPropertyValue('--muted').trim();
 const chartGrid = themeStyles.getPropertyValue('--line').trim();

 const c = new Chart(ctx,{

  type,

  data:{
   labels,

   datasets:datasets.map((d,i)=>({

    borderWidth:type==='line'?2:0,

    borderRadius:type==='bar'?5:0,

    tension:.35,

    pointRadius:2,

    ...d

   }))
  },

  options:{

   responsive:true,

   maintainAspectRatio:false,

   plugins:{

    legend:{

     labels:{

      color:chartMuted,

      usePointStyle:true,

      boxWidth:7,

      font:{size:10}

     }

    }

   },

   scales:type==='doughnut'?{}:{

    x:{

     ticks:{
      color:chartMuted,
      font:{size:10}
     },

     grid:{
      color:chartGrid
     }

    },

    y:{

     ticks:{

      color:chartMuted,

      font:{size:10},

      callback:v=>'$'+(v/1000)+'k'

     },

     grid:{
      color:chartGrid
     }

    }

   },

   ...extra

  }

 });

 charts.push(c);

}

// ==========================================
// KPI CARD
// ==========================================

function kpi(label,value,foot,icon,down=false){

 return `

 <div class="card">

  <div class="kpi-top">

   ${label}

   <span class="kpi-icon">${icon}</span>

  </div>

  <div class="kpi-value">${value}</div>

  <div class="kpi-foot ${down?'down':''}">

   ${foot}

  </div>

 </div>

 `;

}

// ==========================================
// PAGE HEADER
// ==========================================

function head(title,sub,filter=false){

 return `

 <div class="page-head">

  <div>

   <div class="eyebrow">
    Global Mart · FY 2025
   </div>

   <h1>${title}</h1>

   <p>${sub}</p>

  </div>

  ${filter?`

  <div class="filters">

   <select id="countryFilter"
    onchange="applyCountry()">

    <option value="All">All countries</option>

    ${countries.map(c=>
     `<option>${c.name}</option>`
    ).join('')}

   </select>

   <select id="periodFilter">

    <option>Full year</option>
    <option>Q1</option>
    <option>Q2</option>
    <option>Q3</option>
    <option>Q4</option>

   </select>

  </div>

  `:''}

 </div>

 `;

}

// ==========================================
// TABLE FUNCTION
// ==========================================

function table(title,headers,rows){

 return `

 <div class="card table-card">

  <div class="table-head">

   <h3>${title}</h3>

   <span class="crumb">FY 2025</span>

  </div>

  <div class="table-scroll">

   <table>

    <thead>

     <tr>

      ${headers.map(h=>
       `<th>${h}</th>`
      ).join('')}

     </tr>

    </thead>

    <tbody>

     ${rows.map(r=>`

      <tr>

       ${r.map(v=>
        `<td>${v}</td>`
       ).join('')}

      </tr>

     `).join('')}

    </tbody>

   </table>

  </div>

 </div>

 `;

}

// ==========================================
// INSIGHT FUNCTION
// ==========================================

function insight(title,body){

 return `

 <div class="insight">

  <span class="dot"></span>

  <div>

   <b>${title}</b>

   <p>${body}</p>

  </div>

 </div>

 `;

}

// ==========================================
// REGION CALCULATIONS
// ==========================================

function regionData(){

 let o = {};

 countries.forEach(c=>{

  o[c.region] ??= {

   sales:0,
   profit:0,
   orders:0

  };

  o[c.region].sales += c.sales;
  o[c.region].profit += c.profit;
  o[c.region].orders += c.orders;

 });

 return o;

}

// ==========================================
// MAIN DASHBOARD RENDER FUNCTION
// ==========================================

function render(){

 destroyCharts();

 document.getElementById('crumb').textContent =
 titles[page];

 let h = '';
 let rows = [];

 let regs = regionData();

 // ========================================
 // PAGE 1: EXECUTIVE OVERVIEW
 // ========================================

 if(page==='overview'){

 h = head(
  'Executive Overview',
  'A consolidated view of global commercial performance.',
  true
 )

 +`

 <div class="grid kpis">

  ${kpi('Total Revenue',money(totalSales),'+12.8% vs prior year','↗')}

  ${kpi('Net Profit',money(totalProfit),'+10.4% vs prior year','◈')}

  ${kpi('Total Orders',num(totalOrders),'+8.2% vs prior year','▤')}

  ${kpi('Active Customers',num(totalCustomers),'+6.7% vs prior year','♙')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Revenue & Profit Trend</h3>
    <span>Monthly · USD</span>
   </div>

   <div class="chart-wrap">
    <canvas id="overviewLine"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Revenue by Category</h3>
    <span>Share of sales</span>
   </div>

   <div class="chart-wrap">
    <canvas id="overviewDonut"></canvas>
   </div>

  </div>

 </div>

 <div class="grid equal">

  <div class="card">

   <div class="card-title">
    <h3>Top 5 Countries</h3>
    <span>Revenue ranking</span>
   </div>

   <div class="metric-list">

    ${countries.slice()
     .sort((a,b)=>b.sales-a.sales)
     .slice(0,5)
     .map(c=>`

      <div class="metric-row">

       <span>${c.name}</span>

       <div class="barline">

        <i style="width:${c.sales/1285000*100}%"></i>

       </div>

       <strong>${money(c.sales)}</strong>

      </div>

     `).join('')}

   </div>

  </div>

  <div class="card">

   <div class="card-title">
    <h3>Management Highlights</h3>
    <span>Business insights</span>
   </div>

   ${insight(
    'United States leads revenue',
    'US contributes the largest individual country revenue at '+money(countries[0].sales)+'.'
   )}

   ${insight(
    'Europe is a strong profit base',
    'UK, Germany and France together provide a substantial share of earnings.'
   )}

   ${insight(
    'Opportunity in South Asia',
    'Pakistan generates high order volume; review average order value and product mix.'
   )}

  </div>

 </div>

 `;

 setTimeout(()=>{

  chart(
   'overviewLine',
   'line',
   months,
   [
    {
     label:'Revenue',
     data:monthlySales,
     borderColor:'#42d6d0',
     backgroundColor:'rgba(66,214,208,.10)',
     fill:true
    },
    {
     label:'Profit',
     data:monthlyProfit,
     borderColor:'#a78bfa',
     backgroundColor:'transparent'
    }
   ]
  );

  chart(
   'overviewDonut',
   'doughnut',
   products.map(p=>p.name),
   [{
    data:products.map(p=>p.sales),
    backgroundColor:[
     '#42d6d0',
     '#669cff',
     '#a78bfa',
     '#fbbf24',
     '#fb7185'
    ],
    borderWidth:0
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 2: SALES ANALYSIS
 // ========================================

 if(page==='sales'){

 h = head(
  'Sales Analysis',
  'Understand monthly movement, growth patterns and sales momentum.',
  true
 )

 +`

 <div class="grid kpis">

  ${kpi('Annual Revenue',money(totalSales),'+12.8% year-on-year','↗')}

  ${kpi('Average Monthly Sales',money(totalSales/12),'12-month average','◷')}

  ${kpi('Best Month','December',money(788000)+' revenue','★')}

  ${kpi('Average Order Value',money(totalSales/totalOrders),'Revenue ÷ orders','◎')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Monthly Sales Trend</h3>
    <span>Line chart · USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="salesLine"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Monthly Revenue Comparison</h3>
    <span>Bar chart · USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="salesBar"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Quarterly Sales Summary',
  ['Quarter','Revenue','Share','Performance'],
  [
   ['Q1',money(1613000),'22.3%','<span class="status">Growing</span>'],
   ['Q2',money(1797000),'24.8%','<span class="status">Growing</span>'],
   ['Q3',money(1983000),'27.4%','<span class="status">Strong</span>'],
   ['Q4',money(2253000),'31.1%','<span class="status">Highest</span>']
  ]
 )}

 `;

 setTimeout(()=>{

  chart(
   'salesLine',
   'line',
   months,
   [{
    label:'Sales',
    data:monthlySales,
    borderColor:'#42d6d0',
    backgroundColor:'rgba(66,214,208,.12)',
    fill:true
   }]
  );

  chart(
   'salesBar',
   'bar',
   months,
   [{
    label:'Revenue',
    data:monthlySales,
    backgroundColor:'#669cff'
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 3: COUNTRY ANALYSIS
 // ========================================

 if(page==='countries'){

 rows = countries.slice()
 .sort((a,b)=>b.sales-a.sales)
 .map((c,i)=>[

  i+1,
  c.name,
  c.region,
  money(c.sales),
  money(c.profit),
  num(c.orders),
  pct(c.profit/c.sales*100),

  `<span class="status">${
   c.sales>700000?'Strong':
   c.sales>450000?'Stable':
   'Developing'
  }</span>`

 ]);

 h = head(
  'Country Analysis',
  'Compare sales, profitability and order activity across 10 markets.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Markets',countries.length,'Across 5 regions','◎')}

  ${kpi('Leading Market','United States',money(countries[0].sales),'★')}

  ${kpi('Total Country Sales',money(totalSales),'All markets combined','↗')}

  ${kpi('Average Market Sales',money(totalSales/10),'Per country','◈')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Sales by Country</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="countryBar"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Profit by Country</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="countryProfit"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Country Performance Register',
  ['Rank','Country','Region','Revenue','Profit','Orders','Margin','Status'],
  rows
 )}

 ${insight(
  'Market interpretation',
  'Higher sales do not always mean higher profit. Compare margin as well as revenue before allocating budgets.'
 )}

 `;

 setTimeout(()=>{

  let s = countries.slice().sort(
   (a,b)=>b.sales-a.sales
  );

  chart(
   'countryBar',
   'bar',
   s.map(c=>c.code),
   [{
    label:'Revenue',
    data:s.map(c=>c.sales),
    backgroundColor:'#42d6d0'
   }],
   {indexAxis:'y'}
  );

  chart(
   'countryProfit',
   'bar',
   s.map(c=>c.code),
   [{
    label:'Profit',
    data:s.map(c=>c.profit),
    backgroundColor:'#a78bfa'
   }],
   {indexAxis:'y'}
  );

 },0);

 }

 // ========================================
 // PAGE 4: CITY ANALYSIS
 // ========================================

 if(page==='cities'){

 let sorted = cityRows.slice().sort(
  (a,b)=>b.sales-a.sales
 );

 rows = sorted.map((c,i)=>[

  i+1,
  c.name,
  c.country,
  c.region,
  money(c.sales),
  num(c.orders),
  money(c.sales/c.orders)

 ]);

 h = head(
  'City Analysis',
  'City-level performance helps identify local leaders and underperforming markets.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Cities Covered',cityRows.length,'3 cities per country','⌖')}

  ${kpi('Top City',sorted[0].name,money(sorted[0].sales),'★')}

  ${kpi('City Sales Average',money(totalSales/30),'Per city','◈')}

  ${kpi('Lowest City',sorted[sorted.length-1].name,money(sorted[sorted.length-1].sales),'◎')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Top 10 Cities by Revenue</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="cityBar"></canvas>
   </div>

  </div>

  <div class="card">

   <div class="card-title">
    <h3>City Performance Notes</h3>
    <span>Business view</span>
   </div>

   ${insight(
    'Top city',
    sorted[0].name+' ('+sorted[0].country+') has the highest allocated city revenue.'
   )}

   ${insight(
    'Local market variation',
    'Compare city sales with order counts to understand average order value.'
   )}

   ${insight(
    'Action',
    'Investigate low-performing cities for distribution, pricing and local demand issues.'
   )}

  </div>

 </div>

 ${table(
  'All 30 Cities',
  ['Rank','City','Country','Region','Revenue','Orders','Avg. Order Value'],
  rows
 )}

 `;

 setTimeout(()=>{

  chart(
   'cityBar',
   'bar',
   sorted.slice(0,10).map(c=>c.name),
   [{
    label:'Revenue',
    data:sorted.slice(0,10).map(c=>c.sales),
    backgroundColor:'#669cff'
   }],
   {indexAxis:'y'}
  );

 },0);

 }

 // ========================================
 // PAGE 5: PRODUCT ANALYSIS
 // ========================================

 if(page==='products'){

 rows = products.map((p,i)=>[

  i+1,
  p.name,
  money(p.sales),
  num(p.units),
  money(p.profit),
  pct(p.share),
  pct(p.profit/p.sales*100)

 ]);

 h = head(
  'Product Analysis',
  'Category mix, product contribution and profitability.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Product Categories',5,'Across core business','▦')}

  ${kpi('Top Category','Electronics',money(products[0].sales),'★')}

  ${kpi('Units Sold',num(products.reduce((a,p)=>a+p.units,0)),'All categories','▤')}

  ${kpi('Average Margin',pct(products.reduce((a,p)=>a+p.profit,0)/totalSales*100),'Portfolio margin','◈')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Category Revenue</h3>
    <span>Bar chart · USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="productBar"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Sales Mix</h3>
    <span>Category share</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="productDonut"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Product Category Scorecard',
  ['Rank','Category','Revenue','Units Sold','Profit','Sales Share','Profit Margin'],
  rows
 )}

 ${insight(
  'Product strategy',
  'Electronics is the largest category by revenue. Food & Grocery has high unit volume but a comparatively lower margin; review procurement and pricing.'
 )}

 `;

 setTimeout(()=>{

  chart(
   'productBar',
   'bar',
   products.map(p=>p.name),
   [{
    label:'Revenue',
    data:products.map(p=>p.sales),
    backgroundColor:'#42d6d0'
   }]
  );

  chart(
   'productDonut',
   'doughnut',
   products.map(p=>p.name),
   [{
    data:products.map(p=>p.sales),
    backgroundColor:[
     '#42d6d0',
     '#669cff',
     '#a78bfa',
     '#fbbf24',
     '#fb7185'
    ]
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 6: CUSTOMER ANALYSIS
 // ========================================

 if(page==='customers'){

 h = head(
  'Customer Analysis',
  'Understand customer scale, loyalty and estimated purchasing behaviour.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Customer Base',num(totalCustomers),'Across 10 markets','♙')}

  ${kpi('New Customers',num(Math.round(totalCustomers*.31)),'31% of customer base','＋')}

  ${kpi('Returning Customers',num(Math.round(totalCustomers*.69)),'69% of customer base','↻')}

  ${kpi('Revenue per Customer',money(totalSales/totalCustomers),'Average annual value','◈')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Customer Distribution by Country</h3>
    <span>Customers</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="customerBar"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Customer Type Mix</h3>
    <span>Estimated split</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="customerDonut"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Customer Market Summary',
  ['Country','Customers','Revenue','Revenue / Customer','Customer Status'],

  countries.slice().sort(
   (a,b)=>b.customers-a.customers
  ).map(c=>[
   c.name,
   num(c.customers),
   money(c.sales),
   money(c.sales/c.customers),
   '<span class="status">Active</span>'
  ])
 )}

 ${insight(
  'Retention opportunity',
  'Returning customers are estimated at 69%. A loyalty programme and targeted win-back campaigns may improve repeat purchases.'
 )}

 `;

 setTimeout(()=>{

  let s = countries.slice().sort(
   (a,b)=>b.customers-a.customers
  );

  chart(
   'customerBar',
   'bar',
   s.map(c=>c.code),
   [{
    label:'Customers',
    data:s.map(c=>c.customers),
    backgroundColor:'#669cff'
   }]
  );

  chart(
   'customerDonut',
   'doughnut',
   ['Returning','New'],
   [{
    data:[69,31],
    backgroundColor:['#42d6d0','#a78bfa']
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 7: PROFIT & LOSS
 // ========================================

 if(page==='profit'){

 h = head(
  'Profit & Loss',
  'Revenue, estimated costs, gross profit and margin indicators.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Revenue',money(totalSales),'100% of sales','↗')}

  ${kpi('Net Profit',money(totalProfit),'Estimated operating result','◈')}

  ${kpi('Estimated Costs',money(totalSales-totalProfit),'Revenue less profit','▤')}

  ${kpi('Net Profit Margin',pct(totalProfit/totalSales*100),'Profit ÷ revenue','％')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Monthly Profit Trend</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="profitLine"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Revenue vs Profit by Month</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="profitBar"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Profitability by Country',
  ['Country','Revenue','Profit','Estimated Cost','Profit Margin'],

  countries.slice().sort(
   (a,b)=>(b.profit/b.sales)-(a.profit/a.sales)
  ).map(c=>[
   c.name,
   money(c.sales),
   money(c.profit),
   money(c.sales-c.profit),
   pct(c.profit/c.sales*100)
  ])
 )}

 ${insight(
  'Important accounting note',
  'This demo treats the provided profit values as illustrative net profit. Costs are calculated as revenue minus profit; they are not audited financial statements.'
 )}

 `;

 setTimeout(()=>{

  chart(
   'profitLine',
   'line',
   months,
   [{
    label:'Profit',
    data:monthlyProfit,
    borderColor:'#4ade80',
    backgroundColor:'rgba(74,222,128,.10)',
    fill:true
   }]
  );

  chart(
   'profitBar',
   'bar',
   months,
   [
    {
     label:'Revenue',
     data:monthlySales,
     backgroundColor:'#669cff'
    },
    {
     label:'Profit',
     data:monthlyProfit,
     backgroundColor:'#4ade80'
    }
   ]
  );

 },0);

 }

 // ========================================
 // PAGE 8: REGIONAL PERFORMANCE
 // ========================================

 if(page==='regions'){

 let r = Object.entries(regs).sort(
  (a,b)=>b[1].sales-a[1].sales
 );

 h = head(
  'Regional Performance',
  'Compare performance across geographic business regions.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Regions',r.length,'Global footprint','✥')}

  ${kpi('Top Region',r[0][0],money(r[0][1].sales),'★')}

  ${kpi('Regional Profit',money(totalProfit),'All regions','◈')}

  ${kpi('Regional Margin',pct(totalProfit/totalSales*100),'Weighted margin','％')}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Revenue by Region</h3>
    <span>USD</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="regionBar"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Regional Revenue Mix</h3>
    <span>Share</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="regionDonut"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Regional Scorecard',
  ['Region','Countries','Revenue','Profit','Orders','Margin'],

  r.map(([n,v])=>[
   n,
   countries.filter(c=>c.region===n).length,
   money(v.sales),
   money(v.profit),
   num(v.orders),
   pct(v.profit/v.sales*100)
  ])
 )}

 ${insight(
  'Regional action plan',
  'Protect strong North American and European performance while evaluating growth investment in South Asia and Asia Pacific.'
 )}

 `;

 setTimeout(()=>{

  chart(
   'regionBar',
   'bar',
   r.map(x=>x[0]),
   [{
    label:'Revenue',
    data:r.map(x=>x[1].sales),
    backgroundColor:'#42d6d0'
   }]
  );

  chart(
   'regionDonut',
   'doughnut',
   r.map(x=>x[0]),
   [{
    data:r.map(x=>x[1].sales),
    backgroundColor:[
     '#42d6d0',
     '#669cff',
     '#a78bfa',
     '#fbbf24',
     '#fb7185'
    ]
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 9: ORDER ANALYSIS
 // ========================================

 if(page==='orders'){

 let completed = Math.round(totalOrders*.91);

 let pending = Math.round(totalOrders*.05);

 let cancelled = Math.round(totalOrders*.025);

 let returned =
  totalOrders-completed-pending-cancelled;

 h = head(
  'Order Analysis',
  'Order fulfilment, delivery outcomes and market-level order volumes.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Total Orders',num(totalOrders),'All order records','▤')}

  ${kpi('Completed',num(completed),'91% completion rate','✓')}

  ${kpi('Pending',num(pending),'5% awaiting fulfilment','◷')}

  ${kpi('Cancelled / Returned',num(cancelled+returned),'4% combined','↺',true)}

 </div>

 <div class="grid two">

  <div class="card chart-card">

   <div class="card-title">
    <h3>Order Status Distribution</h3>
    <span>Estimated share</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="orderDonut"></canvas>
   </div>

  </div>

  <div class="card chart-card">

   <div class="card-title">
    <h3>Orders by Country</h3>
    <span>Count</span>
   </div>

   <div class="chart-wrap tall">
    <canvas id="orderBar"></canvas>
   </div>

  </div>

 </div>

 ${table(
  'Order Volume by Country',
  ['Country','Orders','Revenue','Average Order Value','Fulfilment Indicator'],

  countries.slice().sort(
   (a,b)=>b.orders-a.orders
  ).map(c=>[
   c.name,
   num(c.orders),
   money(c.sales),
   money(c.sales/c.orders),
   '<span class="status">Normal</span>'
  ])
 )}

 ${insight(
  'Operations focus',
  'Monitor pending orders and returns by market. The status split is simulated for demonstration and is not sourced from a live order system.'
 )}

 `;

 setTimeout(()=>{

  chart(
   'orderDonut',
   'doughnut',
   ['Completed','Pending','Cancelled','Returned'],
   [{
    data:[
     completed,
     pending,
     cancelled,
     returned
    ],
    backgroundColor:[
     '#42d6d0',
     '#fbbf24',
     '#fb7185',
     '#a78bfa'
    ]
   }]
  );

  let s = countries.slice().sort(
   (a,b)=>b.orders-a.orders
  );

  chart(
   'orderBar',
   'bar',
   s.map(c=>c.code),
   [{
    label:'Orders',
    data:s.map(c=>c.orders),
    backgroundColor:'#669cff'
   }]
  );

 },0);

 }

 // ========================================
 // PAGE 10: BUSINESS REPORT
 // ========================================

 if(page==='report'){

 let top = countries.slice().sort(
  (a,b)=>b.sales-a.sales
 )[0];

 let low = countries.slice().sort(
  (a,b)=>a.sales-b.sales
 )[0];

 let best = products.slice().sort(
  (a,b)=>b.sales-a.sales
 )[0];

 h = head(
  'Business Report & Recommendations',
  'Executive summary of the FY 2025 sample dataset.'
 )

 +`

 <div class="grid kpis">

  ${kpi('Annual Revenue',money(totalSales),'FY 2025 sample','↗')}

  ${kpi('Annual Profit',money(totalProfit),pct(totalProfit/totalSales*100)+' margin','◈')}

  ${kpi('Orders',num(totalOrders),'10 countries · 30 cities','▤')}

  ${kpi('Customers',num(totalCustomers),'Estimated unique customers','♙')}

 </div>

 <div class="grid equal">

  <div class="card">

   <div class="card-title">
    <h3>Executive Summary</h3>
    <span>FY 2025</span>
   </div>

   <p style="color:#b8c7dc;font-size:12px;line-height:1.8">

    Global Mart International is a fictional retail and e-commerce business operating across 10 countries and 30 cities.

    The sample dataset records ${money(totalSales)} in annual revenue and ${money(totalProfit)} in estimated profit, generated from ${num(totalOrders)} orders.

   </p>

   ${insight(
    'Largest market',
    top.name+' leads the country portfolio with '+money(top.sales)+' in revenue.'
   )}

   ${insight(
    'Smallest market',
    low.name+' has the lowest reported revenue at '+money(low.sales)+'. This may represent an opportunity or a smaller market footprint.'
   )}

   ${insight(
    'Leading category',
    best.name+' is the highest-revenue product category at '+money(best.sales)+'.'
   )}

  </div>

  <div class="card">

   <div class="card-title">
    <h3>Recommended Actions</h3>
    <span>Management priorities</span>
   </div>

   ${insight(
    '1 · Scale proven markets',
    'Protect service quality and inventory availability in high-revenue countries.'
   )}

   ${insight(
    '2 · Improve city coverage',
    'Review low-performing city sales, delivery coverage, local pricing and product availability.'
   )}

   ${insight(
    '3 · Manage category margin',
    'Track profit margin alongside sales volume, especially in high-unit categories.'
   )}

   ${insight(
    '4 · Grow customer retention',
    'Use customer segmentation, loyalty rewards and repeat-purchase campaigns.'
   )}

   ${insight(
    '5 · Strengthen operations',
    'Track fulfilment, cancellation and return reasons by country and product.'
   )}

  </div>

 </div>

 ${table(
  'Company Profile',
  ['Attribute','Details'],
  [
   ['Company name','Global Mart International'],
   ['Industry','Retail & E-commerce'],
   ['Headquarters','London, United Kingdom'],
   ['Markets','10 countries across 5 regions'],
   ['Cities','30 major cities'],
   ['Product categories','Electronics, Clothing, Home & Furniture, Food & Grocery, Beauty'],
   ['Employees','250 (fictional)'],
   ['Reporting period','January–December 2025'],
   ['Currency','US Dollars (USD)']
  ]
 )}

 <div class="card">

  <div class="card-title">
   <h3>Data & Methodology</h3>
   <span>Read before using</span>
  </div>

  <p style="font-size:12px;color:#b8c7dc;line-height:1.8;margin:0">

   All company, sales, city, customer, product, profit and order figures in this dashboard are synthetic and created for learning/practice.

   Country totals are illustrative.

   City values are allocated estimates based on country totals.

   Monthly sales and monthly profit are illustrative trend series and are not reconciled to the country totals.

   Customer mix and order statuses are assumed.

   This is not real company reporting or audited financial data.

  </p>

 </div>

 `;

 }

 // ========================================
 // SHOW CONTENT
 // ========================================

 document.getElementById('content').innerHTML = h;

}

// ==========================================
// COUNTRY FILTER
// ==========================================

function applyCountry(){

 let el = document.getElementById('countryFilter');

 if(!el) return;

 let c = countries.find(
  x=>x.name===el.value
 );

 if(!c) return;

 alert(

  `${c.name}

Region: ${c.region}

Revenue: ${money(c.sales)}

Profit: ${money(c.profit)}

Orders: ${num(c.orders)}

Cities: ${c.city.join(', ')}`

 );

}

// ==========================================
// SIDEBAR NAVIGATION
// ==========================================

document.getElementById('nav').addEventListener(
 'click',
 e=>{

  let b = e.target.closest('button[data-page]');

  if(!b) return;

  page = b.dataset.page;

  document.querySelectorAll('.nav button').forEach(
   x=>x.classList.toggle('active',x===b)
  );

  render();

  closeSidebar();
  window.scrollTo(0,0);

 }
);

// ==========================================
// MOBILE SIDEBAR
// ==========================================

const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mobileMenu = document.getElementById('mobileMenu');
const sidebarClose = document.getElementById('sidebarClose');

function openSidebar(){
 if(!sidebar) return;
 sidebar.classList.add('open');
 sidebarOverlay.classList.add('open');
 mobileMenu.setAttribute('aria-expanded','true');
 document.body.style.overflow = 'hidden';
}

function closeSidebar(){
 if(!sidebar) return;
 sidebar.classList.remove('open');
 sidebarOverlay.classList.remove('open');
 if(mobileMenu) mobileMenu.setAttribute('aria-expanded','false');
 document.body.style.overflow = '';
}

if(mobileMenu) mobileMenu.addEventListener('click',openSidebar);
if(sidebarClose) sidebarClose.addEventListener('click',closeSidebar);
if(sidebarOverlay) sidebarOverlay.addEventListener('click',closeSidebar);

document.addEventListener('keydown',e=>{
 if(e.key==='Escape') closeSidebar();
});

window.addEventListener('resize',()=>{
 if(window.innerWidth>700) closeSidebar();
});

// ==========================================
// DASHBOARD THEMES
// ==========================================

const themeButtons = document.querySelectorAll('.theme-swatch');

function applyTheme(theme){
 const available = ['default','green','blue','red','yellow','white'];
 const nextTheme = available.includes(theme) ? theme : 'default';

 document.body.dataset.theme = nextTheme;
 localStorage.setItem('dashboardTheme',nextTheme);

 themeButtons.forEach(button=>{
  button.classList.toggle('active',button.dataset.theme===nextTheme);
 });

 const metaTheme = document.querySelector('meta[name="theme-color"]');
 if(metaTheme){
  metaTheme.setAttribute('content',getComputedStyle(document.body).getPropertyValue('--bg').trim());
 }

 destroyCharts();
 setTimeout(render,0);
}

themeButtons.forEach(button=>{
 button.addEventListener('click',()=>applyTheme(button.dataset.theme));
});

const savedTheme = localStorage.getItem('dashboardTheme') || 'default';
applyTheme(savedTheme);

// ==========================================
// START DASHBOARD
// ==========================================

