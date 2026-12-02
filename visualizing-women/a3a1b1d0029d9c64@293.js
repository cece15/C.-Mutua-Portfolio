function _1(md){return(
md`PROJECT `
)}

function _education_attainment_data(FileAttachment){return(
FileAttachment("education_attainment_data.json").json()
)}

function _myTabl(Inputs,education_attainment_data){return(
Inputs.table(education_attainment_data)
)}

function _4(md){return(
md`HYPOTHESIS ONE
The rate of increase in the count of Males is higher than that of Females between 2019 and 2023.`
)}

function _educational_att(){return(
[
  { Year: 2019, Gender: "Female", Count: 26230 },
  { Year: 2019, Gender: "Male", Count: 23332 },
  { Year: 2020, Gender: "Female", Count: 27632 },
  { Year: 2020, Gender: "Male", Count: 24979 },
  { Year: 2021, Gender: "Female", Count: 29175 },
  { Year: 2021, Gender: "Male", Count: 27091 },
  { Year: 2022, Gender: "Female", Count: 30909 },
  { Year: 2022, Gender: "Male", Count: 28109 },
  { Year: 2023, Gender: "Female", Count: 32753 },
  { Year: 2023, Gender: "Male", Count: 31761 }
]
)}

function _chart(d3,educational_att)
{
  // Set the dimensions and margins of the graph
  const margin = { top: 30, right: 80, bottom: 40, left: 60 };
  const svg_width = 600;
  const svg_height = 400;

  // Set up the dimensions for the drawing space
  const group_width = svg_width - margin.left - margin.right;
  const group_height = svg_height - margin.top - margin.bottom;

  // Create the SVG element
  const svg = d3.create("svg")
    .attr("width", svg_width)
    .attr("height", svg_height);

  // Create the group with margin transformation
  const group = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // Normalize the counts
  const baseValues = new Map(
    educational_att
      .filter(d => d.Year === 2019)
      .map(d => [d.Gender, d.Count])
  );
  const normalized_data = educational_att.map(d => ({
    ...d,
    Normalized_Count: d.Count / baseValues.get(d.Gender)
  }));

  // Prepare data for plotting
  const years = [2019, 2020, 2021, 2022, 2023];
  const genders = ["Female", "Male"];
  const plotData = genders.map(gender => ({
    Gender: gender,
    values: years.map(year => ({
      Year: year,
      Normalized_Count: normalized_data.find(d => d.Year === year && d.Gender === gender).Normalized_Count
    }))
  }));

  // Build the x scale (years)
  const x = d3.scaleLinear()
    .domain([2019, 2023])
    .range([0, group_width]);

  // Build the y scale (normalized counts)
  const y = d3.scaleLinear()
    .domain([0.9, d3.max(normalized_data, d => d.Normalized_Count) * 1.1]) // Pad for visibility
    .range([group_height, 0]);

  // Define the line generator
  const line = d3.line()
    .x(d => x(d.Year))
    .y(d => y(d.Normalized_Count));

  // Draw the lines
  group
    .selectAll("myPath")
    .data(plotData)
    .join("path")
    .attr("d", d => line(d.values))
    .style("fill", "none")
    .style("stroke", d => d.Gender === "Female" ? "purple" : "orange")
    .style("opacity", 0.5)
    .style("stroke-width", 2);

  // Draw circles for data points
  group
    .selectAll("myCircles")
    .data(plotData)
    .join("g")
    .selectAll("circle")
    .data(d => d.values.map(v => ({ ...v, Gender: d.Gender })))
    .join("circle")
    .attr("cx", d => x(d.Year))
    .attr("cy", d => y(d.Normalized_Count))
    .attr("r", 4)
    .attr("fill", d => d.Gender === "Female" ? "purple" : "orange");

  // Draw the axes
  group
    .append("g")
    .attr("transform", `translate(0,${group_height})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")))
    .style("font-size", "12px")
    .append("text")
    .attr("x", group_width / 2)
    .attr("y", margin.bottom - 10)
    .attr("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "black")
    .text("Year");

  group
    .append("g")
    .call(d3.axisLeft(y))
    .style("font-size", "12px")
    .append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -group_height / 2)
    .attr("y", -margin.left + 20)
    .attr("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "black")
    .text("Normalized Count (2019 = 1.0)");

  // Add title
  group
    .append("text")
    .attr("x", group_width / 2)
    .attr("y", -margin.top / 2)
    .attr("text-anchor", "middle")
    .style("font-size", "14px")
    .style("fill", "black")
    .text("Normalized Count by Gender Over Years (2019–2023)");

  // Add legend
  const legend = group
    .append("g")
    .attr("transform", `translate(${group_width - 60}, 20)`);

  genders.forEach((gender, i) => {
    legend
      .append("line")
      .attr("x1", 0)
      .attr("x2", 20)
      .attr("y1", i * 20)
      .attr("y2", i * 20)
      .attr("stroke", gender === "Female" ? "purple" : "orange")
      .attr("stroke-width", 2);

    legend
      .append("text")
      .attr("x", 25)
      .attr("y", i * 20 + 5)
      .style("font-size", "12px")
      .text(gender);
  });

  return svg.node();
}


function _7(md){return(
md`INTERPRETATION 
The normalized count for Males increases from 1.0 in 2019 to ~1.36 in 2023, a rise of 36%. Females increase from 1.0 to ~1.25, a rise of 25%. The Male line is consistently steeper, indicating a faster rate of growth.`
)}

function _df_pivot(){return(
[
  {"County":"Genesee","Advanced Degree":2191,"Associate Degree":19553,"Bachelors Degree":22490,"High School Diploma":43441,"Less than High School":11090,"Masters Degree":10426,"No Schooling Completed":1279,"Some College 1 or More Years":26727,"Some College Less Than 1 Year":10697},
  {"County":"Ingham","Advanced Degree":5054,"Associate Degree":9629,"Bachelors Degree":20764,"High School Diploma":17510,"Less than High School":4592,"Masters Degree":12545,"No Schooling Completed":1119,"Some College 1 or More Years":12776,"Some College Less Than 1 Year":6780},
  {"County":"Kalamazoo","Advanced Degree":3308,"Associate Degree":9015,"Bachelors Degree":21188,"High School Diploma":18064,"Less than High School":3880,"Masters Degree":11353,"No Schooling Completed":538,"Some College 1 or More Years":12466,"Some College Less Than 1 Year":5970},
  {"County":"Kent","Advanced Degree":7438,"Associate Degree":23574,"Bachelors Degree":56886,"High School Diploma":51171,"Less than High School":12364,"Masters Degree":25645,"No Schooling Completed":3355,"Some College 1 or More Years":28846,"Some College Less Than 1 Year":15678},
  {"County":"Livingston","Advanced Degree":1736,"Associate Degree":7881,"Bachelors Degree":18309,"High School Diploma":16610,"Less than High School":1968,"Masters Degree":7764,"No Schooling Completed":181,"Some College 1 or More Years":9695,"Some College Less Than 1 Year":5928},
  {"County":"Macomb","Advanced Degree":6228,"Associate Degree":36165,"Bachelors Degree":58278,"High School Diploma":93396,"Less than High School":23205,"Masters Degree":26532,"No Schooling Completed":6412,"Some College 1 or More Years":47205,"Some College Less Than 1 Year":27684},
  {"County":"Oakland","Advanced Degree":21301,"Associate Degree":43722,"Bachelors Degree":132037,"High School Diploma":83520,"Less than High School":18430,"Masters Degree":76956,"No Schooling Completed":4649,"Some College 1 or More Years":60178,"Some College Less Than 1 Year":27034},
  {"County":"Ottawa","Advanced Degree":2052,"Associate Degree":11426,"Bachelors Degree":23133,"High School Diploma":24742,"Less than High School":4026,"Masters Degree":10259,"No Schooling Completed":1027,"Some College 1 or More Years":12557,"Some College Less Than 1 Year":7311},
  {"County":"Washtenaw","Advanced Degree":11828,"Associate Degree":9329,"Bachelors Degree":33083,"High School Diploma":16465,"Less than High School":3926,"Masters Degree":24999,"No Schooling Completed":800,"Some College 1 or More Years":13169,"Some College Less Than 1 Year":5733},
  {"County":"Wayne","Advanced Degree":14206,"Associate Degree":60041,"Bachelors Degree":106040,"High School Diploma":179416,"Less than High School":58140,"Masters Degree":55462,"No Schooling Completed":13393,"Some College 1 or More Years":100868,"Some College Less Than 1 Year":47924}
]
)}

function _9(md){return(
md`HYPOTHESIS TWO

The percentage of women aged 25+ with higher education in Michigan’s top ten populous counties has increased from 2019 to 2023."`
)}

function _top10Counties(){return(
[
  "Wayne", "Oakland", "Macomb", "Kent", "Genesee", 
  "Washtenaw", "Ottawa", "Ingham", "Kalamazoo", "Livingston"
]
)}

function _filteredData(education_attainment_data,top10Counties){return(
education_attainment_data.filter(d =>
  d.Gender === "Female" &&
  top10Counties.includes(d.County)
)
)}

function _nested(d3,filteredData){return(
d3.rollups(
  filteredData,
  v => {
    const total = d3.sum(v, d => d.Count);
    const higherEd = d3.sum(v.filter(d =>
      ["Advanced Degree", "Masters Degree", "Associate Degree"].includes(d.Educational_Level)
    ), d => d.Count);
    const noSchooling = d3.sum(v.filter(d =>
      d.Educational_Level === "No Schooling Completed"
    ), d => d.Count);
    return {
      total,
      higherEd,
      noSchooling,
      HigherEd: (higherEd / total) * 100,
      NoSchooling: (noSchooling / total) * 100
    };
  },
  d => `${d.County}-${d.Year}`
).map(([key, value]) => {
  const [county, year] = key.split("-");
  return {
    County: county,
    Year: +year,
    HigherEd: +value.HigherEd.toFixed(2),
    NoSchooling: +value.NoSchooling.toFixed(2)
  };
})
)}

function _13(nested){return(
nested[0]
)}

function _colorScale(d3){return(
d3.scaleOrdinal()
  .domain(["Wayne", "Oakland", "Macomb", "Kent", "Genesee", "Washtenaw", "Ottawa", "Ingham", "Kalamazoo", "Livingston"])
  .range(d3.schemeCategory10)
)}

function _15(nested){return(
nested.filter(d => d.County === "Washtenaw")
)}

function _16(nested){return(
nested.filter(d => d.HigherEd > 0)
)}

function _higherEdChart(nested,d3,html,colorScale)
{
  const metric = "HigherEd";
  const title = "Higher Education (Advanced, Masters, Associate) — Women 25+ in Michigan’s Top Counties";
  const width = 900;
  const height = 500;
  const margin = { top: 60, right: 150, bottom: 50, left: 60 };

  const data = nested.filter(d => d[metric] != null);
  const years = Array.from(new Set(data.map(d => d.Year))).sort(d3.ascending);

  const x = d3.scalePoint()
    .domain(years)
    .range([margin.left, width - margin.right])
    .padding(0.5);

  const y = d3.scaleLinear()
    .domain([0, 40])
    .nice()
    .range([height - margin.bottom, margin.top]);

  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height);

  // Gridlines
  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
    .selectAll("line").attr("stroke", "#eee");

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
    .selectAll("line").attr("stroke", "#eee");

  // Tooltip
  const tooltip = html`<div style="position: absolute; background: white; padding: 4px 8px; border: 1px solid #ccc; border-radius: 4px; pointer-events: none; font: 12px sans-serif; display: none;"></div>`;
  document.body.appendChild(tooltip);

  colorScale.domain().forEach(county => {
    const lineData = data.filter(d => d.County === county);
    if (!lineData.length) return;

    const line = d3.line()
      .x(d => x(d.Year))
      .y(d => y(d[metric]));

    svg.append("path")
      .datum(lineData)
      .attr("fill", "none")
      .attr("stroke", colorScale(county))
      .attr("stroke-width", 2)
      .attr("d", line);

    svg.append("g")
      .selectAll("circle")
      .data(lineData)
      .join("circle")
      .attr("cx", d => x(d.Year))
      .attr("cy", d => y(d[metric]))
      .attr("r", 4)
      .attr("fill", colorScale(county))
      .on("mouseover", (event, d) => {
        tooltip.style.display = "block";
        tooltip.textContent = `${d.County} (${d.Year}): ${d[metric].toFixed(2)}%`;
      })
      .on("mousemove", event => {
        tooltip.style.left = event.pageX + 10 + "px";
        tooltip.style.top = event.pageY - 20 + "px";
      })
      .on("mouseout", () => {
        tooltip.style.display = "none";
      });
  });

  // Axes
  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

  // Y-axis label
  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", 20)
    .attr("text-anchor", "middle")
    .attr("font-size", "12px")
    .text("% of Women 25+ with Higher Education");

 // X-axis label
  svg.append("text")
    .attr("x", (width - margin.right) / 2)
    .attr("y", height - margin.bottom + 40)
    .attr("text-anchor", "middle")
    .attr("font-size", "12px")
    .text("Year");
  

  // Title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", "18px")
    .attr("font-weight", "bold")
    .text(title);

  // Legend
  const legend = svg.append("g")
    .attr("transform", `translate(${width - margin.right + 20}, ${margin.top})`);

  colorScale.domain().forEach((county, i) => {
    legend.append("circle")
      .attr("cx", 0)
      .attr("cy", i * 20)
      .attr("r", 5)
      .attr("fill", colorScale(county));

    legend.append("text")
      .attr("x", 10)
      .attr("y", i * 20 + 4)
      .attr("font-size", 12)
      .text(county);
  });

  return svg.node();
}


