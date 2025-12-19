const url = 'https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json';

const width = 900;
const height = 500;
const padding = 60;

const svg = d3.select('#chart')
  .append('svg')
  .attr('width', width)
  .attr('height', height);

const tooltip = d3.select('#tooltip');

fetch(url)
  .then(response => response.json())
  .then(data => {
    const dataset = data.data;
    
    const dates = dataset.map(d => new Date(d[0]));
    const gdpValues = dataset.map(d => d[1]);
    
    const xScale = d3.scaleTime()
      .domain([d3.min(dates), d3.max(dates)])
      .range([padding, width - padding]);
    
    const yScale = d3.scaleLinear()
      .domain([0, d3.max(gdpValues)])
      .range([height - padding, padding]);
    
    const xAxis = d3.axisBottom(xScale);
    const yAxis = d3.axisLeft(yScale);
    
    svg.append('g')
      .attr('id', 'x-axis')
      .attr('transform', `translate(0, ${height - padding})`)
      .call(xAxis);
    
    svg.append('g')
      .attr('id', 'y-axis')
      .attr('transform', `translate(${padding}, 0)`)
      .call(yAxis);
    
    const barWidth = (width - 2 * padding) / dataset.length;
    
    svg.selectAll('.bar')
      .data(dataset)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', (d, i) => padding + i * barWidth)
      .attr('y', d => yScale(d[1]))
      .attr('width', barWidth)
      .attr('height', d => height - padding - yScale(d[1]))
      .attr('data-date', d => d[0])
      .attr('data-gdp', d => d[1])
      .on('mouseover', function(event, d) {
        const date = new Date(d[0]);
        const year = date.getFullYear();
        const quarter = Math.floor(date.getMonth() / 3) + 1;
        const gdp = d[1].toFixed(1);
        
        tooltip
          .attr('data-date', d[0])
          .html(`${year} Q${quarter}<br>$${gdp} Billion`)
          .style('left', (event.pageX + 10) + 'px')
          .style('top', (event.pageY - 30) + 'px')
          .classed('show', true);
      })
      .on('mouseout', function() {
        tooltip.classed('show', false);
      });
  })
  .catch(error => console.error('Error al cargar los datos:', error));
