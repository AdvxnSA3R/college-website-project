var day;

switch (new Date(). getDay()) {
    case 0:
        day= "Sunday, We are open from 9AM until 12AM";
        break;
    case 1:
        day = "Monday, We are open from 6AM until 7PM";
        break;
    case 2:
        day = "Tuesday, We are open from 6AM until 7PM";
        break;
    case 3:
        day = "Wednesday, We are open from 6AM until 7PM";
        break;
    case 4:
        day = "Thursday, We are open from 6AM until 7PM";
        break;
    case 5:
        day = "Friday, We are open from 6AM until 7PM";
        break;
    case 6:
        day = "Saturday, We are open from 9AM until 5PM";
        break;
}

document.getElementById("display").innerHTML = "Today is " + day;