function _18(md){return(
md`INTERPRETATION
Most lines in the graph either increase slightly (e.g., Oakland from ~30% to ~31%, Ingham from ~25% to ~26%) or remain stable (e.g., Wayne at ~15%). A few counties show very minor declines (e.g., Genesee from ~19% to ~18%), but the overall impression is of stability or slight growth.`
)}

function _19(md){return(
md`HYPOTHESIS THREE
The percentage of women aged 25+ with no schooling completed has increased in most of Michigan’s top ten populous counties from 2019 to 2023.`
)}

function _noSchoolingChart(nested,d3,html,colorScale)
{
  const metric = "NoSchooling";
  const title = "No Schooling Completed — Women 25+ in Michigan’s Top Counties";
  const width = 900;
  const height = 500;
  const margin = { top: 60, right: 150, bottom: 50, left: 60 };

  const data = nested.filter(d => d[metric] != null);
  const years = Array.from(new Set(data.map(d => d.Year))).sort(d3.ascending);

  const x = d3.scalePoint()
    .domain(years)
    .range([margin.left, width - margin.right])
    .padding(0.5);

  const y = d3.scaleLinear()
    .domain([0, 2])
    .nice()
    .range([height - margin.bottom, margin.top]);

  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height);

  const tooltip = html`<div style="position: absolute; background: white; padding: 4px 8px; border: 1px solid #ccc; border-radius: 4px; pointer-events: none; font: 12px sans-serif; display: none;"></div>`;
  document.body.appendChild(tooltip);

  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
    .selectAll("line").attr("stroke", "#eee");

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
    .selectAll("line").attr("stroke", "#eee");

  colorScale.domain().forEach(county => {
    const lineData = data.filter(d => d.County === county);
    if (!lineData.length) return;

    const line = d3.line()
      .x(d => x(d.Year))
      .y(d => y(d[metric]));

    svg.append("path")
      .datum(lineData)
      .attr("fill", "none")
      .attr("stroke", colorScale(county))
      .attr("stroke-width", 2)
      .attr("d", line);

    svg.append("g")
      .selectAll("circle")
      .data(lineData)
      .join("circle")
      .attr("cx", d => x(d.Year))
      .attr("cy", d => y(d[metric]))
      .attr("r", 4)
      .attr("fill", colorScale(county))
      .on("mouseover", (event, d) => {
        tooltip.style.display = "block";
        tooltip.textContent = `${d.County} (${d.Year}): ${d[metric].toFixed(2)}%`;
      })
      .on("mousemove", event => {
        tooltip.style.left = event.pageX + 10 + "px";
        tooltip.style.top = event.pageY - 20 + "px";
      })
      .on("mouseout", () => {
        tooltip.style.display = "none";
      });
  });

  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")));

  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", 20)
    .attr("text-anchor", "middle")
    .attr("font-size", "12px")
    .text("% of Women 25+ with No Schooling Completed");

  // X-axis label
  svg.append("text")
    .attr("x", (width - margin.right) / 2)
    .attr("y", height - margin.bottom + 40)
    .attr("text-anchor", "middle")
    .attr("font-size", "12px")
    .text("Year");

  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", "18px")
    .attr("font-weight", "bold")
    .text(title);

  const legend = svg.append("g")
    .attr("transform", `translate(${width - margin.right + 20}, ${margin.top})`);

  colorScale.domain().forEach((county, i) => {
    legend.append("circle")
      .attr("cx", 0)
      .attr("cy", i * 20)
      .attr("r", 5)
      .attr("fill", colorScale(county));

    legend.append("text")
      .attr("x", 10)
      .attr("y", i * 20 + 4)
      .attr("font-size", 12)
      .text(county);
  });

  return svg.node();
}


function _21(md){return(
md`INTERPRETATION

While not all counties show an increase (e.g., Livingston decreases, Kalamazoo fluctuates), several counties, including the largest ones like Wayne, Macomb, and Kent, show upward trends. For example, Wayne increases from ~1.8% to ~2.0%, and Macomb from ~1.6% to ~1.9%. This suggests a general trend of increasing rates in many counties, possibly due to socioeconomic factors, immigration patterns, or lack of educational access.`
)}

function _22(md){return(
md`HYPOTHESIS FOUR

Counties with higher percentages of women aged 25+ with advanced educational attainment (Bachelors, Masters, or Advanced Degrees) in 2023 have lower percentages of women with no schooling completed or less than high school education`
)}

function _edu2023(education_attainment_data,top10Counties){return(
education_attainment_data.filter(d =>
  +d.Year === 2023 &&  // <-- cast to number
  d.Gender === "Female" &&
  top10Counties.includes(d.County)
)
)}

function _24(education_attainment_data){return(
education_attainment_data.filter(d => d.Year === 2023)
)}

function _eduStackData(d3,edu2023){return(
d3.groups(edu2023, d => d.County)
  .flatMap(([county, records]) => {
    const total = d3.sum(records, d => d.Count);
    return records.map(d => ({
      County: county,
      Educational_Level: d.Educational_Level,
      Percentage: (d.Count / total) * 100
    }));
  })
)}

function _stackedBarChart(eduStackData,d3)
{
  const data = eduStackData; // [{ County, Educational_Level, Percentage }]

  const width = 960;
  const height = 500;
  const margin = { top: 60, right: 250, bottom: 40, left: 120 };

  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height);

  // Get unique values
  const counties = Array.from(new Set(data.map(d => d.County)));
  const levels = Array.from(new Set(data.map(d => d.Educational_Level)));

  // Stack the data
  const stacked = d3.stack()
    .keys(levels)
    .value((group, key) => {
      const item = group.find(d => d.Educational_Level === key);
      return item ? item.Percentage : 0;
    })
    (d3.groups(data, d => d.County).map(([county, records]) => records));

  const y = d3.scaleBand()
    .domain(counties)
    .range([margin.top, height - margin.bottom])
    .padding(0.2);

  const x = d3.scaleLinear()
    .domain([0, 100])
    .range([margin.left, width - margin.right]);

  const color = d3.scaleOrdinal()
    .domain(levels)
    .range(d3.schemeTableau10.concat(d3.schemePastel1)); // extended for enough colors

  // Title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", "20px")
    .attr("font-weight", "bold")
    .text("Educational Attainment Among Women Aged 25+ in Michigan’s Top 10 Counties (2023)");

  //Y-axis
  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2)
    .attr("y", 10)
    .attr("text-anchor", "middle")
    .attr("font-size", "12px")
    .text("County");
  

  // Draw bars
  svg.append("g")
    .selectAll("g")
    .data(stacked)
    .join("g")
      .attr("fill", d => color(d.key))
    .selectAll("rect")
    .data(d => d.map(v => ({ ...v, key: d.key })))
    .join("rect")
      .attr("y", d => y(d.data[0].County))
      .attr("x", d => x(d[0]))
      .attr("width", d => x(d[1]) - x(d[0]))
      .attr("height", y.bandwidth());

  // X Axis
  svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).ticks(10).tickFormat(d => d + "%"));

  // Y Axis
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y));

  // Legend (vertical, right-aligned)
  const legend = svg.append("g")
    .attr("transform", `translate(${width - margin.right + 20}, ${margin.top})`);

  levels.forEach((level, i) => {
    const legendRow = legend.append("g")
      .attr("transform", `translate(0, ${i * 20})`);

    legendRow.append("rect")
      .attr("width", 14)
      .attr("height", 14)
      .attr("fill", color(level));

    legendRow.append("text")
      .attr("x", 18)
      .attr("y", 11)
      .attr("font-size", 12)
      .text(level);
  });

  return svg.node();
}


function _27(md){return(
md`INTERPRETATION

The largest segments are typically "High School Diploma" (green) and "Some College 1 or More Years" (pink), each often making up 20–30% of the total. This suggests that the majority of women aged 25+ in these counties have at least a high school education and often some college experience, reflecting a baseline of educational attainment.
The graph shows that counties like Washtenaw and Oakland, which have large segments for Bachelors (red), Masters (yellow), and Advanced Degrees (cyan), have very small segments for Less than High School (blue) and No Schooling Completed (purple). For example, Washtenaw has ~25% Bachelors and ~15% Masters but only ~5% combined for Less than High School and No Schooling. In contrast, Wayne has smaller higher education segments (~10% Bachelors, ~5% Masters) but a larger segment for Less than High School (~15%) and No Schooling (~2%). This suggests an inverse relationship between higher and lower educational attainment.`
)}

function _28(md){return(
md`HYPOTHESIS FIVE

In Ottawa County in 2023, women aged 25+ are more likely to have a High School Diploma as their highest education level compared to men, while men are more likely to have a Bachelors Degree.`
)}

function _ottawaData(education_attainment_data){return(
education_attainment_data.filter(d =>
  d.County === "Ottawa" &&
  d.Year >= 2019 && d.Year <= 2023
)
)}

function _radarData(d3,ottawaData){return(
d3.groups(ottawaData, d => `${d.Gender}-${d.Year}`)
  .map(([key, values]) => {
    const [gender, year] = key.split("-");
    const total = d3.sum(values, d => d.Count);

    const levelMap = d3.rollup(
      values,
      v => d3.sum(v, d => d.Count) / total * 100,
      d => d.Educational_Level
    );

    return (
      {
        group: `${gender} ${year}`,
        ...Object.fromEntries(levelMap)  
      }
    );
  })
)}

function _radar2023(radarData){return(
radarData.filter(d => d.group.endsWith("2023"))
)}

function _educationLevels(radar2023){return(
Array.from(
  new Set(
    radar2023.flatMap(d => Object.keys(d)).filter(k => k !== "group")
  )
)
)}

function _yearsAvailable(){return(
[2019, 2020, 2021, 2022, 2023]
)}

function _selectedYear(Inputs){return(
Inputs.select(
  ["2019", "2020", "2021", "2022", "2023"],
  {
    label: "Select Year",
    value: "2023"
  }
)
)}

