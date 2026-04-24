const colors = [
      "#FF5733", "#33FF57", "#3357FF", "#F1C40F", "#8E44AD",
      "#1ABC9C", "#E74C3C", "#2ECC71", "#3498DB", "#9B59B6",
      "#34495E", "#16A085", "#27AE60", "#2980B9", "#D35400",
      "#C0392B", "#7F8C8D", "#BDC3C7", "#F39C12", "#2C3E50"
    ];









    function changecolor(){
         let randomColor = colors[Math.floor(Math.random() * colors.length)];
      document.body.style.backgroundColor = randomColor;
    }