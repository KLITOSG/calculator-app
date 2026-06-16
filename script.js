 let calculation = localStorage.getItem('calculation') || '';

    $(document).ready(function () {
      displayCal();
    });

    function updateCalculation(value){
     calculation += value 
     displayCal();

     localStorage.setItem('calculation', calculation);
    }
    function displayCal (){
      $('.showCal').text(calculation);
    }