function _radarChartWithDropdown(radarData,selectedYear,d3,DOM,html)
{

  const data = radarData.filter(d => d.group.endsWith(String(selectedYear)));
  const width = 600;
  const height = 600;
  const radius = 250;
  const levels = 5;
  const duration = 700;

  const svg = d3.select(DOM.svg(width, height));

  const centerX = width / 2;
  const centerY = height / 2;

  const educationLevels = Array.from(
    new Set(
      data.flatMap(d => Object.keys(d)).filter(k => k !== "group")
    )
  );

  const angleSlice = (2 * Math.PI) / educationLevels.length;

  const rScale = d3.scaleLinear()
    .domain([0, d3.max(radarData.flatMap(d =>
      educationLevels.map(l => d[l] || 0)
    ))])
    .range([0, radius]);

  // Tooltip
  const tooltip = html`<div style="position: absolute; background: white; padding: 6px 10px; border: 1px solid #aaa; border-radius: 4px; pointer-events: none; font: 12px sans-serif; display: none;"></div>`;
  document.body.appendChild(tooltip);

  // Draw grid
  for (let level = 1; level <= levels; level++) {
    const r = radius * level / levels;
    svg.append("circle")
      .attr("cx", centerX)
      .attr("cy", centerY)
      .attr("r", r)
      .attr("fill", "none")
      .attr("stroke", "#ccc")
      .attr("stroke-dasharray", "2,2");
  }

  // Axes + Labels
  educationLevels.forEach((level, i) => {
    const angle = i * angleSlice - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    svg.append("line")
      .attr("x1", centerX)
      .attr("y1", centerY)
      .attr("x2", x)
      .attr("y2", y)
      .attr("stroke", "#aaa");

    svg.append("text")
      .attr("x", x)
      .attr("y", y)
      .attr("text-anchor", x < centerX ? "end" : "start")
      .attr("alignment-baseline", "middle")
      .attr("font-size", 11)
      .text(level);
  });

  const colors = d3.scaleOrdinal()
    .domain(data.map(d => d.group))
    .range(["#1f77b4", "#ff7f0e"]);

  const line = d3.lineRadial()
    .radius((d, i) => rScale(d))
    .angle((d, i) => i * angleSlice)
    .curve(d3.curveLinearClosed);

  // Bind + transition
  const paths = svg.selectAll(".radar-path")
    .data(data, d => d.group);

  paths.enter()
    .append("path")
    .attr("class", "radar-path")
    .attr("transform", `translate(${centerX},${centerY})`)
    .attr("fill", d => colors(d.group))
    .attr("fill-opacity", 0.3)
    .attr("stroke", d => colors(d.group))
    .attr("stroke-width", 2)
    .attr("d", d => line(educationLevels.map(l => d[l] || 0)))
    .on("mousemove", function(event, d) {
      const pos = d3.pointer(event);
      tooltip.style.display = "block";
      tooltip.style.left = event.pageX + 10 + "px";
      tooltip.style.top = event.pageY - 20 + "px";
      tooltip.innerHTML = `<strong>${d.group}</strong><br>${educationLevels.map(
        l => `${l}: ${d[l]?.toFixed(1) ?? 0}%`
      ).join("<br>")}`;
    })
    .on("mouseout", () => tooltip.style.display = "none")
    .merge(paths)
    .transition()
    .duration(duration)
    .attr("d", d => line(educationLevels.map(l => d[l] || 0)));

  paths.exit().remove();

  // Legend
  const legend = svg.append("g")
    .attr("transform", `translate(${width - 140}, 40)`);

  data.forEach((group, i) => {
    legend.append("circle")
      .attr("cx", 0)
      .attr("cy", i * 20)
      .attr("r", 5)
      .attr("fill", colors(group.group));

    legend.append("text")
      .attr("x", 10)
      .attr("y", i * 20 + 4)
      .attr("font-size", 12)
      .text(group.group);
  });

  // Title
  svg.append("text")
    .attr("x", centerX)
    .attr("y", 30)
    .attr("text-anchor", "middle")
    .attr("font-size", 16)
    .attr("font-weight", "bold")
    .text(`Educational Attainment in Ottawa (${selectedYear}) — Male vs Female`);

  return svg.node();
}


function _36(md){return(
md`INTERPRETATION

The radar chart shows that the blue line (Females) extends further out on the "High School Diploma" axis compared to the orange line (Males), indicating a higher percentage of women at this level. Conversely, the orange line extends further on the "Bachelors Degree" axis, showing a higher percentage of men with a bachelor’s degree.`
)}

function _37(md){return(
md`HYPOTHESIS SIX

In 2023, women aged 25+ in Michigan’s top ten populous counties are more likely to have completed a degree than to have only some college education.`
)}

function _postSecondaryByCounty(d3,education_attainment_data){return(
d3.groups(education_attainment_data, d => d.County)
  .map(([county, records]) => {
    const total = d3.sum(records, d => d.Count);
    
    const someCollege = d3.sum(
      records.filter(d => 
        ["Some College Less Than 1 Year", "Some College 1 or More Years"].includes(d.Educational_Level)
      ),
      d => d.Count
    );

    const completedDegree = d3.sum(
      records.filter(d =>
        ["Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"].includes(d.Educational_Level)
      ),
      d => d.Count
    );

    return {
      County: county,
      SomeCollegePct: someCollege / total * 100,
      DegreePct: completedDegree / total * 100
    };
  })
)}

function _groupedData(postSecondaryByCounty){return(
postSecondaryByCounty.flatMap(d => [
  { County: d.County, Category: "Some College", Percentage: d.SomeCollegePct },
  { County: d.County, Category: "Completed Degree", Percentage: d.DegreePct }
])
)}

function _groupedBarChart(top10Counties,d3,groupedData)
{
  const margin = { top: 50, right: 30, bottom: 40, left: 120 };
  const width = 800;
  const height = 40 * top10Counties.length;

  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height + margin.top + margin.bottom);

  const group = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

  const counties = Array.from(new Set(groupedData.map(d => d.County)));
  const categories = ["Some College", "Completed Degree"];

  const y0 = d3.scaleBand()
    .domain(counties)
    .rangeRound([0, height])
    .paddingInner(0.2);

  const y1 = d3.scaleBand()
    .domain(categories)
    .rangeRound([0, y0.bandwidth()])
    .padding(0.05);

  const x = d3.scaleLinear()
    .domain([0, d3.max(groupedData, d => d.Percentage)])
    .nice()
    .range([0, width - margin.left - margin.right]);

  const color = d3.scaleOrdinal()
    .domain(categories)
    .range(["steelblue", "darkorange"]);

  group.append("g").call(d3.axisLeft(y0));
  group.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

  group.append("g")
    .selectAll("g")
    .data(groupedData)
    .join("g")
    .attr("transform", d => `translate(0,${y0(d.County) + y1(d.Category)})`)
    .append("rect")
    .attr("x", 0)
    .attr("width", d => x(d.Percentage))
    .attr("height", y1.bandwidth())
    .attr("fill", d => color(d.Category))
    .append("title")
    .text(d => `${d.Category}: ${d.Percentage.toFixed(1)}%`);

  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", 16)
    .attr("font-weight", "bold")
    .text("Some College vs Completed Degrees by County");

  const legend = svg.append("g")
    .attr("transform", `translate(${width - 200}, ${margin.top})`);

  categories.forEach((cat, i) => {
    const g = legend.append("g").attr("transform", `translate(0, ${i * 20})`);
    g.append("rect").attr("width", 14).attr("height", 14).attr("fill", color(cat));
    g.append("text").attr("x", 20).attr("y", 11).text(cat).attr("font-size", 12);
  });

  return svg.node(); 

}


function _41(md){return(
md`INTERPRETATION 

The graph shows that in every county, the orange bar (Completed Degrees) is longer than the blue bar (Some College). The gap is largest in Washtenaw (~55% vs. ~20%) and Oakland (~50% vs. ~25%), which are known for higher educational attainment (from previous graphs), while the gap is smaller in Wayne (~30% vs. ~35%) and Macomb (~35% vs. ~30%), which have lower overall attainment.`
)}

function _dumbbellChart(postSecondaryByCounty,d3)
{

  const margin = { top: 60, right: 40, bottom: 40, left: 120 };
  const width = 800;
  const height = 40 * postSecondaryByCounty.length;

  const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height + margin.top + margin.bottom);

  const group = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const counties = postSecondaryByCounty.map(d => d.County);
  const y = d3.scaleBand()
    .domain(counties)
    .range([0, height])
    .padding(0.4);

  const x = d3.scaleLinear()
    .domain([0, d3.max(postSecondaryByCounty, d => Math.max(d.SomeCollegePct, d.DegreePct))])
    .nice()
    .range([0, width - margin.left - margin.right]);

  // Axes
  group.append("g")
    .call(d3.axisLeft(y));

  group.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

  // Dumbbell lines
  group.selectAll(".line")
    .data(postSecondaryByCounty)
    .join("line")
    .attr("x1", d => x(d.SomeCollegePct))
    .attr("x2", d => x(d.DegreePct))
    .attr("y1", d => y(d.County) + y.bandwidth() / 2)
    .attr("y2", d => y(d.County) + y.bandwidth() / 2)
    .attr("stroke", "#aaa")
    .attr("stroke-width", 2);

  // Left dots – Some College
  group.selectAll(".left-dot")
    .data(postSecondaryByCounty)
    .join("circle")
    .attr("cx", d => x(d.SomeCollegePct))
    .attr("cy", d => y(d.County) + y.bandwidth() / 2)
    .attr("r", 5)
    .attr("fill", "steelblue")
    .append("title")
    .text(d => `Some College: ${d.SomeCollegePct.toFixed(1)}%`);

  // Right dots – Degree
  group.selectAll(".right-dot")
    .data(postSecondaryByCounty)
    .join("circle")
    .attr("cx", d => x(d.DegreePct))
    .attr("cy", d => y(d.County) + y.bandwidth() / 2)
    .attr("r", 5)
    .attr("fill", "darkorange")
    .append("title")
    .text(d => `Completed Degree: ${d.DegreePct.toFixed(1)}%`);

  // Title
  svg.append("text")
    .attr("x", width / 2)
    .attr("y", margin.top / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", 16)
    .attr("font-weight", "bold")
    .text("Gap Between 'Some College' and Completed Degrees by County");

  return svg.node();
}


function _dashboard(htl,$0,$1,$2,$3,$4,$5,$6){return(
htl.html`
<div style="display: flex; flex-direction: column; gap: 50px; padding: 20px; max-width: 1200px; margin: auto;">
  <h1 style="text-align: center;">Player Stats Dashboard</h1>
</div> 
${$0}
${$1}
${$2}
 ${$3}
 ${$4}
${$5}
${$6}
<div>`
)}

function _44(md){return(
md`INTERPRETATION 

This chart shows the difference between women who started college but didn’t finish (blue dots) and those who completed a degree (orange dots) in 2023. The lines show how big the gap is in each county. Washtenaw and Oakland have the biggest gaps, meaning many more women finish degrees there. Wayne has the smallest gap, meaning the numbers are closer, with more women stopping at some college.`
)}

function _45(md){return(
md`DASHBOARD`
)}

function _data(FileAttachment){return(
FileAttachment("education_attainment_data.json").json()
)}

function _47(md){return(
md`# Educational Attainment Dashboard (Michigan, 2019-2023)

This dashboard shows educational attainment trends for women aged 25+ in Michigan’s top counties, with some gender comparisons.`
)}

function _d3(require){return(
require("d3@7")
)}

function _selectedCounty(Inputs,data){return(
Inputs.select(data.map(d => d.County).filter((v, i, a) => a.indexOf(v) === i), { label: "County", value: "Genesee" })
)}

function _selectedYear1(Inputs){return(
Inputs.select(["2019", "2020", "2021", "2022", "2023"], { label: "Year (for Ottawa Gender Comparison)", value: "2023" })
)}

function _filteredData1(data,selectedCounty){return(
data.filter(d => d.County === selectedCounty)
)}

function _52(md){return(
md`No Schooling Data (Hypothesis 3):`
)}

function _nestedNoSchooling(data,selectedCounty)
{
  const womenData = data.filter(d => d.Gender === "Female");
  const totals = {};
  womenData.forEach(d => {
    const key = `${d.County}-${d.Year}`;
    if (!totals[key]) totals[key] = 0;
    totals[key] += +d.Count;
  });

  const result = womenData
    .filter(d => d.Educational_Level === "No Schooling Completed")
    .map(d => ({
      County: d.County,
      Year: +d.Year,
      NoSchooling: (d.Count / totals[`${d.County}-${d.Year}`]) * 100,
    }))
    .filter(d => d.County === selectedCounty);
  return result;
}


