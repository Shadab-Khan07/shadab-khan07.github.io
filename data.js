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
    { icon: "code", name: "Programming & databases", tools: ["Python", "SQL", "MySQL", "Pandas", "NumPy"] },
    {
      icon: "analysis",
      name: "Analysis & forecasting",
      tools: [
        "Data cleaning",
        "Exploratory analysis",
        "Descriptive statistics",
        "Feature engineering",
        "Scikit-learn",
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
      tools: ["Matplotlib", "Seaborn", "Jupyter Notebook", "Google Colab", "VS Code"],
    },
  ],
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
