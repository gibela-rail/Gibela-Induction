function ExecuteScript(strId)
{
  switch (strId)
  {
      case "61Bo5w7g8kK":
        Script1();
        break;
      case "5wllbNzyGiH":
        Script2();
        break;
      case "5x2pyCtd6dR":
        Script3();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();

// Get learner information from your variables
var userName = player.GetVar("LearnerName");
var userID = player.GetVar("LearnerID");
var userCell = player.GetVar("LearnerCell");
var userEmail = player.GetVar("LearnerEmail");
var userScore = player.GetVar("UserScore");

// UPDATE THESE THREE LINES BELOW:
var courseName = "Gibela Induction";
var yourEmail = "pamella.thusi@gibela-rail.com";
var passingScore = 80;  // Change this to your passing score (e.g., 80 for 80%)

// Determine Pass/Fail status
var passFail = "";
var passFailMessage = "";

if (userScore >= passingScore) {
    passFail = "PASS";
    passFailMessage = "Congratulations! You have successfully passed the induction course.";
} else {
    passFail = "FAIL";
    passFailMessage = "Unfortunately, you did not achieve the required passing score. Please contact your training administrator for assistance.";
}

// Get current date
var today = new Date();
var formattedDate = today.getFullYear() + "-" + 
                    ("0" + (today.getMonth()  + 1)).slice(-2) + "-" + 
                    ("0" + today.getDate()).slice(-2);

// Build the email
var subject = "Training Results: " + courseName + " - " + userName + " - " + passFail;

var body = 
"TRAINING COMPLETION CERTIFICATE\r\n" +
"========================================\r\n\r\n" +
"LEARNER INFORMATION\r\n" +
"-------------------\r\n" +
"Full Name: " + userName + "\r\n" +
"ID / ALPS Number: " + userID + "\r\n" +
"Cell Number: " + userCell + "\r\n" +
"Email: " + userEmail + "\r\n\r\n" +
"COURSE RESULTS\r\n" +
"--------------\r\n" +
"Course Name: " + courseName + "\r\n" +
"Score: " + userScore + "%\r\n" +
"Status: " + passFail + "\r\n" +
"Completion Date: " + formattedDate + "\r\n\r\n" +
passFailMessage + "\r\n\r\n" +
"This email confirms training completion.\r\n" +
"Please keep this for your records.\r\n\r\n" +
"Thank you,\r\n" +
"Training Department";

// Create the email link (YOU receive the email)
var mailto_link = "mailto:" + encodeURIComponent(yourEmail) +
    "?cc=" + encodeURIComponent(userEmail) +
    "&subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

// Open email client
window.location.href = mailto_link;
}

function Script2()
{
  var clabsPDFWindow=window.open("https://cluelabs.com/stencil/display/widget-pdf-maker-display-loading","clabsPDFWindow"),xhttp=new XMLHttpRequest,targlink="https://cluelabs.com/stencil/display/widget-pdf-maker-display?chart=MTg3M3w0NzA2fDlmMGViZGU4MDEzZDI0OTk0Y2E3ZGM1ZmE1ZTIxMWJl";xhttp.onreadystatechange=function(){if(4==this.readyState&&200==this.status&&""!=this.response){var t=GetPlayer(),e=JSON.parse(xhttp.response),a=document.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",targlink+"&vardata=sent&method=post"),a.setAttribute("target","clabsPDFWindow"),document.body.appendChild(a),e.forEach(function(e,s){(newfield=document.createElement("input")).setAttribute("type","text"),newfield.setAttribute("name",e),newfield.setAttribute("value",btoa(encodeURIComponent(t.GetVar(e)))),a.appendChild(newfield)}),clabsPDFWindow.postMessage("loading","*"),a.submit(),document.body.removeChild(a),t.SetVar("stencilrendered",parseInt(t.GetVar("stencilrendered"))+1)}},xhttp.open("GET",targlink,!0),xhttp.send();

}

function Script3()
{
  let player = GetPlayer();
let date = new Date();
player.SetVar('date', date);
}