function _54(md){return(
md`Higher Education Data (Hypothesis 2):`
)}

function _nestedHigherEd(data,selectedCounty)
{
  const higherEdLevels = ["Associate Degree", "Masters Degree", "Advanced Degree"];
  const womenData = data.filter(d => d.Gender === "Female");
  const totals = {};
  womenData.forEach(d => {
    const key = `${d.County}-${d.Year}`;
    if (!totals[key]) totals[key] = 0;
    totals[key] += +d.Count;
  });

  return womenData
    .filter(d => higherEdLevels.includes(d.Educational_Level))
    .map(d => {
      const total = totals[`${d.County}-${d.Year}`];
      return {
        County: d.County,
        Year: +d.Year,
        HigherEd: total ? (d.Count / total) * 100 : 0,
      };
    })
    .reduce((acc, d) => {
      const existing = acc.find(e => e.County === d.County && e.Year === d.Year);
      if (existing) {
        existing.HigherEd += d.HigherEd;
      } else {
        acc.push(d);
      }
      return acc;
    }, [])
    .filter(d => d.County === selectedCounty);
}


function _56(md){return(
md`Stacked Bar Chart Data (Hypothesis 4):`
)}

function _eduStackData1(data,selectedCounty)
{
  const women2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
  const totals = {};
  women2023.forEach(d => {
    if (!totals[d.County]) totals[d.County] = 0;
    totals[d.County] += +d.Count;
  });

  return women2023
    .map(d => ({
      County: d.County,
      Educational_Level: d.Educational_Level,
      Percentage: (d.Count / totals[d.County]) * 100,
    }))
    .filter(d => d.County === selectedCounty);
}


function _58(md){return(
md`eduStackData = {
  const women2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
  const totals = {};
  women2023.forEach(d => {
    if (!totals[d.County]) totals[d.County] = 0;
    totals[d.County] += +d.Count;
  });

  return women2023.map(d => ({
    County: d.County,
    Educational_Level: d.Educational_Level,
    Percentage: (d.Count / totals[d.County]) * 100,
  })).filter(d => d.County === selectedCounty);
}`
)}

function _radarData1(data,selectedYear)
{
  const ottawaData = data.filter(d => d.County === "Ottawa" && d.Year === String(selectedYear));
  const totals = {};
  ottawaData.forEach(d => {
    const key = `${d.Gender}-${d.Year}`;
    if (!totals[key]) totals[key] = 0;
    totals[key] += +d.Count;
  });

  const educationLevels = ["No Schooling Completed", "Less than High School", "High School", "Some College Less Than 1 Year", "Some College 1 or More Years", "Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"];
  return ["Female", "Male"].map(gender => {
    const groupData = ottawaData.filter(d => d.Gender === gender);
    const total = totals[`${gender}-${selectedYear}`];
    const entry = { group: `${gender} (${selectedYear})` };
    educationLevels.forEach(level => {
      const count = groupData
        .filter(d => d.Educational_Level === level)
        .reduce((sum, d) => sum + +d.Count, 0);
      entry[level] = total ? (count / total) * 100 : 0;
    });
    return entry;
  });
}


function _60(md){return(
md`Radar Chart Data (Hypothesis 5):`
)}

function _61(md){return(
md`Grouped Bar and Dumbbell Chart Data (Hypotheses 6 and 7):`
)}

function _groupedAndDumbbellData(data,selectedCounty)
{
  const female2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
  const totals = {};
  female2023.forEach(d => {
    if (!totals[d.County]) totals[d.County] = 0;
    totals[d.County] += +d.Count;
  });

  const categories = {
    "Some College": ["Some College 1 or More Years", "Some College Less Than 1 Year"],
    "Completed Degree": ["Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"],
  };

  const summaryData = [];
  Object.keys(categories).forEach(category => {
    const levels = categories[category];
    female2023
      .filter(d => levels.includes(d.Educational_Level))
      .forEach(d => {
        const total = totals[d.County];
        const existing = summaryData.find(s => s.County === d.County && s.Category === category);
        if (existing) {
          existing.Percentage += (d.Count / total) * 100;
        } else {
          summaryData.push({
            County: d.County,
            Category: category,
            Percentage: total ? (d.Count / total) * 100 : 0,
          });
        }
      });
  });

  const groupedData = summaryData.filter(d => d.County === selectedCounty);
  const postSecondaryByCounty = [];
  const counties = Array.from(new Set(summaryData.map(d => d.County)));
  counties.forEach(county => {
    const someCollege = summaryData.find(d => d.County === county && d.Category === "Some College") || { Percentage: 0 };
    const completedDegree = summaryData.find(d => d.County === county && d.Category === "Completed Degree") || { Percentage: 0 };
    postSecondaryByCounty.push({
      County: county,
      SomeCollegePct: someCollege.Percentage,
      DegreePct: completedDegree.Percentage,
    });
  });

  return { groupedData, postSecondaryByCounty: postSecondaryByCounty.filter(d => d.County === selectedCounty) };
}


