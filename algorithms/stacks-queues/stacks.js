var MAX = 1000;
function Push(arr) {
  var array_len = arr.length;

  if (array_len > MAX) {
    print("Stack has reached maximum capacity");
    return false;
  }
  var current = array_len;
  arr[array_len] = current + 1;
  return true;
}

function Pop(arr) {
  var array_len = arr.length;
  if (array_len <= 0) {
    console.log("There is nothing to be removed from the array");
  }
  var top = arr[array_len - 1];

  arr.length = array_len - 1;

  return top;

}

function Peek(arr) {
  var array_len = arr.length;
  if (array_len <= 0) {
    console.log("Stack is empty");
  }
  var top = arr[array_len - 1];
  console.log("The top value is " + top);
  return top;
}

function isEmpty(arr) {
  array_len = arr.length;
  if ((array_len - 1) == -1) {
    console.log("This array is empty");
    return true;
  }
  console.log("Stack is not empty");
  return false
}


function isFull(arr) {
  array_len = arr.length;
  if ((array_len - 1) == MAX) {
    console.log("This array is full");
    return true;
  }
  console.log("The array is not full");
  return false
}

var array = [1, 2, 3, 4, 5, 6];
var array2 = [];
Push(array);
Pop(array);
// for (var i = 0; i < array.length; i++) {
//   console.log(array[i]);
// }
// Peek(array);
isEmpty(array);
isEmpty(array2);
