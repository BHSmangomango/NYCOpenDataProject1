let data, info, output;


async function init(){
  let link = "food.json"; //https://data.cityofnewyork.us/resource/43nn-pn8j.json
  info = await fetch(link);
  data = await info.json();
  console.log(data);




  output = document.getElementById("output");


if(output){
    let build = "";


    for(let i = 0; i < data.length; i++){
        let restaurant = data[i];
        build += card(restaurant);
    }


    output.innerHTML = build;
}
}


function SearchByBorough(){
  //Variables to keep count of accidents by borough
  let output = document.getElementById("output");
  let boro = document.getElementById("boro").value;
  let result = document.getElementById("result");
 




  let build = "";
  let ct = 0;




  for(let i = 0; i < data.length; i+=1){
    let restaurant = data[i];
    if(restaurant.boro == boro){
      build += card(restaurant);
      ct += 1;
    }
    result.innerHTML = `${ct} Results found.`
    output.innerHTML = build;
  }
}


function SearchByBuilding(){
  let output = document.getElementById("output");
  let building = document.getElementById("building").value;
  let result = document.getElementById("result");
 
  let build = "";
  let ct = 0;




  for(let i = 0; i < data.length; i+=1){
    let restaurant = data[i];
    if(restaurant.building == building){
      build += card(restaurant);
      ct += 1;
    }
    result.innerHTML = `${ct} Results found.`
    output.innerHTML = build;
  }
}


function SearchByPhone(){
  let output = document.getElementById("output");
  let phone = document.getElementById("phone").value;
  let result = document.getElementById("result");
 
  let build = "";
  let ct = 0;




  for(let i = 0; i < data.length; i+=1){
    let restaurant = data[i];
    if(restaurant.phone == phone){
      build += card(restaurant);
      ct += 1;
    }
    result.innerHTML = `${ct} Results found.`
    output.innerHTML = build;
  }
}


function SearchByZipcode(){
  let output = document.getElementById("output");
  let zipcode = document.getElementById("zipcode").value;
  let result = document.getElementById("result");
 
  let build = "";
  let ct = 0;




  for(let i = 0; i < data.length; i+=1){
    let restaurant = data[i];
    if(restaurant.zipcode == zipcode){
      build += card(restaurant);
      ct += 1;
    }
    result.innerHTML = `${ct} Results found.`
    output.innerHTML = build;
  }
}


function SearchByGrade(){
  let output = document.getElementById("output");
  let grade = document.getElementById("grade").value;
  let result = document.getElementById("result");
 
  let build = "";
  let ct = 0;




  for(let i = 0; i < data.length; i+=1){
    let restaurant = data[i];
    if(restaurant.grade == grade){
      build += card(restaurant);
      ct += 1;
    }
    result.innerHTML = `${ct} Results found.`
    output.innerHTML = build;
  }
}


//analysis.html
function ChartsByBorough(){
  //Variables to keep count of accidents by borough
  let q = 0, bk = 0, bx = 0, m = 0, s = 0;


  //Tallying the count of accidents by borough
  for(let i = 0; i < data.length; i++){
    let restaurant = data[i];
    if(restaurant.boro == "Queens"){
      q++;
    }else if(restaurant.boro == "Manhattan"){
      m++;
    }else if(restaurant.boro == "Brooklyn"){
      bk++;
    }else if(restaurant.boro == "Bronx"){
      bx++;
    }else if(restaurant.boro == "Staten Island"){
      s++;
    }
  }


  //Creating data for chart (as array of arrays) with 1st position of array being label
  let chartData = [
    ["QUEENS",q],
    ["MANHATTAN",m],
    ["BROOKLYN", bk],
    ["BRONX", bx],
    ["STATEN ISLAND", s]
  ];


  //Retrieving chart type from user's selection of drop-down
  let chartType = get("chartType").value;  
 
  //Generate and display chart
  displayChart(chartData,"chart",chartType)
}


function ChartsByGrade(){
  //Variables to keep count of accidents by borough
  let a = 0, b = 0, c = 0, z = 0, p = 0, n = 0;


  //Tallying the count of accidents by borough
  for(let i = 0; i < data.length; i++){
    let restaurant = data[i];
    if(restaurant.grade == "A"){
      a++;
    }else if(restaurant.grade == "B"){
      b++;
    }else if(restaurant.grade == "C"){
      c++;
    }else if(restaurant.grade == "Z"){
      z++;
    }else if(restaurant.grade == "P"){
      p++;
    }else if(restaurant.grade == "N"){
      n++;
    }
  }


  //Creating data for chart (as array of arrays) with 1st position of array being label
  let chartData = [
    ["A",a],
    ["B",b],
    ["C",c],
    ["P",p],
    ["Z",z],
    ["N",n]
  ];


  //Retrieving chart type from user's selection of drop-down
  let chartType = get("chartType").value;  
 
  //Generate and display chart
  displayChart(chartData,"chart",chartType)
}


function ChartsSelection(){
  let chartInput = document.getElementById("chartInput").value;
  if(chartInput == "boro"){
    ChartsByBorough();
  }else if(chartInput == "grade"){
    ChartsByGrade();
  }
}