function _63(height,margin,d,metric,width,i,y0,y1,centerX,centerY,educationLevels,selectedYear,gender,htl){return(
htl.html`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Educational Attainment Dashboard (Michigan, 2019-2023)</title>
  <script src="https://d3js.org/d3.v7.min.js"></script>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .dashboard-container {
      max-width: 100%;
      margin: 0 auto;
    }
    .dashboard-container h1 {
      text-align: center;
      color: #2c3e50;
    }
    .dashboard-container h2 {
      color: #34495e;
      margin-top: 20px;
    }
    .filters {
      text-align: center;
      margin-bottom: 20px;
    }
    .filters select {
      padding: 5px;
      margin: 0 10px;
      font-size: 14px;
    }
    .chart-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
      gap: 20px;
    }
    .chart-section {
      margin-bottom: 20px;
      display: flex;
      justify-content: center;
    }
    .tooltip {
      position: absolute;
      background: white;
      padding: 4px 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      pointer-events: none;
      font: 12px sans-serif;
      display: none;
    }
  </style>
</head>
<body>
  <div class="dashboard-container">
    <h1>Educational Attainment Dashboard (Michigan, 2019-2023)</h1>
    <p style="text-align: center;">This dashboard provides an overview of educational attainment trends and comparisons for women aged 25+ in Michigan’s top counties, with a gender comparison for Ottawa County.</p>
    <div class="filters">
      <label for="county-select">County:</label>
      <select id="county-select"></select>
      <label for="year-select">Year (for Ottawa Gender Comparison):</label>
      <select id="year-select">
        <option value="2019">2019</option>
        <option value="2020">2020</option>
        <option value="2021">2021</option>
        <option value="2022">2022</option>
        <option value="2023" selected>2023</option>
      </select>
    </div>
    <div id="trends-section">
      <h2>Trends Over Time</h2>
      <div id="trends-grid" class="chart-grid"></div>
    </div>
    <div id="distribution-section" class="chart-section">
      <h2>Educational Distribution in 2023</h2>
      <div id="stacked-bar-chart"></div>
    </div>
    <div id="comparisons-section">
      <h2>Comparisons in 2023</h2>
      <div id="comparisons-grid" class="chart-grid"></div>
    </div>
    <div id="gender-section" class="chart-section">
      <h2>Gender Comparison in Ottawa</h2>
      <div id="radar-chart"></div>
    </div>
  </div>

  <script>
    // Embed your JSON data here (replace with your actual data)
    const data = /* PASTE YOUR education_attainment_data.json CONTENT HERE */;

    // Initialize filters
    const countySelect = document.getElementById("county-select");
    const yearSelect = document.getElementById("year-select");
    const counties = Array.from(new Set(data.map(d => d.County)));
    counties.forEach(county => {
      const option = document.createElement("option");
      option.value = county;
      option.text = county;
      if (county === "Genesee") option.selected = true;
      countySelect.appendChild(option);
    });

    // Color scale for line charts
    const colorScale = d3.scaleOrdinal()
      .domain(counties)
      .range(d3.schemeCategory10);

    // Chart functions
    function createNoSchoolingChart(data) {
      const metric = "NoSchooling";
      const title = "No Schooling Completed — Women 25+ in Michigan’s Top Counties";
      const width = 900;
      const height = 500;
      const margin = { top: 60, right: 150, bottom: 50, left: 60 };

      const filteredData1 = data.filter(d => d[metric] != null);
      const years = Array.from(new Set(filteredData1.map(d => d.Year))).sort(d3.ascending);

      const x = d3.scalePoint()
        .domain(years)
        .range([margin.left, width - margin.right])
        .padding(0.5);

      const y = d3.scaleLinear()
        .domain([0, 2])
        .nice()
        .range([height - margin.bottom, margin.top]);

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      colorScale.domain().forEach(county => {
        const lineData = filteredData1.filter(d => d.County === county);
        if (!lineData.length) return;

        const line = d3.line()
          .x(d => x(d.Year))
          .y(d => y(d[metric]));

        svg.append("path")
          .datum(lineData)
          .attr("fill", "none")
          .attr("stroke", colorScale(county))
          .attr("stroke-width", 2)
          .attr("d", line);

        svg.append("g")
          .selectAll("circle")
          .data(lineData)
          .join("circle")
          .attr("cx", d => x(d.Year))
          .attr("cy", d => y(d[metric]))
          .attr("r", 4)
          .attr("fill", colorScale(county))
          .on("mouseover", (event, d) => {
            tooltip.style("display", "block")
              .text(\`${d.County} (${d.Year}): ${d[metric].toFixed(2)}%\`);
          })
          .on("mousemove", (event) => {
            tooltip.style("left", (event.pageX + 10) + "px")
              .style("top", (event.pageY - 20) + "px");
          })
          .on("mouseout", () => {
            tooltip.style("display", "none");
          });
      });

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickFormat(d3.format("d")));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("% of Women 25+ with No Schooling Completed");

      svg.append("text")
        .attr("x", (width - margin.right) / 2)
        .attr("y", height - margin.bottom + 40)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("Year");

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "18px")
        .attr("font-weight", "bold")
        .text(title);

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      colorScale.domain().forEach((county, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colorScale(county));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(county);
      });

      return svg.node();
    }

    function createHigherEdChart(data) {
      const metric = "HigherEd";
      const title = "Higher Education (Advanced, Masters, Associate) — Women 25+ in Michigan’s Top Counties";
      const width = 900;
      const height = 500;
      const margin = { top: 60, right: 150, bottom: 50, left: 60 };

      const filteredData1 = data.filter(d => d[metric] != null);
      const years = Array.from(new Set(filteredData1.map(d => d.Year))).sort(d3.ascending);

      const x = d3.scalePoint()
        .domain(years)
        .range([margin.left, width - margin.right])
        .padding(0.5);

      const y = d3.scaleLinear()
        .domain([0, 40])
        .nice()
        .range([height - margin.bottom, margin.top]);

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      colorScale.domain().forEach(county => {
        const lineData = filteredData1.filter(d => d.County === county);
        if (!lineData.length) return;

        const line = d3.line()
          .x(d => x(d.Year))
          .y(d => y(d[metric]));

        svg.append("path")
          .datum(lineData)
          .attr("fill", "none")
          .attr("stroke", colorScale(county))
          .attr("stroke-width", 2)
          .attr("d", line);

        svg.append("g")
          .selectAll("circle")
          .data(lineData)
          .join("circle")
          .attr("cx", d => x(d.Year))
          .attr("cy", d => y(d[metric]))
          .attr("r", 4)
          .attr("fill", colorScale(county))
          .on("mouseover", (event, d) => {
            tooltip.style("display", "block")
              .text(\`${d.County} (${d.Year}): ${d[metric].toFixed(2)}%\`);
          })
          .on("mousemove", (event) => {
            tooltip.style("left", (event.pageX + 10) + "px")
              .style("top", (event.pageY - 20) + "px");
          })
          .on("mouseout", () => {
            tooltip.style("display", "none");
          });
      });

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickFormat(d3.format("d")));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("% of Women 25+ with Higher Education");

      svg.append("text")
        .attr("x", (width - margin.right) / 2)
        .attr("y", height - margin.bottom + 40)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("Year");

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "18px")
        .attr("font-weight", "bold")
        .text(title);

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      colorScale.domain().forEach((county, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colorScale(county));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(county);
      });

      return svg.node();
    }

    function createStackedBarChart(data) {
      const width = 960;
      const height = 500;
      const margin = { top: 60, right: 250, bottom: 40, left: 120 };

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const counties = Array.from(new Set(data.map(d => d.County)));
      const levels = Array.from(new Set(data.map(d => d.Educational_Level)));

      const stacked = d3.stack()
        .keys(levels)
        .value((group, key) => {
          const item = group.find(d => d.Educational_Level === key);
          return item ? item.Percentage : 0;
        })
        (d3.groups(data, d => d.County).map(([county, records]) => records));

      const y = d3.scaleBand()
        .domain(counties)
        .range([margin.top, height - margin.bottom])
        .padding(0.2);

      const x = d3.scaleLinear()
        .domain([0, 100])
        .range([margin.left, width - margin.right]);

      const color = d3.scaleOrdinal()
        .domain(levels)
        .range(d3.schemeTableau10.concat(d3.schemePastel1));

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "20px")
        .attr("font-weight", "bold")
        .text("Educational Attainment Among Women Aged 25+ in Michigan’s Top 10 Counties (2023)");

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 10)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("County");

      svg.append("g")
        .selectAll("g")
        .data(stacked)
        .join("g")
        .attr("fill", d => color(d.key))
        .selectAll("rect")
        .data(d => d.map(v => ({ ...v, key: d.key })))
        .join("rect")
        .attr("y", d => y(d.data[0].County))
        .attr("x", d => x(d[0]))
        .attr("width", d => x(d[1]) - x(d[0]))
        .attr("height", y.bandwidth());

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).ticks(10).tickFormat(d => d + "%"));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y));

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      levels.forEach((level, i) => {
        const legendRow = legend.append("g")
          .attr("transform", \`translate(0, ${i * 20})\`);

        legendRow.append("rect")
          .attr("width", 14)
          .attr("height", 14)
          .attr("fill", color(level));

        legendRow.append("text")
          .attr("x", 18)
          .attr("y", 11)
          .attr("font-size", 12)
          .text(level);
      });

      return svg.node();
    }

    function createGroupedBarChart(data) {
      const margin = { top: 50, right: 30, bottom: 40, left: 120 };
      const width = 800;
      const calculatedHeight = 40 * data.length;
      const height = calculatedHeight < 100 ? 100 : calculatedHeight; // Ensure minimum height

      if (data.length === 0) {
        const svg = d3.create("svg")
          .attr("width", width)
          .attr("height", height + margin.top + margin.bottom);

        svg.append("text")
          .attr("x", width / 2)
          .attr("y", (height + margin.top + margin.bottom) / 2)
          .attr("text-anchor", "middle")
          .attr("font-size", 16)
          .text("No Data Available");

        return svg.node();
      }

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height + margin.top + margin.bottom);

      const group = svg.append("g").attr("transform", \`translate(${margin.left},${margin.top})\`);

      const counties = Array.from(new Set(data.map(d => d.County)));
      const categories = ["Some College", "Completed Degree"];

      const y0 = d3.scaleBand()
        .domain(counties)
        .rangeRound([0, height])
        .paddingInner(0.2);

      const y1 = d3.scaleBand()
        .domain(categories)
        .rangeRound([0, y0.bandwidth()])
        .padding(0.05);

      const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.Percentage)])
        .nice()
        .range([0, width - margin.left - margin.right]);

      const color = d3.scaleOrdinal()
        .domain(categories)
        .range(["steelblue", "darkorange"]);

      group.append("g").call(d3.axisLeft(y0));
      group.append("g")
        .attr("transform", \`translate(0,${height})\`)
        .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

      group.append("g")
        .selectAll("g")
        .data(data)
        .join("g")
        .attr("transform", d => \`translate(0,${y0(d.County) + y1(d.Category)})\`)
        .append("rect")
        .attr("x", 0)
        .attr("width", d => x(d.Percentage))
        .attr("height", y1.bandwidth())
        .attr("fill", d => color(d.Category))
        .append("title")
        .text(d => \`${d.Category}: ${d.Percentage.toFixed(1)}%\`);

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text("Some College vs Completed Degrees by County");

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - 200}, ${margin.top})\`);

      categories.forEach((cat, i) => {
        const g = legend.append("g").attr("transform", \`translate(0, ${i * 20})\`);
        g.append("rect").attr("width", 14).attr("height", 14).attr("fill", color(cat));
        g.append("text").attr("x", 20).attr("y", 11).text(cat).attr("font-size", 12);
      });

      return svg.node();
    }

    function createDumbbellChart(data) {
      const margin = { top: 60, right: 40, bottom: 40, left: 120 };
      const width = 800;
      const calculatedHeight = 40 * data.length;
      const height = calculatedHeight < 100 ? 100 : calculatedHeight; // Ensure minimum height

      if (data.length === 0) {
        const svg = d3.create("svg")
          .attr("width", width)
          .attr("height", height + margin.top + margin.bottom);

        svg.append("text")
          .attr("x", width / 2)
          .attr("y", (height + margin.top + margin.bottom) / 2)
          .attr("text-anchor", "middle")
          .attr("font-size", 16)
          .text("No Data Available");

        return svg.node();
      }

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height + margin.top + margin.bottom);

      const group = svg.append("g")
        .attr("transform", \`translate(${margin.left},${margin.top})\`);

      const counties = data.map(d => d.County);
      const y = d3.scaleBand()
        .domain(counties)
        .range([0, height])
        .padding(0.4);

      const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => Math.max(d.SomeCollegePct, d.DegreePct))])
        .nice()
        .range([0, width - margin.left - margin.right]);

      group.append("g")
        .call(d3.axisLeft(y));

      group.append("g")
        .attr("transform", \`translate(0,${height})\`)
        .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

      group.selectAll(".line")
        .data(data)
        .join("line")
        .attr("x1", d => x(d.SomeCollegePct))
        .attr("x2", d => x(d.DegreePct))
        .attr("y1", d => y(d.County) + y.bandwidth() / 2)
        .attr("y2", d => y(d.County) + y.bandwidth() / 2)
        .attr("stroke", "#aaa")
        .attr("stroke-width", 2);

      group.selectAll(".left-dot")
        .data(data)
        .join("circle")
        .attr("cx", d => x(d.SomeCollegePct))
        .attr("cy", d => y(d.County) + y.bandwidth() / 2)
        .attr("r", 5)
        .attr("fill", "steelblue")
        .append("title")
        .text(d => \`Some College: ${d.SomeCollegePct.toFixed(1)}%\`);

      group.selectAll(".right-dot")
        .data(data)
        .join("circle")
        .attr("cx", d => x(d.DegreePct))
        .attr("cy", d => y(d.County) + y.bandwidth() / 2)
        .attr("r", 5)
        .attr("fill", "darkorange")
        .append("title")
        .text(d => \`Completed Degree: ${d.DegreePct.toFixed(1)}%\`);

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text("Gap Between 'Some College' and Completed Degrees by County");

      return svg.node();
    }

    function createRadarChart(data, selectedYear) {
      const width = 600;
      const height = 600;
      const radius = 250;
      const levels = 5;
      const duration = 700;

      const filteredData1 = data.filter(d => d.group.endsWith(String(selectedYear)));
      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const centerX = width / 2;
      const centerY = height / 2;

      const educationLevels = Array.from(
        new Set(
          filteredData1.flatMap(d => Object.keys(d)).filter(k => k !== "group")
        )
      );

      const angleSlice = (2 * Math.PI) / educationLevels.length;

      const rScale = d3.scaleLinear()
        .domain([0, d3.max(data.flatMap(d =>
          educationLevels.map(l => d[l] || 0)
        ))])
        .range([0, radius]);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      for (let level = 1; level <= levels; level++) {
        const r = radius * level / levels;
        svg.append("circle")
          .attr("cx", centerX)
          .attr("cy", centerY)
          .attr("r", r)
          .attr("fill", "none")
          .attr("stroke", "#ccc")
          .attr("stroke-dasharray", "2,2");
      }

      educationLevels.forEach((level, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);

        svg.append("line")
          .attr("x1", centerX)
          .attr("y1", centerY)
          .attr("x2", x)
          .attr("y2", y)
          .attr("stroke", "#aaa");

        svg.append("text")
          .attr("x", x)
          .attr("y", y)
          .attr("text-anchor", x < centerX ? "end" : "start")
          .attr("alignment-baseline", "middle")
          .attr("font-size", 11)
          .text(level);
      });

      const colors = d3.scaleOrdinal()
        .domain(filteredData1.map(d => d.group))
        .range(["#1f77b4", "#ff7f0e"]);

      const line = d3.lineRadial()
        .radius((d, i) => rScale(d))
        .angle((d, i) => i * angleSlice)
        .curve(d3.curveLinearClosed);

      const paths = svg.selectAll(".radar-path")
        .data(filteredData1, d => d.group);

      paths.enter()
        .append("path")
        .attr("class", "radar-path")
        .attr("transform", \`translate(${centerX},${centerY})\`)
        .attr("fill", d => colors(d.group))
        .attr("fill-opacity", 0.3)
        .attr("stroke", d => colors(d.group))
        .attr("stroke-width", 2)
        .attr("d", d => line(educationLevels.map(l => d[l] || 0)))
        .on("mousemove", function(event, d) {
          tooltip.style("display", "block")
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 20) + "px")
            .html(\`<strong>${d.group}</strong><br>${educationLevels.map(
              l => `${l}: ${d[l]?.toFixed(1) ?? 0}%`
            ).join("<br>")}\`);
        })
        .on("mouseout", () => tooltip.style("display", "none"))
        .merge(paths)
        .transition()
        .duration(duration)
        .attr("d", d => line(educationLevels.map(l => d[l] || 0)));

      paths.exit().remove();

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - 140}, 40)\`);

      filteredData1.forEach((group, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colors(group.group));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(group.group);
      });

      svg.append("text")
        .attr("x", centerX)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text(\`Educational Attainment in Ottawa (${selectedYear}) — Male vs Female\`);

      return svg.node();
    }

    // Function to update the dashboard
    function updateDashboard() {
      const selectedCounty = countySelect.value;
      const selectedYear = yearSelect.value;

      // Compute data for each chart
      const nestedNoSchooling = (function() {
        const womenData = data.filter(d => d.Gender === "Female");
        const totals = {};
        womenData.forEach(d => {
          const key = \`${d.County}-${d.Year}\`;
          if (!totals[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        return womenData
          .filter(d => d.Educational_Level === "No Schooling Completed")
          .map(d => ({
            County: d.County,
            Year: +d.Year,
            NoSchooling: (d.Count / totals[\`${d.County}-${d.Year}\`]) * 100,
          }))
          .filter(d => d.County === selectedCounty);
      })();

      const nestedHigherEd = (function() {
        const higherEdLevels = ["Associate Degree", "Masters Degree", "Advanced Degree"];
        const womenData = data.filter(d => d.Gender === "Female");
        const totals = {};
        womenData.forEach(d => {
          const key = \`${d.County}-${d.Year}\`;
          if (!totals[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        return womenData
          .filter(d => higherEdLevels.includes(d.Educational_Level))
          .map(d => {
            const total = totals[\`${d.County}-${d.Year}\`];
            return {
              County: d.County,
              Year: +d.Year,
              HigherEd: total ? (d.Count / total) * 100 : 0,
            };
          })
          .reduce((acc, d) => {
            const existing = acc.find(e => e.County === d.County && e.Year === d.Year);
            if (existing) {
              existing.HigherEd += d.HigherEd;
            } else {
              acc.push(d);
            }
            return acc;
          }, [])
          .filter(d => d.County === selectedCounty);
      })();

      const eduStackData1 = (function() {
        const women2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
        const totals = {};
        women2023.forEach(d => {
          if (!totals[d.County]) totals[d.County] = 0;
          totals[d.County] += +d.Count;
        });

        return women2023
          .map(d => ({
            County: d.County,
            Educational_Level: d.Educational_Level,
            Percentage: (d.Count / totals[d.County]) * 100,
          }))
          .filter(d => d.County === selectedCounty);
      })();

      const radarData1 = (function() {
        const ottawaData = data.filter(d => d.County === "Ottawa" && d.Year === String(selectedYear));
        const totals = {};
        ottawaData.forEach(d => {
          const key = \`${d.Gender}-${d.Year}\`;
          if wiringDiagram[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        const educationLevels = ["No Schooling Completed", "Less than High School", "High School", "Some College Less Than 1 Year", "Some College 1 or More Years", "Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"];
        return ["Female", "Male"].map(gender => {
          const groupData = ottawaData.filter(d => d.Gender === gender);
          const total = totals[\`${gender}-${selectedYear}\`];
          const entry = { group: \`${gender} (${selectedYear})\` };
          educationLevels.forEach(level => {
            const count = groupData
              .filter(d => d.Educational_Level === level)
              .reduce((sum, d) => sum + +d.Count, 0);
            entry[level] = total ? (count / total) * 100 : 0;
          });
          return entry;
        });
      })();

      const groupedAndDumbbellData = (function() {
        const female2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
        const totals = {};
        female2023.forEach(d => {
          if (!totals[d.County]) totals[d.County] = 0;
          totals[d.County] += +d.Count;
        });

        const categories = {
          "Some College": ["Some College 1 or More Years", "Some College Less Than 1 Year"],
          "Completed Degree": ["Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"],
        };

        const summaryData = [];
        Object.keys(categories).forEach(category => {
          const levels = categories[category];
          female2023
            .filter(d => levels.includes(d.Educational_Level))
            .forEach(d => {
              const total = totals[d.County];
              const existing = summaryData.find(s => s.County === d.County && s.Category === category);
              if (existing) {
                existing.Percentage += (d.Count / total) * 100;
              } else {
                summaryData.push({
                  County: d.County,
                  Category: category,
                  Percentage: total ? (d.Count / total) * 100 : 0,
                });
              }
            });
        });

        const groupedData = summaryData.filter(d => d.County === selectedCounty);
        const postSecondaryByCounty = [];
        const counties = Array.from(new Set(summaryData.map(d => d.County)));
        counties.forEach(county => {
          const someCollege = summaryData.find(d => d.County === county && d.Category === "Some College") || { Percentage: 0 };
          const completedDegree = summaryData.find(d => d.County === county && d.Category === "Completed Degree") || { Percentage: 0 };
          postSecondaryByCounty.push({
            County: county,
            SomeCollegePct: someCollege.Percentage,
            DegreePct: completedDegree.Percentage,
          });
        });

        // Log the data for debugging
        console.log("Grouped Data:", groupedData);
        console.log("Post Secondary By County:", postSecondaryByCounty);

        return { 
          groupedData: groupedData.length ? groupedData : [{ County: selectedCounty, Category: "Some College", Percentage: 0 }],
          postSecondaryByCounty: postSecondaryByCounty.filter(d => d.County === selectedCounty).length 
            ? postSecondaryByCounty.filter(d => d.County === selectedCounty) 
            : [{ County: selectedCounty, SomeCollegePct: 0, DegreePct: 0 }]
        };
      })();

      // Clear previous charts
      document.getElementById("trends-grid").innerHTML = "";
      document.getElementById("stacked-bar-chart").innerHTML = "";
      document.getElementById("comparisons-grid").innerHTML = "";
      document.getElementById("radar-chart").innerHTML = "";

      // Trends: No Schooling Chart
      document.getElementById("trends-grid").appendChild(createNoSchoolingChart(nestedNoSchooling));

      // Trends: Higher Education Chart
      document.getElementById("trends-grid").appendChild(createHigherEdChart(nestedHigherEd));

      // Distribution: Stacked Bar Chart
      document.getElementById("stacked-bar-chart").appendChild(createStackedBarChart(eduStackData1));

      // Comparisons: Grouped Bar Chart
      document.getElementById("comparisons-grid").appendChild(createGroupedBarChart`
)}

