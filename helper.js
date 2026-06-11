// get() returns the element using document.getElementById().
function get(id){
  return document.getElementById(id);
}

//Function to generate Chart (accepts data, id of div for chart, and chart type)
function displayChart( data, chart_id, chart_type ){
  let chart = c3.generate({
    bindto: `#${chart_id}`,
    data: {
      columns: data,
      type:chart_type
    }
  });
}

function card( info ){
  let build = `<div class="fitted card">
                 <h3>${info.boro}</h3>
                 <hr>
                 <p>Building: ${info.building}</p>
                 <p>Phone: ${info.phone}</p>
                 <p>ZIP: ${info.zipcode}</p>
                 <hr>
                 <p>Grade: ${info.grade}</p>
              </div>`;
  return build;
}