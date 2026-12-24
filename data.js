// Edit the text between quotes. Keep IDs unique and use file names relative to index.html.
window.portfolio = {
  email: "khanshadab43204@gmail.com",
  github: "https://github.com/Shadab-Khan07",
  linkedin: "https://www.linkedin.com/in/shadab-khan-9a2aa0382/",
  resume: "assets/Shadab-Khan-Resume.pdf",
  education: {
    degree: "B.Sc. Data Science",
    school: "Sheth N.K.T.T. College · University of Mumbai",
    dates: "2024 – 2027",
    grade: "8.82 / 10 SGPI",
  },
  skills: [
    { icon: "code", name: "Programming & databases", tools: ["Python", "SQL", "MySQL", "SQLite", "Pandas", "NumPy"] },
    {
      icon: "analysis",
      name: "Analysis & forecasting",
      tools: [
        "Data cleaning",
        "Exploratory analysis",
        "Descriptive statistics",
        "Feature engineering",
        "Scikit-learn", "Survival analysis", "lifelines",
      ],
    },
    {
      icon: "bars",
      name: "Business intelligence",
      tools: ["Power BI", "Tableau", "Excel", "PivotTables", "XLOOKUP", "VLOOKUP"],
    },
    {
      icon: "tools",
      name: "Visualization & tools",
      tools: ["Matplotlib", "Seaborn", "Plotly", "Streamlit", "Jupyter Notebook", "Google Colab", "VS Code"],
    },
  ],
  // Research comparison from the ChurnClock README. Demo figures are separate.
  churnclock: {
    "live": "https://churnclock-r2xfbafpq6kne9gsaklfxm.streamlit.app/",
    "source": "https://github.com/Shadab-Khan07/ChurnClock",
    "customers": 100000,
    "models": [
      {
        "name": "Pooled Kaplan–Meier",
        "validation": 0.2052,
        "ibs": 0.2034,
        "c": 0.5
      },
      {
        "name": "Ridge Cox PH",
        "validation": 0.0942,
        "ibs": 0.0919,
        "c": 0.8694
      },
      {
        "name": "Cox with segment indicators",
        "validation": 0.0825,
        "ibs": 0.0807,
        "c": 0.8833
      },
      {
        "name": "Segment Kaplan–Meier",
        "validation": 0.07,
        "ibs": 0.0683,
        "c": 0.8942
      }
    ],
    "tools": [
      "Python",
      "SQL (SQLite)",
      "Pandas",
      "NumPy",
      "lifelines",
      "Scikit-learn",
      "Plotly",
      "Streamlit"
    ],
    "pages": [
      [
        "Executive overview",
        "Compare renewal curves, risk groups and estimated revenue exposure."
      ],
      [
        "Customer risk predictor",
        "Inspect 30, 60 and 90-day risks, remaining time and a suggested next step."
      ],
      [
        "Bulk customer analysis",
        "Rank up to 10,000 rows from a CSV and download the results. Use fictional accounts in the public demo."
      ],
      [
        "Survival intelligence",
        "Compare Kaplan–Meier curves across plan groups with 95% confidence bands."
      ],
      [
        "Model performance",
        "Inspect concordance, Brier scores, calibration and Cox diagnostics at different tenures."
      ],
      [
        "About ChurnClock",
        "Review the calculation, assumptions and limits of the forecasts."
      ]
    ],
    "demoStarts": 33000,
    "demoC": 0.8056,
    // Synthetic remaining survival for days 0–120. At each tenure, auto-renew on then off.
    // Demo plan 30 days, amount 149. Exported with clock.predict.trajectory.
    "curves": {
      "0": [
        [1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.9440228,0.9411765,0.9407021,0.9378558,0.9364326,0.9345351,0.9326376,0.9288425,0.9274194,0.9264706,0.9217268,0.9198292,0.9179317,0.914611,0.9122391,0.9103416,0.9079696,0.9055977,0.904649,0.9018027,0.9003795,0.8994307,0.8965844,0.8942125,0.8908918,0.8899431,0.8889943,0.8870968,0.8842505,0.8837761,0.8837761,0.8818786,0.8804554,0.879981,0.8780835,0.8776091,0.8747628,0.873814,0.8723909,0.8714421,0.8704934,0.8676471,0.8657495,0.8629032,0.8614801,0.8610057,0.8591082,0.8567362,0.8538899,0.8519924,0.8500949,0.8467742,0.8434535,0.8410816,0.8391841,0.8382353,0.835389,0.8330171,0.8325427,0.8311195,0.8282732,0.8249526,0.8206831,0.8197343,0.8178368,0.8145161,0.8111954,0.8083491,0.8036053,0.8017078,0.7998102,0.7988615,0.7969606,0.793626,0.7926721,0.7907644,0.7893284,0.7874113,0.7859727,0.7840522,0.7830896,0.7802017,0.7792373,0.7773061,0.7753713,0.7739202,0.7729522,0.7705276,0.7681016,0.7661558,0.7642075],
        [1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0,0.6678322,0.6658342,0.6628372,0.6578422,0.6533467,0.6473526,0.6438561,0.6393606,0.6353646,0.6323676,0.6253746,0.6208791,0.6183816,0.6123876,0.6103896,0.6053946,0.6023976,0.5994006,0.5969031,0.5949051,0.5899101,0.5844156,0.5814186,0.5764236,0.5729271,0.5704296,0.5654346,0.5574426,0.5529471,0.5484515,0.5434565,0.538961,0.5364635,0.533966,0.531968,0.528971,0.524975,0.522977,0.518981,0.513986,0.5124875,0.5084915,0.5064935,0.502997,0.5,0.495005,0.4915085,0.489011,0.4855145,0.4835165,0.4815185,0.4795205,0.477023,0.474026,0.472028,0.468032,0.4645355,0.4615385,0.46004,0.459041,0.4585415,0.4565435,0.4535465,0.4490509,0.4475524,0.4450549,0.4425574,0.4395604,0.4345654,0.4330669,0.4310689,0.4290709,0.4270729,0.4240724,0.4225722,0.4190674,0.416564,0.4130508,0.4115452,0.4095303,0.4059998,0.4019651,0.3979201,0.3969076,0.3938662,0.3887971,0.3862559,0.3832066,0.3821901,0.3801545,0.3776065]
      ],
      "30": [
        [1.0,0.9969849,0.9964824,0.9934673,0.9919598,0.9899497,0.9879397,0.9839196,0.9824121,0.981407,0.9763819,0.9743719,0.9723618,0.9688442,0.9663317,0.9643216,0.961809,0.9592965,0.9582915,0.9552764,0.9537688,0.9527638,0.9497487,0.9472362,0.9437186,0.9427136,0.9417085,0.9396985,0.9366834,0.9361809,0.9361809,0.9341709,0.9326633,0.9321608,0.9301508,0.9296482,0.9266332,0.9256281,0.9241206,0.9231156,0.9221106,0.9190955,0.9170854,0.9140704,0.9125628,0.9120603,0.9100503,0.9075377,0.9045226,0.9025126,0.9005025,0.8969849,0.8934673,0.8909548,0.8889447,0.8879397,0.8849246,0.8824121,0.8819095,0.880402,0.8773869,0.8738693,0.8693467,0.8683417,0.8663317,0.8628141,0.8592965,0.8562814,0.8512563,0.8492462,0.8472362,0.8462312,0.8442175,0.8406852,0.8396748,0.8376539,0.8361327,0.8341021,0.8325781,0.8305437,0.829524,0.8264649,0.8254433,0.8233976,0.8213481,0.819811,0.8187856,0.8162172,0.8136473,0.8115861,0.8095223,0.8079745,0.8069413,0.8043532,0.8033167,0.8012396,0.800199,0.7991578,0.7975939,0.7970716,0.7960255,0.792362,0.7913139,0.788692,0.7865916,0.7834389,0.7818562,0.7797431,0.7786851,0.7770905,0.7754915,0.7733567,0.7722878,0.7717533,0.7690773,0.7669365,0.7653298,0.7631861,0.7604988,0.7578058,0.7551051],
        [1.0,0.9970082,0.9925206,0.9850411,0.9783096,0.9693343,0.9640987,0.9573672,0.9513837,0.946896,0.9364248,0.9296933,0.9259536,0.9169783,0.9139865,0.9065071,0.9020194,0.8975318,0.8937921,0.8908003,0.8833209,0.8750935,0.8706058,0.8631264,0.8578908,0.8541511,0.8466717,0.8347046,0.8279731,0.8212416,0.8137622,0.8070307,0.8032909,0.7995512,0.7965595,0.7920718,0.7860883,0.7830965,0.7771129,0.7696335,0.7673897,0.7614061,0.7584144,0.7531788,0.7486911,0.7412117,0.7359761,0.7322364,0.7270007,0.724009,0.7210172,0.7180254,0.7142857,0.7097981,0.7068063,0.7008227,0.6955871,0.6910995,0.6888556,0.6873598,0.6866118,0.68362,0.6791324,0.6724009,0.6701571,0.6664174,0.6626776,0.65819,0.6507105,0.6484667,0.6454749,0.6424832,0.6394914,0.6349985,0.632752,0.6275041,0.6237556,0.618495,0.6162404,0.6132233,0.6079369,0.6018953,0.5958385,0.5943224,0.5897682,0.5821779,0.5783728,0.5738067,0.5722846,0.5692365,0.5654213,0.5608368,0.5570059,0.5516205,0.5454657,0.5439249,0.5392957,0.5392957,0.5377505,0.5354292,0.5307801,0.5292304,0.5269058,0.5230315,0.5214794,0.5183708,0.5160393,0.5113763,0.5051589,0.5020455,0.4997104,0.4965823,0.492666,0.489528,0.48639,0.4808985,0.4769632,0.4738097,0.472233,0.4698639,0.4659155]
      ],
      "90": [
        [1.0,0.9959908,0.9908362,0.9896907,0.9873998,0.9833906,0.9793814,0.975945,0.9702176,0.9679267,0.9656357,0.9644903,0.9621952,0.9581693,0.9570177,0.9547144,0.9529806,0.9506662,0.9489293,0.9466105,0.9454484,0.9419618,0.9407974,0.9384658,0.9361299,0.9343779,0.9332092,0.9302819,0.9273528,0.9250036,0.9226514,0.9208873,0.9197097,0.91676,0.9155786,0.9132112,0.9120253,0.9108385,0.909056,0.9084607,0.9072685,0.903093,0.9018985,0.8989101,0.8965162,0.8929229,0.891119,0.8887106,0.8875048,0.8856873,0.8838649,0.8814317,0.8802134,0.8796043,0.8765543,0.8741144,0.8722831,0.8698398,0.866777,0.8637076,0.8606296,0.8593957,0.8569262,0.8556896,0.8532165,0.8513577,0.8482528,0.8463871,0.8438904,0.8426383,0.8420123,0.8407602,0.8376278,0.8357483,0.8357483,0.8332309,0.8307003,0.8300666,0.8287974,0.8249868,0.8237147,0.8224416,0.8218045,0.8192464,0.8173172,0.814745,0.8134589,0.8128153,0.8115282,0.8083053,0.80637,0.8044347,0.8018523,0.7999123,0.7992657,0.7966749,0.7947317,0.7934342,0.7921367,0.790836,0.7895342,0.7869285,0.7856213,0.7843141,0.7830036,0.7803805,0.7784065,0.7764309,0.7718132,0.7711524,0.7698274,0.7684978,0.7665,0.7651681,0.7631598,0.7624886,0.7598014,0.7571142,0.7571142,0.7550916,0.7523828],
        [1.0,0.9956427,0.9891068,0.9793028,0.9760349,0.9705882,0.9651416,0.9586057,0.9477124,0.9444444,0.9400871,0.9357298,0.9313725,0.9248289,0.9215571,0.9139139,0.9084544,0.9007928,0.8975092,0.893115,0.8854158,0.8766166,0.8677953,0.8655872,0.8589543,0.8478996,0.8423577,0.8357075,0.8334908,0.8290515,0.8234948,0.8168178,0.8112385,0.803395,0.794431,0.7921869,0.7854449,0.7854449,0.7831943,0.7798136,0.7730424,0.7707854,0.7673998,0.7617571,0.7594967,0.7549692,0.7515735,0.7447822,0.7357271,0.7311926,0.7277917,0.7232359,0.7175321,0.7129618,0.7083916,0.7003936,0.6946621,0.6900693,0.6877729,0.6843225,0.6785719,0.6774218,0.6739714,0.670521,0.6670647,0.6589861,0.6543616,0.6520453,0.649729,0.6404471,0.638114,0.6357809,0.6322618,0.6287362,0.6252105,0.6216716,0.6193123,0.6145937,0.6134141,0.6063226,0.5992034,0.5956367,0.5920629,0.5908692,0.5860848,0.5836926,0.5824941,0.57769,0.5692829,0.5644686,0.5620615,0.5596544,0.5572317,0.5523756,0.5499315,0.5462653,0.541377,0.5389273,0.5340056,0.5315448,0.5266116,0.5216669,0.5216669,0.5179584,0.515486,0.5105413,0.508069,0.5031243,0.4994157,0.495698,0.4919709,0.4894862,0.4882407,0.4832587,0.4807676,0.4745401,0.4708035,0.469558,0.4670604,0.4658116,0.4620449]
      ]
    }
  },
  projects: [
    {
      id: "energy",
      title: "Energy consumption forecasting",
      category: "Predictive modeling",
      image: "assets/energy.webp",
      dashboard: "assets/dashboard.png",
      repo: "Energy-Consumption-Forecasting-Optimization",
      tools: ["Python", "Scikit-learn", "Power BI", "Pandas", "NumPy", "Seaborn"],
      summary:
        "Gradient Boosting reduced forecast error (RMSE) by 13.96% compared with a last-value baseline.",
      question: "Can the last few hours of appliance use help predict demand an hour ahead?",
      objective:
        "Identify peak usage periods and test whether a model can beat the simple rule that next hour’s demand will match this hour’s.",
      dataset:
        "The Appliances Energy Prediction dataset contains 19,735 readings across 29 columns. It includes appliance use, indoor conditions and weather at ten-minute intervals.",
      method:
        "I averaged readings by hour, added time features and lagged values, then split the observations chronologically (80% training, 20% evaluation). I compared a last-value baseline with Random Forest and Gradient Boosting, and visualized the forecasts in Power BI.",
      metrics: [
        ["51.12 Wh", "RMSE"],
        ["31.76 Wh", "Mean absolute error"],
        ["0.4475", "R² score"],
      ],
      chart: {
        label: "Mean appliance use by hour of day",
        unit: " Wh",
        labels: [
          "00",
          "01",
          "02",
          "03",
          "04",
          "05",
          "06",
          "07",
          "08",
          "09",
          "10",
          "11",
          "12",
          "13",
          "14",
          "15",
          "16",
          "17",
          "18",
          "19",
          "20",
          "21",
          "22",
          "23",
        ],
        values: [
          52.79, 51.33, 49.08, 48.24, 49.36, 52.74, 57.71, 78.65, 106.14, 112.79, 125.38, 133.13, 123.64,
          124.74, 108.28, 105.83, 119.9, 161.35, 190.36, 143.07, 126.98, 96.5, 69.15, 56.98,
        ],
        suffix: ":00",
        caption: "Average ten-minute readings grouped by clock hour. The peak was 190.36 Wh at 18:00.",
      },
      findings:
        "Average use at 6 PM was nearly four times the 3 AM low of 48.24 Wh. Across 653 forecasts, the best model lowered RMSE from the baseline of 59.41 to 51.12 Wh. Mean absolute error changed much less, from 31.89 to 31.76 Wh.",
      application:
        "An energy manager could review the 38 high-demand forecasts and check which loads can move outside peak periods. The analysis did not measure cost savings.",
      limit:
        "I used the same evaluation period to select settings and report scores. A fresh time window is needed to estimate performance on unseen data.",
    },
    {
      id: "farming",
      title: "Seasonal agriculture performance",
      category: "Business analysis",
      image: "assets/farming.webp",
      repo: "Seasonal-Agriculture-performance-Analysis",
      tools: ["Python", "Pandas", "Seaborn", "NumPy", "Matplotlib"],
      summary:
        "Kharif had the highest mean yield, while Zaid used the most water and recorded an average loss.",
      question: "Which growing season delivered the most output for the water used?",
      objective:
        "Compare yield, profit and irrigation needs across Kharif, Rabi and Zaid to understand the trade-offs behind crop planning.",
      dataset:
        "4,000 farm records cover eight Indian states, eight crops and three growing seasons. The 28 fields include weather, farm area, resource use, production and finances.",
      method:
        "I checked for duplicates, filled missing numeric values with column medians and compared groups by crop and season. I used box plots to inspect the spread in yields and compared average water efficiency and profit.",
      metrics: [
        ["5.63 t/ha", "Kharif yield"],
        ["849.2 mm", "Kharif rainfall"],
        ["31.04 °C", "Zaid temperature"],
      ],
      chart: {
        label: "Average yield by season",
        unit: " t/ha",
        labels: ["Kharif", "Rabi", "Zaid"],
        values: [5.63, 5.04, 4.64],
        caption: "Seasonal means after filling missing numeric values with the median.",
      },
      findings:
        "Kharif led on yield and water efficiency at 5.89 tonnes per 1,000 m³. It also had the highest mean pest and disease risk at 54.47%. Zaid averaged 6,419.89 m³ of water per record and a loss of ₹24,805.",
      application:
        "A farm planning team could compare irrigation budgets with expected returns and prioritize pest monitoring during Kharif.",
      limit:
        "Crop mix and farm size vary between seasons. Regional decisions need local data checks, especially where the district and state labels disagree.",
    },
    {
      id: "visits",
      title: "Healthcare and doctor visits",
      category: "Exploratory analysis",
      image: "assets/visits.webp",
      repo: "Healthcare-Analytics-for-Doctor-Visits",
      tools: ["Python", "Pandas", "Matplotlib", "Seaborn", "NumPy"],
      summary: "Average visits rose from 0.08 to 0.81 as the recorded illness score increased from 0 to 5.",
      question: "How does demand for doctor visits vary with reported illness?",
      objective:
        "Compare visit frequency across illness groups and explore whether an overall average hides differences in demand.",
      dataset:
        "5,190 records and 13 source columns, including a row identifier. The data covers visit counts, illness scores, age, gender, income and other health indicators.",
      method:
        "I checked data quality, plotted visit and age distributions, and grouped records by illness score. I compared counts and mean visits for each group, then explored age and gender patterns.",
      metrics: [
        ["5,190", "Records"],
        ["0.08", "Mean visits at 0"],
        ["0.81", "Mean visits at 5"],
      ],
      chart: {
        label: "Mean doctor visits by illness score",
        unit: " visits",
        labels: ["0", "1", "2", "3", "4", "5"],
        values: [0.0785, 0.2955, 0.4038, 0.4207, 0.5766, 0.8136],
        caption: "Each bar shows the average visit count for one illness score, from 0 to 5.",
      },
      findings:
        "Mean visits increased at every score. Scores 2 and 3 had similar averages of 0.40 and 0.42. The highest score group had 236 records, compared with 1,554 at score 0.",
      application:
        "Clinic planners could compare the mix of illness scores with local appointment demand before setting staffing levels.",
      limit:
        "The comparison describes an association. It cannot establish that illness score alone caused the difference or predict an individual’s care needs.",
    },
  ],
  experience: [
    {
      role: "Data Analytics Intern",
      organization: "Edunet Foundation",
      label: "AICTE × VOIS for Tech",
      time: "10 Aug – 10 Oct 2026",
      detail:
        "During a two-month virtual internship, I analyzed agricultural performance and doctor visits. I cleaned the data in Python, compared groups and visualized how crop yields and visit patterns varied.",
    },
    {
      role: "GenAI Powered Data Analytics",
      organization: "Tata",
      label: "Forage job simulation",
      time: "2026",
      detail:
        "I explored delinquency risk, summarized customer patterns and proposed how a collections team could use those findings to prioritize outreach.",
    },
    {
      role: "Data Analytics",
      organization: "Deloitte",
      label: "Forage job simulation",
      time: "2026",
      detail:
        "I built a Tableau dashboard to examine equipment telemetry and used Excel to classify compensation equality scores and flag inconsistencies.",
    },
  ],
  certifications: [
    {
      issuer: "AICTE & VOIS for Tech",
      name: "Data Analytics Internship",
      href: "https://lnkd.in/p/desNixJJ",
    },
    { issuer: "Tata · Forage", name: "GenAI Powered Data Analytics", href: "https://lnkd.in/p/dg4DtqFa" },
    {
      issuer: "Deloitte · Forage",
      name: "Data Analytics Job Simulation",
      href: "https://lnkd.in/p/dDF9tPRx",
    },
  ],
};