function _64(height,margin,d,metric,width,i,y0,y1,centerX,centerY,educationLevels,selectedYear,gender,htl){return(
htl.html`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Educational Attainment Dashboard (Michigan, 2019-2023)</title>
  <script src="https://d3js.org/d3.v7.min.js"></script>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .dashboard-container {
      max-width: 100%;
      margin: 0 auto;
    }
    .dashboard-container h1 {
      text-align: center;
      color: #2c3e50;
    }
    .dashboard-container h2 {
      color: #34495e;
      margin-top: 20px;
    }
    .filters {
      text-align: center;
      margin-bottom: 20px;
    }
    .filters select {
      padding: 5px;
      margin: 0 10px;
      font-size: 14px;
    }
    .chart-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
      gap: 20px;
    }
    .chart-section {
      margin-bottom: 20px;
      display: flex;
      justify-content: center;
    }
    .tooltip {
      position: absolute;
      background: white;
      padding: 4px 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      pointer-events: none;
      font: 12px sans-serif;
      display: none;
    }
  </style>
</head>
<body>
  <div class="dashboard-container">
    <h1>Educational Attainment Dashboard (Michigan, 2019-2023)</h1>
    <p style="text-align: center;">This dashboard provides an overview of educational attainment trends and comparisons for women aged 25+ in Michigan’s top counties, with a gender comparison for Ottawa County.</p>
    <div class="filters">
      <label for="county-select">County:</label>
      <select id="county-select"></select>
      <label for="year-select">Year (for Ottawa Gender Comparison):</label>
      <select id="year-select">
        <option value="2019">2019</option>
        <option value="2020">2020</option>
        <option value="2021">2021</option>
        <option value="2022">2022</option>
        <option value="2023" selected>2023</option>
      </select>
    </div>
    <div id="trends-section">
      <h2>Trends Over Time</h2>
      <div id="trends-grid" class="chart-grid"></div>
    </div>
    <div id="distribution-section" class="chart-section">
      <h2>Educational Distribution in 2023</h2>
      <div id="stacked-bar-chart"></div>
    </div>
    <div id="comparisons-section">
      <h2>Comparisons in 2023</h2>
      <div id="comparisons-grid" class="chart-grid"></div>
    </div>
    <div id="gender-section" class="chart-section">
      <h2>Gender Comparison in Ottawa</h2>
      <div id="radar-chart"></div>
    </div>
  </div>

  <script>
    // Embed your JSON data here (replace with your actual data)
    const data = /* PASTE YOUR education_attainment_data.json CONTENT HERE */;

    // Initialize filters
    const countySelect = document.getElementById("county-select");
    const yearSelect = document.getElementById("year-select");
    const counties = Array.from(new Set(data.map(d => d.County)));
    counties.forEach(county => {
      const option = document.createElement("option");
      option.value = county;
      option.text = county;
      if (county === "Genesee") option.selected = true;
      countySelect.appendChild(option);
    });

    // Color scale for line charts
    const colorScale = d3.scaleOrdinal()
      .domain(counties)
      .range(d3.schemeCategory10);

    // Chart functions
    function createNoSchoolingChart(data) {
      const metric = "NoSchooling";
      const title = "No Schooling Completed — Women 25+ in Michigan’s Top Counties";
      const width = 900;
      const height = 500;
      const margin = { top: 60, right: 150, bottom: 50, left: 60 };

      const filteredData1 = data.filter(d => d[metric] != null);
      const years = Array.from(new Set(filteredData1.map(d => d.Year))).sort(d3.ascending);

      const x = d3.scalePoint()
        .domain(years)
        .range([margin.left, width - margin.right])
        .padding(0.5);

      const y = d3.scaleLinear()
        .domain([0, 2])
        .nice()
        .range([height - margin.bottom, margin.top]);

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      colorScale.domain().forEach(county => {
        const lineData = filteredData1.filter(d => d.County === county);
        if (!lineData.length) return;

        const line = d3.line()
          .x(d => x(d.Year))
          .y(d => y(d[metric]));

        svg.append("path")
          .datum(lineData)
          .attr("fill", "none")
          .attr("stroke", colorScale(county))
          .attr("stroke-width", 2)
          .attr("d", line);

        svg.append("g")
          .selectAll("circle")
          .data(lineData)
          .join("circle")
          .attr("cx", d => x(d.Year))
          .attr("cy", d => y(d[metric]))
          .attr("r", 4)
          .attr("fill", colorScale(county))
          .on("mouseover", (event, d) => {
            tooltip.style("display", "block")
              .text(\`${d.County} (${d.Year}): ${d[metric].toFixed(2)}%\`);
          })
          .on("mousemove", (event) => {
            tooltip.style("left", (event.pageX + 10) + "px")
              .style("top", (event.pageY - 20) + "px");
          })
          .on("mouseout", () => {
            tooltip.style("display", "none");
          });
      });

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickFormat(d3.format("d")));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("% of Women 25+ with No Schooling Completed");

      svg.append("text")
        .attr("x", (width - margin.right) / 2)
        .attr("y", height - margin.bottom + 40)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("Year");

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "18px")
        .attr("font-weight", "bold")
        .text(title);

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      colorScale.domain().forEach((county, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colorScale(county));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(county);
      });

      return svg.node();
    }

    function createHigherEdChart(data) {
      const metric = "HigherEd";
      const title = "Higher Education (Advanced, Masters, Associate) — Women 25+ in Michigan’s Top Counties";
      const width = 900;
      const height = 500;
      const margin = { top: 60, right: 150, bottom: 50, left: 60 };

      const filteredData1 = data.filter(d => d[metric] != null);
      const years = Array.from(new Set(filteredData1.map(d => d.Year))).sort(d3.ascending);

      const x = d3.scalePoint()
        .domain(years)
        .range([margin.left, width - margin.right])
        .padding(0.5);

      const y = d3.scaleLinear()
        .domain([0, 40])
        .nice()
        .range([height - margin.bottom, margin.top]);

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickSize(-(height - margin.top - margin.bottom)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickSize(-(width - margin.left - margin.right)).tickFormat(""))
        .selectAll("line").attr("stroke", "#eee");

      colorScale.domain().forEach(county => {
        const lineData = filteredData1.filter(d => d.County === county);
        if (!lineData.length) return;

        const line = d3.line()
          .x(d => x(d.Year))
          .y(d => y(d[metric]));

        svg.append("path")
          .datum(lineData)
          .attr("fill", "none")
          .attr("stroke", colorScale(county))
          .attr("stroke-width", 2)
          .attr("d", line);

        svg.append("g")
          .selectAll("circle")
          .data(lineData)
          .join("circle")
          .attr("cx", d => x(d.Year))
          .attr("cy", d => y(d[metric]))
          .attr("r", 4)
          .attr("fill", colorScale(county))
          .on("mouseover", (event, d) => {
            tooltip.style("display", "block")
              .text(\`${d.County} (${d.Year}): ${d[metric].toFixed(2)}%\`);
          })
          .on("mousemove", (event) => {
            tooltip.style("left", (event.pageX + 10) + "px")
              .style("top", (event.pageY - 20) + "px");
          })
          .on("mouseout", () => {
            tooltip.style("display", "none");
          });
      });

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).tickFormat(d3.format("d")));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y).tickFormat(d3.format(".1f")));

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 20)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("% of Women 25+ with Higher Education");

      svg.append("text")
        .attr("x", (width - margin.right) / 2)
        .attr("y", height - margin.bottom + 40)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("Year");

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "18px")
        .attr("font-weight", "bold")
        .text(title);

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      colorScale.domain().forEach((county, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colorScale(county));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(county);
      });

      return svg.node();
    }

    function createStackedBarChart(data) {
      const width = 960;
      const height = 500;
      const margin = { top: 60, right: 250, bottom: 40, left: 120 };

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const counties = Array.from(new Set(data.map(d => d.County)));
      const levels = Array.from(new Set(data.map(d => d.Educational_Level)));

      const stacked = d3.stack()
        .keys(levels)
        .value((group, key) => {
          const item = group.find(d => d.Educational_Level === key);
          return item ? item.Percentage : 0;
        })
        (d3.groups(data, d => d.County).map(([county, records]) => records));

      const y = d3.scaleBand()
        .domain(counties)
        .range([margin.top, height - margin.bottom])
        .padding(0.2);

      const x = d3.scaleLinear()
        .domain([0, 100])
        .range([margin.left, width - margin.right]);

      const color = d3.scaleOrdinal()
        .domain(levels)
        .range(d3.schemeTableau10.concat(d3.schemePastel1));

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", "20px")
        .attr("font-weight", "bold")
        .text("Educational Attainment Among Women Aged 25+ in Michigan’s Top 10 Counties (2023)");

      svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("x", -height / 2)
        .attr("y", 10)
        .attr("text-anchor", "middle")
        .attr("font-size", "12px")
        .text("County");

      svg.append("g")
        .selectAll("g")
        .data(stacked)
        .join("g")
        .attr("fill", d => color(d.key))
        .selectAll("rect")
        .data(d => d.map(v => ({ ...v, key: d.key })))
        .join("rect")
        .attr("y", d => y(d.data[0].County))
        .attr("x", d => x(d[0]))
        .attr("width", d => x(d[1]) - x(d[0]))
        .attr("height", y.bandwidth());

      svg.append("g")
        .attr("transform", \`translate(0,${height - margin.bottom})\`)
        .call(d3.axisBottom(x).ticks(10).tickFormat(d => d + "%"));

      svg.append("g")
        .attr("transform", \`translate(${margin.left},0)\`)
        .call(d3.axisLeft(y));

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - margin.right + 20}, ${margin.top})\`);

      levels.forEach((level, i) => {
        const legendRow = legend.append("g")
          .attr("transform", \`translate(0, ${i * 20})\`);

        legendRow.append("rect")
          .attr("width", 14)
          .attr("height", 14)
          .attr("fill", color(level));

        legendRow.append("text")
          .attr("x", 18)
          .attr("y", 11)
          .attr("font-size", 12)
          .text(level);
      });

      return svg.node();
    }

    function createGroupedBarChart(data) {
      const margin = { top: 50, right: 30, bottom: 40, left: 120 };
      const width = 800;
      const calculatedHeight = 40 * data.length;
      const height = calculatedHeight < 100 ? 100 : calculatedHeight; // Ensure minimum height

      if (data.length === 0) {
        const svg = d3.create("svg")
          .attr("width", width)
          .attr("height", height + margin.top + margin.bottom);

        svg.append("text")
          .attr("x", width / 2)
          .attr("y", (height + margin.top + margin.bottom) / 2)
          .attr("text-anchor", "middle")
          .attr("font-size", 16)
          .text("No Data Available");

        return svg.node();
      }

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height + margin.top + margin.bottom);

      const group = svg.append("g").attr("transform", \`translate(${margin.left},${margin.top})\`);

      const counties = Array.from(new Set(data.map(d => d.County)));
      const categories = ["Some College", "Completed Degree"];

      const y0 = d3.scaleBand()
        .domain(counties)
        .rangeRound([0, height])
        .paddingInner(0.2);

      const y1 = d3.scaleBand()
        .domain(categories)
        .rangeRound([0, y0.bandwidth()])
        .padding(0.05);

      const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.Percentage)])
        .nice()
        .range([0, width - margin.left - margin.right]);

      const color = d3.scaleOrdinal()
        .domain(categories)
        .range(["steelblue", "darkorange"]);

      group.append("g").call(d3.axisLeft(y0));
      group.append("g")
        .attr("transform", \`translate(0,${height})\`)
        .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

      group.append("g")
        .selectAll("g")
        .data(data)
        .join("g")
        .attr("transform", d => \`translate(0,${y0(d.County) + y1(d.Category)})\`)
        .append("rect")
        .attr("x", 0)
        .attr("width", d => x(d.Percentage))
        .attr("height", y1.bandwidth())
        .attr("fill", d => color(d.Category))
        .append("title")
        .text(d => \`${d.Category}: ${d.Percentage.toFixed(1)}%\`);

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text("Some College vs Completed Degrees by County");

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - 200}, ${margin.top})\`);

      categories.forEach((cat, i) => {
        const g = legend.append("g").attr("transform", \`translate(0, ${i * 20})\`);
        g.append("rect").attr("width", 14).attr("height", 14).attr("fill", color(cat));
        g.append("text").attr("x", 20).attr("y", 11).text(cat).attr("font-size", 12);
      });

      return svg.node();
    }

    function createDumbbellChart(data) {
      const margin = { top: 60, right: 40, bottom: 40, left: 120 };
      const width = 800;
      const calculatedHeight = 40 * data.length;
      const height = calculatedHeight < 100 ? 100 : calculatedHeight; // Ensure minimum height

      if (data.length === 0) {
        const svg = d3.create("svg")
          .attr("width", width)
          .attr("height", height + margin.top + margin.bottom);

        svg.append("text")
          .attr("x", width / 2)
          .attr("y", (height + margin.top + margin.bottom) / 2)
          .attr("text-anchor", "middle")
          .attr("font-size", 16)
          .text("No Data Available");

        return svg.node();
      }

      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height + margin.top + margin.bottom);

      const group = svg.append("g")
        .attr("transform", \`translate(${margin.left},${margin.top})\`);

      const counties = data.map(d => d.County);
      const y = d3.scaleBand()
        .domain(counties)
        .range([0, height])
        .padding(0.4);

      const x = d3.scaleLinear()
        .domain([0, d3.max(data, d => Math.max(d.SomeCollegePct, d.DegreePct))])
        .nice()
        .range([0, width - margin.left - margin.right]);

      group.append("g")
        .call(d3.axisLeft(y));

      group.append("g")
        .attr("transform", \`translate(0,${height})\`)
        .call(d3.axisBottom(x).ticks(6).tickFormat(d => d + "%"));

      group.selectAll(".line")
        .data(data)
        .join("line")
        .attr("x1", d => x(d.SomeCollegePct))
        .attr("x2", d => x(d.DegreePct))
        .attr("y1", d => y(d.County) + y.bandwidth() / 2)
        .attr("y2", d => y(d.County) + y.bandwidth() / 2)
        .attr("stroke", "#aaa")
        .attr("stroke-width", 2);

      group.selectAll(".left-dot")
        .data(data)
        .join("circle")
        .attr("cx", d => x(d.SomeCollegePct))
        .attr("cy", d => y(d.County) + y.bandwidth() / 2)
        .attr("r", 5)
        .attr("fill", "steelblue")
        .append("title")
        .text(d => \`Some College: ${d.SomeCollegePct.toFixed(1)}%\`);

      group.selectAll(".right-dot")
        .data(data)
        .join("circle")
        .attr("cx", d => x(d.DegreePct))
        .attr("cy", d => y(d.County) + y.bandwidth() / 2)
        .attr("r", 5)
        .attr("fill", "darkorange")
        .append("title")
        .text(d => \`Completed Degree: ${d.DegreePct.toFixed(1)}%\`);

      svg.append("text")
        .attr("x", width / 2)
        .attr("y", margin.top / 2)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text("Gap Between 'Some College' and Completed Degrees by County");

      return svg.node();
    }

    function createRadarChart(data, selectedYear) {
      const width = 600;
      const height = 600;
      const radius = 250;
      const levels = 5;
      const duration = 700;

      const filteredData1 = data.filter(d => d.group.endsWith(String(selectedYear)));
      const svg = d3.create("svg")
        .attr("width", width)
        .attr("height", height);

      const centerX = width / 2;
      const centerY = height / 2;

      const educationLevels = Array.from(
        new Set(
          filteredData1.flatMap(d => Object.keys(d)).filter(k => k !== "group")
        )
      );

      const angleSlice = (2 * Math.PI) / educationLevels.length;

      const rScale = d3.scaleLinear()
        .domain([0, d3.max(data.flatMap(d =>
          educationLevels.map(l => d[l] || 0)
        ))])
        .range([0, radius]);

      const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip");

      for (let level = 1; level <= levels; level++) {
        const r = radius * level / levels;
        svg.append("circle")
          .attr("cx", centerX)
          .attr("cy", centerY)
          .attr("r", r)
          .attr("fill", "none")
          .attr("stroke", "#ccc")
          .attr("stroke-dasharray", "2,2");
      }

      educationLevels.forEach((level, i) => {
        const angle = i * angleSlice - Math.PI / 2;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);

        svg.append("line")
          .attr("x1", centerX)
          .attr("y1", centerY)
          .attr("x2", x)
          .attr("y2", y)
          .attr("stroke", "#aaa");

        svg.append("text")
          .attr("x", x)
          .attr("y", y)
          .attr("text-anchor", x < centerX ? "end" : "start")
          .attr("alignment-baseline", "middle")
          .attr("font-size", 11)
          .text(level);
      });

      const colors = d3.scaleOrdinal()
        .domain(filteredData1.map(d => d.group))
        .range(["#1f77b4", "#ff7f0e"]);

      const line = d3.lineRadial()
        .radius((d, i) => rScale(d))
        .angle((d, i) => i * angleSlice)
        .curve(d3.curveLinearClosed);

      const paths = svg.selectAll(".radar-path")
        .data(filteredData1, d => d.group);

      paths.enter()
        .append("path")
        .attr("class", "radar-path")
        .attr("transform", \`translate(${centerX},${centerY})\`)
        .attr("fill", d => colors(d.group))
        .attr("fill-opacity", 0.3)
        .attr("stroke", d => colors(d.group))
        .attr("stroke-width", 2)
        .attr("d", d => line(educationLevels.map(l => d[l] || 0)))
        .on("mousemove", function(event, d) {
          tooltip.style("display", "block")
            .style("left", (event.pageX + 10) + "px")
            .style("top", (event.pageY - 20) + "px")
            .html(\`<strong>${d.group}</strong><br>${educationLevels.map(
              l => `${l}: ${d[l]?.toFixed(1) ?? 0}%`
            ).join("<br>")}\`);
        })
        .on("mouseout", () => tooltip.style("display", "none"))
        .merge(paths)
        .transition()
        .duration(duration)
        .attr("d", d => line(educationLevels.map(l => d[l] || 0)));

      paths.exit().remove();

      const legend = svg.append("g")
        .attr("transform", \`translate(${width - 140}, 40)\`);

      filteredData1.forEach((group, i) => {
        legend.append("circle")
          .attr("cx", 0)
          .attr("cy", i * 20)
          .attr("r", 5)
          .attr("fill", colors(group.group));

        legend.append("text")
          .attr("x", 10)
          .attr("y", i * 20 + 4)
          .attr("font-size", 12)
          .text(group.group);
      });

      svg.append("text")
        .attr("x", centerX)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .attr("font-size", 16)
        .attr("font-weight", "bold")
        .text(\`Educational Attainment in Ottawa (${selectedYear}) — Male vs Female\`);

      return svg.node();
    }

    // Function to update the dashboard
    function updateDashboard() {
      const selectedCounty = countySelect.value;
      const selectedYear = yearSelect.value;

      // Compute data for each chart
      const nestedNoSchooling = (function() {
        const womenData = data.filter(d => d.Gender === "Female");
        const totals = {};
        womenData.forEach(d => {
          const key = \`${d.County}-${d.Year}\`;
          if (!totals[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        return womenData
          .filter(d => d.Educational_Level === "No Schooling Completed")
          .map(d => ({
            County: d.County,
            Year: +d.Year,
            NoSchooling: (d.Count / totals[\`${d.County}-${d.Year}\`]) * 100,
          }))
          .filter(d => d.County === selectedCounty);
      })();

      const nestedHigherEd = (function() {
        const higherEdLevels = ["Associate Degree", "Masters Degree", "Advanced Degree"];
        const womenData = data.filter(d => d.Gender === "Female");
        const totals = {};
        womenData.forEach(d => {
          const key = \`${d.County}-${d.Year}\`;
          if (!totals[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        return womenData
          .filter(d => higherEdLevels.includes(d.Educational_Level))
          .map(d => {
            const total = totals[\`${d.County}-${d.Year}\`];
            return {
              County: d.County,
              Year: +d.Year,
              HigherEd: total ? (d.Count / total) * 100 : 0,
            };
          })
          .reduce((acc, d) => {
            const existing = acc.find(e => e.County === d.County && e.Year === d.Year);
            if (existing) {
              existing.HigherEd += d.HigherEd;
            } else {
              acc.push(d);
            }
            return acc;
          }, [])
          .filter(d => d.County === selectedCounty);
      })();

      const eduStackData1 = (function() {
        const women2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
        const totals = {};
        women2023.forEach(d => {
          if (!totals[d.County]) totals[d.County] = 0;
          totals[d.County] += +d.Count;
        });

        return women2023
          .map(d => ({
            County: d.County,
            Educational_Level: d.Educational_Level,
            Percentage: (d.Count / totals[d.County]) * 100,
          }))
          .filter(d => d.County === selectedCounty);
      })();

      const radarData1 = (function() {
        const ottawaData = data.filter(d => d.County === "Ottawa" && d.Year === String(selectedYear));
        const totals = {};
        ottawaData.forEach(d => {
          const key = \`${d.Gender}-${d.Year}\`;
          if wiringDiagram[key]) totals[key] = 0;
          totals[key] += +d.Count;
        });

        const educationLevels = ["No Schooling Completed", "Less than High School", "High School", "Some College Less Than 1 Year", "Some College 1 or More Years", "Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"];
        return ["Female", "Male"].map(gender => {
          const groupData = ottawaData.filter(d => d.Gender === gender);
          const total = totals[\`${gender}-${selectedYear}\`];
          const entry = { group: \`${gender} (${selectedYear})\` };
          educationLevels.forEach(level => {
            const count = groupData
              .filter(d => d.Educational_Level === level)
              .reduce((sum, d) => sum + +d.Count, 0);
            entry[level] = total ? (count / total) * 100 : 0;
          });
          return entry;
        });
      })();

      const groupedAndDumbbellData = (function() {
        const female2023 = data.filter(d => d.Year === "2023" && d.Gender === "Female");
        const totals = {};
        female2023.forEach(d => {
          if (!totals[d.County]) totals[d.County] = 0;
          totals[d.County] += +d.Count;
        });

        const categories = {
          "Some College": ["Some College 1 or More Years", "Some College Less Than 1 Year"],
          "Completed Degree": ["Associate Degree", "Bachelors Degree", "Masters Degree", "Advanced Degree"],
        };

        const summaryData = [];
        Object.keys(categories).forEach(category => {
          const levels = categories[category];
          female2023
            .filter(d => levels.includes(d.Educational_Level))
            .forEach(d => {
              const total = totals[d.County];
              const existing = summaryData.find(s => s.County === d.County && s.Category === category);
              if (existing) {
                existing.Percentage += (d.Count / total) * 100;
              } else {
                summaryData.push({
                  County: d.County,
                  Category: category,
                  Percentage: total ? (d.Count / total) * 100 : 0,
                });
              }
            });
        });

        const groupedData = summaryData.filter(d => d.County === selectedCounty);
        const postSecondaryByCounty = [];
        const counties = Array.from(new Set(summaryData.map(d => d.County)));
        counties.forEach(county => {
          const someCollege = summaryData.find(d => d.County === county && d.Category === "Some College") || { Percentage: 0 };
          const completedDegree = summaryData.find(d => d.County === county && d.Category === "Completed Degree") || { Percentage: 0 };
          postSecondaryByCounty.push({
            County: county,
            SomeCollegePct: someCollege.Percentage,
            DegreePct: completedDegree.Percentage,
          });
        });

        // Log the data for debugging
        console.log("Grouped Data:", groupedData);
        console.log("Post Secondary By County:", postSecondaryByCounty);

        return { 
          groupedData: groupedData.length ? groupedData : [{ County: selectedCounty, Category: "Some College", Percentage: 0 }],
          postSecondaryByCounty: postSecondaryByCounty.filter(d => d.County === selectedCounty).length 
            ? postSecondaryByCounty.filter(d => d.County === selectedCounty) 
            : [{ County: selectedCounty, SomeCollegePct: 0, DegreePct: 0 }]
        };
      })();

      // Clear previous charts
      document.getElementById("trends-grid").innerHTML = "";
      document.getElementById("stacked-bar-chart").innerHTML = "";
      document.getElementById("comparisons-grid").innerHTML = "";
      document.getElementById("radar-chart").innerHTML = "";

      // Trends: No Schooling Chart
      document.getElementById("trends-grid").appendChild(createNoSchoolingChart(nestedNoSchooling));

      // Trends: Higher Education Chart
      document.getElementById("trends-grid").appendChild(createHigherEdChart(nestedHigherEd));

      // Distribution: Stacked Bar Chart
      document.getElementById("stacked-bar-chart").appendChild(createStackedBarChart(eduStackData1));

      // Comparisons: Grouped Bar Chart
      document.getElementById("comparisons-grid").appendChild(createGroupedBarChart`
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["education_attainment_data.json", {url: new URL("./files/83c685bc71003064e9bd13f732403a13f114fea8d40ed5d46e82d9a79b0fb29ff15bf5e2b4bacd22604f7999c32eeefa4bccdf560cc3ae5d9f20209ffecc121a.json", import.meta.url), mimeType: "application/json", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer("education_attainment_data")).define("education_attainment_data", ["FileAttachment"], _education_attainment_data);
  main.variable(observer("viewof myTabl")).define("viewof myTabl", ["Inputs","education_attainment_data"], _myTabl);
  main.variable(observer("myTabl")).define("myTabl", ["Generators", "viewof myTabl"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _4);
  main.variable(observer("educational_att")).define("educational_att", _educational_att);
  main.variable(observer("viewof chart")).define("viewof chart", ["d3","educational_att"], _chart);
  main.variable(observer("chart")).define("chart", ["Generators", "viewof chart"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _7);
  main.variable(observer("df_pivot")).define("df_pivot", _df_pivot);
  main.variable(observer()).define(["md"], _9);
  main.variable(observer("top10Counties")).define("top10Counties", _top10Counties);
  main.variable(observer("filteredData")).define("filteredData", ["education_attainment_data","top10Counties"], _filteredData);
  main.variable(observer("nested")).define("nested", ["d3","filteredData"], _nested);
  main.variable(observer()).define(["nested"], _13);
  main.variable(observer("colorScale")).define("colorScale", ["d3"], _colorScale);
  main.variable(observer()).define(["nested"], _15);
  main.variable(observer()).define(["nested"], _16);
  main.variable(observer("viewof higherEdChart")).define("viewof higherEdChart", ["nested","d3","html","colorScale"], _higherEdChart);
  main.variable(observer("higherEdChart")).define("higherEdChart", ["Generators", "viewof higherEdChart"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _18);
  main.variable(observer()).define(["md"], _19);
  main.variable(observer("viewof noSchoolingChart")).define("viewof noSchoolingChart", ["nested","d3","html","colorScale"], _noSchoolingChart);
  main.variable(observer("noSchoolingChart")).define("noSchoolingChart", ["Generators", "viewof noSchoolingChart"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _21);
  main.variable(observer()).define(["md"], _22);
  main.variable(observer("edu2023")).define("edu2023", ["education_attainment_data","top10Counties"], _edu2023);
  main.variable(observer()).define(["education_attainment_data"], _24);
  main.variable(observer("eduStackData")).define("eduStackData", ["d3","edu2023"], _eduStackData);
  main.variable(observer("viewof stackedBarChart")).define("viewof stackedBarChart", ["eduStackData","d3"], _stackedBarChart);
  main.variable(observer("stackedBarChart")).define("stackedBarChart", ["Generators", "viewof stackedBarChart"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _27);
  main.variable(observer()).define(["md"], _28);
  main.variable(observer("ottawaData")).define("ottawaData", ["education_attainment_data"], _ottawaData);
  main.variable(observer("radarData")).define("radarData", ["d3","ottawaData"], _radarData);
  main.variable(observer("radar2023")).define("radar2023", ["radarData"], _radar2023);
  main.variable(observer("educationLevels")).define("educationLevels", ["radar2023"], _educationLevels);
  main.variable(observer("yearsAvailable")).define("yearsAvailable", _yearsAvailable);
  main.variable(observer("viewof selectedYear")).define("viewof selectedYear", ["Inputs"], _selectedYear);
  main.variable(observer("selectedYear")).define("selectedYear", ["Generators", "viewof selectedYear"], (G, _) => G.input(_));
  main.variable(observer("viewof radarChartWithDropdown")).define("viewof radarChartWithDropdown", ["radarData","selectedYear","d3","DOM","html"], _radarChartWithDropdown);
  main.variable(observer("radarChartWithDropdown")).define("radarChartWithDropdown", ["Generators", "viewof radarChartWithDropdown"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _36);
  main.variable(observer()).define(["md"], _37);
  main.variable(observer("postSecondaryByCounty")).define("postSecondaryByCounty", ["d3","education_attainment_data"], _postSecondaryByCounty);
  main.variable(observer("groupedData")).define("groupedData", ["postSecondaryByCounty"], _groupedData);
  main.variable(observer("viewof groupedBarChart")).define("viewof groupedBarChart", ["top10Counties","d3","groupedData"], _groupedBarChart);
  main.variable(observer("groupedBarChart")).define("groupedBarChart", ["Generators", "viewof groupedBarChart"], (G, _) => G.input(_));
  main.variable(observer()).define(["md"], _41);
  main.variable(observer("viewof dumbbellChart")).define("viewof dumbbellChart", ["postSecondaryByCounty","d3"], _dumbbellChart);
  main.variable(observer("dumbbellChart")).define("dumbbellChart", ["Generators", "viewof dumbbellChart"], (G, _) => G.input(_));
  main.variable(observer("dashboard")).define("dashboard", ["htl","viewof chart","viewof higherEdChart","viewof noSchoolingChart","viewof radarChartWithDropdown","viewof dumbbellChart","viewof groupedBarChart","viewof stackedBarChart"], _dashboard);
  main.variable(observer()).define(["md"], _44);
  main.variable(observer()).define(["md"], _45);
  main.variable(observer("data")).define("data", ["FileAttachment"], _data);
  main.variable(observer()).define(["md"], _47);
  main.variable(observer("d3")).define("d3", ["require"], _d3);
  main.variable(observer("viewof selectedCounty")).define("viewof selectedCounty", ["Inputs","data"], _selectedCounty);
  main.variable(observer("selectedCounty")).define("selectedCounty", ["Generators", "viewof selectedCounty"], (G, _) => G.input(_));
  main.variable(observer("viewof selectedYear1")).define("viewof selectedYear1", ["Inputs"], _selectedYear1);
  main.variable(observer("selectedYear1")).define("selectedYear1", ["Generators", "viewof selectedYear1"], (G, _) => G.input(_));
  main.variable(observer("filteredData1")).define("filteredData1", ["data","selectedCounty"], _filteredData1);
  main.variable(observer()).define(["md"], _52);
  main.variable(observer("nestedNoSchooling")).define("nestedNoSchooling", ["data","selectedCounty"], _nestedNoSchooling);
  main.variable(observer()).define(["md"], _54);
  main.variable(observer("nestedHigherEd")).define("nestedHigherEd", ["data","selectedCounty"], _nestedHigherEd);
  main.variable(observer()).define(["md"], _56);
  main.variable(observer("eduStackData1")).define("eduStackData1", ["data","selectedCounty"], _eduStackData1);
  main.variable(observer()).define(["md"], _58);
  main.variable(observer("radarData1")).define("radarData1", ["data","selectedYear"], _radarData1);
  main.variable(observer()).define(["md"], _60);
  main.variable(observer()).define(["md"], _61);
  main.variable(observer("groupedAndDumbbellData")).define("groupedAndDumbbellData", ["data","selectedCounty"], _groupedAndDumbbellData);
  main.variable(observer()).define(["height","margin","d","metric","width","i","y0","y1","centerX","centerY","educationLevels","selectedYear","gender","htl"], _63);
  main.variable(observer()).define(["height","margin","d","metric","width","i","y0","y1","centerX","centerY","educationLevels","selectedYear","gender","htl"], _64);
  return main;
}
